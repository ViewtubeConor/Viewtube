# AI Platform Implementation Plan

**Date:** 2026-12-09
**Scope:** beta tasks 16, 19, 20, 22, 23, 24, 26, 27, 28
**Assumption:** the beta branch deploys after 2027-01-01. Plan for January pricing and models.
**Rules (PR #35):** no second registry, ledger, or runtime. The server computes cost. BYOK stays no-charge. Provider cost and markup stay internal.

## Order

1. Now: scan callers (22) and check whether `main` uses models that end on 2026-12-15 (`gemini-4-argon`) or 2026-12-18 (`gemini-3.1-flash-tts-preview`). These dates affect only production.
2. Weeks 1 to 2: ledger (16), then envelope (28), then plan contract and meter (19).
3. Weeks 2 to 3: registry and probes (23), retirement migration (24), then gateway (26).
4. Weeks 3 to 4: key panel (20) and prompt governance (27). Fixtures for 27 can start earlier.

## 16. Server-authoritative reserve, settle, release (P0)

- Diff Beta PR #1276 against `server/account-store.mjs`. Port the smallest slice.
- Extend the existing credit ledger with entry types RESERVE, SETTLE, RELEASE, GRANT, REFUND. Store balances in milli-credits. Unique on (user, idempotency key, entry type). Reservations carry `expires_at`.
- Server derives cost from provider usage and the dated rate in the canonical registry. Ignore `payload.credits`.
- Per-user advisory lock, a reaper for expired holds, partial settlement on aborted streams, and a small overdraft floor (about $0.05).
- BYOK bypass only after server-side key verification.
- Tests: the donor's nine cases, plus tampered credits, two concurrent reserves on a small balance, expiry, abort, grouped rounding.
- Done when: tampered amounts are ignored and a double reserve on a short balance has exactly one winner.

## 28. Metering, provenance, receipts

- Operation envelope fields: operation and correlation IDs, requested and served model, prompt version, SDK and API version, usage by token type, billing mode, cancellation state, idempotency key.
- One transaction writes envelope, ledger settle, trace, and receipt. Reuse BrainTrace and ToolReceipt owners.
- Daily reconciliation against the Google billing export. Variance above 2% opens an alert.
- Internal report: realized multiplier per tool (admin only).
- Done when: one generation traces end to end and records the served model.

## 19. Plan contract and credit meter UI

- One shared plans module for client and server: packs, bonus tiers, plan allowances, round-up rule.
- Billing panel shows available, allowance, bonus, purchased, reserved, last quote versus settled. No cost, markup, or margin.
- Remove the free-form top-up input. Fixed pack buttons only. Webhook: timestamp tolerance, one grant per period, unknown SKU fails closed (remove the 50,000-credit fallback).
- Tooltip component: shows about X and up to Y credits before each call (see credit plan for accuracy rules).
- Done when: a $25 purchase grants 2,750 credits once, even if webhooks repeat.

## 22. Caller inventory

- Run `npm run audit:ai-generation-callers` on the exact head. Historical counts (65 SDK calls, 19 model literals, 18 credential aliases) must be re-confirmed.
- Classify each caller by owner, task, model, and retirement risk. Flag temperature, topP, topK, and prefilled-turn use.
- Add a CI count of direct SDK imports outside adapters.

## 23. Registry refresh and probes

- Extend the canonical registry in `geminiModelGovernance.ts` with lifecycle, effective-dated rates, and availability. Replace `costMultiplier` with per-model rate vectors. No separate pricing registry.
- Candidates stay `selectable: false` until a live probe, an evaluation, and a dated rate exist. Unverified rate means blocked from hosted credits.
- Probe script per key, project, and region: list models, then one-token calls on sentinel models.
- Remove `gemini-3.1-pro` if it does not exist on the target surface.

## 24. Retirement migration

- Table every model ID in source, config, tests, and docs with its lifecycle date per API surface.
- Replace dead or retiring IDs with the targets in `MODEL_REFERENCE_AND_COST_GRID.md`. Avoid 3.6 and 3.7 Flash (reported Vertex retirement 2027-01-28).
- Per-task flag, canary 10%, 50%, 100%, rollback.

## 26. Gateway and provider boundary

- Typed request, response, error, cancel, and usage contract. UI code never builds providers.
- Reserve before the call, settle after. Single-hop fallback. No escalation to a pricier tier without sufficient reserve.
- Propagate cancellation upstream. Check the donor branch `feat/brain-model-gateway-provider-substitution` first.
- Done when: no direct SDK imports outside the adapter layer.

## 20. Settings AI panel and key validation

- Validation state machine: empty, saved, validating, verified, degraded, invalid, revoked.
- Test action is separate from model discovery. Remove the raw model picker. Show tier (Basic, Expert, Genius), not model IDs.
- Phase 1 validates through the server without storing. Vault storage waits on the credential decision (task 21).

## 27. Prompt registry and quality governance

- Inventory prompts against `prompt-registry.json` before any consolidation.
- Add owner, version, schema, model settings, and fixture path. Golden fixtures per family for missing data, real zeros, conflicts, empty evidence, locked creator text, and prompt injection.
- CI: promptfoo fails closed on schema and safety. Calibrate any model judge on human labels.
- Add the tag generation and ranking prompt family (see credit plan, section 7).
