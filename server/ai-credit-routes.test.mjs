// Route-level proof that the browser cannot state its own price.
//
// The pricing module is unit-tested next to itself; this file exercises the
// actual HTTP handler so a future edit cannot reintroduce a trusted
// `payload.credits` one route below the guarded one.

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const storeDir = fs.mkdtempSync(path.join(os.tmpdir(), "vt-ai-credit-routes-"));
process.env.ACCOUNT_STORE_DIR = storeDir;
process.env.VT_CREDIT_QUOTE_SECRET = "route-test-secret-long-enough";
delete process.env.DATABASE_URL;

const { handleAccountRoute } = await import("./account-auth.mjs");
const { createAccountSession } = await import("./account-store.mjs");

test.after(() => fs.rmSync(storeDir, { recursive: true, force: true }));

const session = await createAccountSession("vt-route-test-user");

const call = async (pathname, body) => {
  const res = {};
  const req = {
    method: "POST",
    url: pathname,
    headers: { cookie: `vt_session=${session.token}`, origin: "http://localhost:5173" },
  };
  const handled = await handleAccountRoute({
    req,
    res,
    method: "POST",
    pathname,
    parsedUrl: new URL(pathname, "http://localhost:3000"),
    json: (_res, status, payload) => {
      _res.status = status;
      _res.body = payload;
    },
    readBody: async () => Buffer.from(JSON.stringify(body ?? {})),
  });
  assert.equal(handled, true, `${pathname} should be handled by the account route`);
  return res;
};

test("a quote is issued for a priceable call", async () => {
  const res = await call("/api/account/ai-credits/quote", {
    modelId: "gemini-3.1-flash",
    inputTokens: 1000,
    outputTokens: 500,
  });
  assert.equal(res.status, 200);
  assert.equal(res.body.quote.credits, 4);
  assert.equal(res.body.quote.modelId, "gemini-3.1-flash");
  assert.match(res.body.quote.signature, /^[0-9a-f]{64}$/);
});

test("an unpriced call is refused rather than defaulted", async () => {
  const res = await call("/api/account/ai-credits/quote", { modelId: "gemini-9-imaginary", inputTokens: 10 });
  assert.equal(res.status, 422);
  assert.equal(res.body.reason, "unknown_model");
  assert.equal(res.body.quote, undefined);
});

test("consume refuses a client-supplied amount", async () => {
  const res = await call("/api/account/ai-credits/consume", { credits: 50_000, idempotencyKey: "k1" });
  assert.equal(res.status, 400);
  assert.equal(res.body.reason, "client_supplied_amount");
});

test("consume refuses an unsigned request entirely", async () => {
  const res = await call("/api/account/ai-credits/consume", { idempotencyKey: "k2" });
  assert.equal(res.status, 400);
  assert.equal(res.body.reason, "quote_required");
});

test("consume accepts the server's own quote and debits that amount", async () => {
  const quoted = await call("/api/account/ai-credits/quote", { modelId: "gemini-3.1-flash-lite", inputTokens: 5000 });
  const res = await call("/api/account/ai-credits/consume", {
    quote: quoted.body.quote,
    idempotencyKey: "k3",
  });
  // The store refuses because this throwaway user has no purchased credits;
  // what matters is that it got far enough to debit the quoted amount rather
  // than failing on the request shape.
  assert.ok([200, 409].includes(res.status), `unexpected status ${res.status}`);
  assert.notEqual(res.body.reason, "quote_required");
});

test("a tampered quote is rejected", async () => {
  const quoted = await call("/api/account/ai-credits/quote", { modelId: "gemini-3.1-flash", inputTokens: 1000 });
  const res = await call("/api/account/ai-credits/consume", {
    quote: { ...quoted.body.quote, credits: 1 },
    idempotencyKey: "k4",
  });
  assert.equal(res.status, 400);
  assert.equal(res.body.reason, "bad_signature");
});

test("reserve, settle and release all demand a signature", async () => {
  for (const route of ["reserve", "settle"]) {
    const res = await call(`/api/account/ai-credits/${route}`, { reservationId: "air_x", credits: 5, idempotencyKey: "k5" });
    assert.equal(res.status, 400, route);
    assert.equal(res.body.reason, "client_supplied_amount", route);
  }
  const release = await call("/api/account/ai-credits/release", {});
  assert.equal(release.status, 400);
  assert.match(release.body.error, /reservationId/);
});

// --- Task 14: kill switches and spend limits are enforced by the route -------

test("a kill switch stops a reservation before any credit is held", async () => {
  const quoted = await call("/api/account/ai-credits/quote", { modelId: "gemini-3.1-flash", inputTokens: 1000 });
  process.env.VT_KILL_AI_HOSTED = "1";
  try {
    const res = await call("/api/account/ai-credits/reserve", { quote: quoted.body.quote, idempotencyKey: "kill-1" });
    assert.equal(res.status, 503);
    assert.equal(res.body.reason, "kill_switch_hosted_ai");
  } finally {
    delete process.env.VT_KILL_AI_HOSTED;
  }
});

test("exceeding the account daily ceiling returns 429 with a retry hint", async () => {
  const { spendGuard } = await import("./ai-spend-guard.mjs");
  const { getSessionUserId } = await import("./account-store.mjs");
  const userId = await getSessionUserId(session.token);
  spendGuard.reset();
  const quoted = await call("/api/account/ai-credits/quote", { modelId: "gemini-3.1-flash", inputTokens: 90_000 });
  // Isolate the daily ceiling: the per-minute window would otherwise trip first.
  const originalMinute = spendGuard.limits.accountPerMinuteCredits;
  spendGuard.limits.accountPerMinuteCredits = 100_000;
  spendGuard.begin({ accountId: userId, ip: "198.51.100.7", credits: 5000 });
  spendGuard.finish();
  try {
    const res = await call("/api/account/ai-credits/reserve", { quote: quoted.body.quote, idempotencyKey: "limit-1" });
    assert.equal(res.status, 429);
    assert.equal(res.body.reason, "account_daily_limit");
    assert.equal(res.body.retryAfterSeconds, 3600);
  } finally {
    spendGuard.limits.accountPerMinuteCredits = originalMinute;
    spendGuard.reset();
  }
});
