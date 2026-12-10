# AI Platform and Monetization: Main Resource

**Date:** 2026-12-09 (updated 2026-12-10)
**Status:** PLANNING AND REFERENCE. Documentation only. Changes no runtime behavior and does not authorize hosted paid AI, top-ups, or live Stripe.
**Visibility:** INTERNAL. Provider cost, markup, margin, and realized-multiplier figures in this folder must never appear in any user-facing surface.
**Parent authority:** `docs/domains/AI_PLATFORM_AND_MONETIZATION.md`
**UI contract (PR #35):** `docs/specifications/AI_PLATFORM_CONTROL_CENTER_UI_AND_DOMAIN_CONTRACT.md`

## 1. Purpose

One index for the Gemini model, token usage, and ViewTube credit planning work. It extends PR #35. It creates no second model registry, prompt registry, plan catalogue, credit ledger, or Brain runtime. Where this folder proposes pricing data or credit fields, they are added to the canonical registry and ledger, not to new stores.

## 2. Decisions recorded 2026-12-09

1. **Release assumption.** The beta branch deploys after 2027-01-01. All costs and model choices use post-January-1-2027 pricing and lifecycle. Introductory prices are ignored.
2. **Credit unit.** $1 = 100 credits. Every charge rounds up to a whole credit, minimum 1 credit. Same-type generations (5 to 10) may be grouped, summed in milli-credits, then rounded once.
3. **Profit target.** At least 3x after payment fees (not gross). The markup is a server config value. Default 4.0. See the credit plan for why 3.5 fails the 25% bonus tier.
4. **Internal-only data.** Provider USD cost, markup, margin, and realized multiplier are for admin and finance views only. Users see credits, tokens or media units, and tier names.
5. **Tier names.** Basic, Expert, Genius. Users never pick a raw model.
6. **Tags.** Tag generation and ranking are AI-integrated, with provenance on every tag and no invented search volumes.
7. **Bonuses.** $25 to $99.99 top-ups add 10% bonus credits. $100 and above adds 25%.

## 2a. Decisions recorded 2026-12-10

Full text and open items are in `MODEL_FLOOR_AND_BYOK_POLICY.md`.

8. **Model floor.** The lowest permitted text and reasoning models are `gemini-3.5-flash-lite` and `gemini-3.5-flash`. No Gemini 3.1 model is used anywhere (routes, defaults, fallbacks, candidates, probes, fixtures, mocks, user-facing text).
9. **BYOK is a special permission.** It is not part of the general account or AI system. It is available only to specific upper-level plans, or granted to specific accounts by an administrator. The server enforces it on every call. Accounts without it see no key UI.

## 3. Documents

| File | Contents |
|---|---|
| `MODEL_FLOOR_AND_BYOK_POLICY.md` | Model floor, BYOK special permission, affected documents |
| `IMPLEMENTATION_PLAN.md` | Plan for tasks 16, 19, 20, 22, 23, 24, 26, 27, 28 |
| `GEMINI_TOKEN_USAGE_AND_CREDIT_SYSTEM_PLAN.md` | Token accounting, credit formula, buckets, quotes, tests |
| `MODEL_REFERENCE_AND_COST_GRID.md` | Model reference, cost and multiplier grid, recommended updates |
| `AI_PRIMITIVES_AND_DESIGN_CATALOG.md` | AI, Brain, token, payment primitives and Studio Controls integration |
| `research/01_PROMPT_GOVERNANCE_AND_EVALUATION.md` | Digest of research report 1 |
| `research/02_ARCHITECTURE_AND_STRATEGY_MEMO.md` | Digest of research report 2 |
| `research/03_COST_MODEL_AND_BILLING_AUDIT.md` | Digest of research report 3 |
| `research/04_GEMINI_MODEL_ROUTING_AUDIT.md` | Digest of research report 4 |
| `../beta-branch-collection/BETA_50_TASK_LIST.md` | The 50-task beta list |

## 4. Open decisions

- Markup 4.0 with the 25% bonus, or 3.5 with a bonus of about 12% or less.
- Whether bonus credits expire, and the smallest top-up (a $10 minimum is suggested because of the fixed card fee).
- Developer API, Vertex, or both. Several reported dates differ by surface.
- Whether hosted requests always run on a paid Google account (free-tier data may be used by Google).
- Whether `gemini-3.5-flash` is served as itself on the target surface (reported as routed to 3.6 Flash on the Developer API), and where it sits in the tiers.
- Which plans include BYOK, whether admin grants expire, and what happens to keys users already hold.

## 5. Evidence status

Every price, date, and model claim comes from the four research reports and one web check on 2026-12-09, plus a 2026-12-10 check of Google's pages for 3.5 Flash-Lite. None is independently verified against live provider billing. Re-verify before any pricing or registry change.
