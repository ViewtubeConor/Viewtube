// Task 13 — Stripe webhook verification and grant resolution.
//
// The inline verifier this replaces had three defects that matter for money:
//
//   1. no timestamp tolerance, so a captured body and signature stayed valid
//      forever — a replay was only stopped by the event-id dedup table, which
//      does not help an attacker who never got a successful first delivery;
//   2. only one `v1` signature was read, so the documented secret-rotation
//      window (Stripe sends several during rotation) broke verification;
//   3. an unknown top-up SKU fell through a ternary to 50,000 credits, so a
//      typo or a removed product granted the largest bundle for free.
//
// Everything here is pure and injected, so each of those is testable without a
// network or a server.

import crypto from "node:crypto";

export const DEFAULT_TOLERANCE_SECONDS = 300;

export class StripeConfigurationError extends Error {
  constructor(message) {
    super(message);
    this.name = "StripeConfigurationError";
  }
}

/**
 * Stripe's header is `t=<unix>,v1=<hex>,v1=<hex>,v0=...`. The previous parser
 * kept one value per key, silently discarding the rest of a rotation.
 */
export const parseStripeSignature = (headerValue) => {
  const result = { timestamp: null, signatures: [], schemes: [] };
  for (const part of String(headerValue ?? "").split(",")) {
    const index = part.indexOf("=");
    if (index <= 0) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (!key || !value) continue;
    if (key === "t") {
      if (result.timestamp === null) result.timestamp = value;
      continue;
    }
    result.schemes.push(key);
    if (key === "v1") result.signatures.push(value);
  }
  return result;
};

const constantTimeEquals = (expectedHex, candidateHex) => {
  const expected = Buffer.from(expectedHex, "utf8");
  const candidate = Buffer.from(String(candidateHex), "utf8");
  if (expected.length !== candidate.length) return false;
  return crypto.timingSafeEqual(expected, candidate);
};

export const computeStripeSignature = ({ rawBody, timestamp, secret }) =>
  crypto.createHmac("sha256", secret).update(`${timestamp}.${rawBody}`, "utf8").digest("hex");

/**
 * @returns {{ ok: true } | { ok: false, reason: string }}
 */
export const verifyStripeSignature = ({
  rawBody,
  signatureHeader,
  secret,
  toleranceSeconds = DEFAULT_TOLERANCE_SECONDS,
  now = Date.now(),
} = {}) => {
  if (!secret) throw new StripeConfigurationError("Missing STRIPE_WEBHOOK_SECRET.");
  if (!rawBody) return { ok: false, reason: "missing_body" };

  const { timestamp, signatures } = parseStripeSignature(signatureHeader);
  if (!timestamp) return { ok: false, reason: "missing_timestamp" };
  if (signatures.length === 0) return { ok: false, reason: "missing_signature" };

  const seconds = Number(timestamp);
  if (!Number.isFinite(seconds)) return { ok: false, reason: "invalid_timestamp" };

  const ageSeconds = Math.abs(now / 1000 - seconds);
  if (ageSeconds > toleranceSeconds) return { ok: false, reason: "timestamp_out_of_tolerance" };

  const body = Buffer.isBuffer(rawBody) ? rawBody.toString("utf8") : String(rawBody);
  const expected = computeStripeSignature({ rawBody: body, timestamp, secret });
  // Any valid candidate passes: during rotation Stripe signs with both secrets.
  if (!signatures.some((candidate) => constantTimeEquals(expected, candidate))) {
    return { ok: false, reason: "bad_signature" };
  }
  return { ok: true };
};

// --- Top-up grants -------------------------------------------------------------

/**
 * The only bundles that exist. Adding a product means adding a row here, and an
 * unknown SKU is a refusal rather than the largest bundle by accident.
 */
export const TOPUP_GRANTS = Object.freeze({
  topup_5: 8000,
  topup_10: 18000,
  topup_25: 50000,
});

/**
 * @returns {{ ok: true, sku: string, credits: number } | { ok: false, reason: string, sku: string }}
 */
export const resolveTopupGrant = (sku) => {
  const key = String(sku ?? "").trim();
  if (!key) return { ok: false, reason: "missing_sku", sku: "" };
  const credits = TOPUP_GRANTS[key];
  if (!Number.isSafeInteger(credits) || credits <= 0) return { ok: false, reason: "unknown_sku", sku: key };
  return { ok: true, sku: key, credits };
};

// --- Ordering ------------------------------------------------------------------

/**
 * Stripe does not promise delivery order. Applying an older `created` on top of
 * a newer one can resurrect a cancelled subscription, so an event older than the
 * newest already applied for the same object is skipped rather than replayed.
 */
export const compareEventRecency = ({ eventCreated, lastAppliedCreated }) => {
  const created = Number(eventCreated);
  const last = Number(lastAppliedCreated);
  if (!Number.isFinite(created)) return "unknown";
  if (!Number.isFinite(last) || last <= 0) return "current";
  if (created < last) return "stale";
  if (created === last) return "equal";
  return "current";
};

/**
 * Events that must never be applied a second time even if the dedup record was
 * lost, because each grants credits.
 */
export const GRANTING_EVENT_TYPES = Object.freeze([
  "checkout.session.completed",
  "invoice.paid",
]);

export const isGrantingEvent = (type) => GRANTING_EVENT_TYPES.includes(String(type ?? ""));
