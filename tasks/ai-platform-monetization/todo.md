# AI Platform & Monetization — Workstream Backlog

**Authority:** `docs/domains/AI_PLATFORM_AND_MONETIZATION.md`  
**Status:** INITIAL INVENTORY / TASK RECONCILIATION REQUIRED  
**Task IDs:** Allocate through Task Authority; do not invent local IDs.  
**Rule:** Existing task files remain canonical. This backlog links and sequences work; it does not replace the repository Task Index.

## 0. Authority and inventory

- [ ] Pin exact current default branch and HEAD SHA.
- [ ] Re-run Gemini/provider caller inventory against exact HEAD.
- [ ] Classify all generation callers by production reachability, modality, owner and migration boundary.
- [ ] Inventory model IDs, catalogs, aliases, fallback maps, generation profiles and rate tables.
- [ ] Inventory key aliases, storage locations, settings UI and hosted secret configuration.
- [ ] Inventory every credit balance, reservation, consume, settlement, refund and grant writer/reader.
- [ ] Inventory Stripe checkout, portal, webhook, subscription and top-up paths.
- [ ] Verify server persistence tables and hosting route mappings.
- [ ] Reconcile active tasks, archived donors, branches and PRs; record exact disposition and evidence.
- [ ] Register domain in `docs/registry.json` and `docs/Index.md`.

## 1. Provider and model governance

- [ ] Verify canonical model registry and resolver are the only policy source.
- [ ] Remove duplicate model catalog/defaults only after zero-caller proof.
- [ ] Verify capability/modality compatibility and model lifecycle metadata.
- [ ] Verify provider SDK/API version policy and lockfile reproducibility.
- [ ] Verify bounded fallback, retry and failure classification.
- [ ] Certify live model availability for supported credentials and API versions.
- [ ] Verify served-model identity is recorded on all generation paths.
- [ ] Verify pricing provenance and effective dates; unknown rates fail closed for paid hosted usage.

## 2. Credentials and account AI settings

- [ ] Map BYOK and hosted credential modes.
- [ ] Verify no production provider secret is bundled in client assets.
- [ ] Decide/document BYOK persistence and security tradeoff.
- [ ] Verify encrypted server-side storage and account-scoped access for hosted credentials.
- [ ] Unify key add, validate, test, update, clear/revoke and status behavior.
- [ ] Separate model discovery from minimal generation validation.
- [ ] Unify model preference and generation profile settings.
- [ ] Add privacy/retention disclosures and settings audit trail.
- [ ] Verify account settings on desktop and mobile.

## 3. Generation platform and components

- [ ] Inventory reusable provider/generation components and identify duplicate implementations.
- [ ] Standardize request/result/error/usage envelopes.
- [ ] Standardize operation IDs, task identity, account scope and ContentBuild/Project references.
- [ ] Migrate remaining text/reasoning callers through BrainRuntime/BrainModelGateway.
- [ ] Migrate media callers through approved modality-specific operations.
- [ ] Standardize streaming usage, partial output and cancellation.
- [ ] Standardize retry/fallback/idempotency behavior.
- [ ] Standardize schema validation and bounded repair.
- [ ] Preserve prompt/model/provider/context/evidence/output provenance.
- [ ] Add architecture guards for unapproved direct-provider calls.
- [ ] Verify generation records and output assets are ingested into canonical stores.

## 4. Credits and usage accounting

- [ ] Confirm one server-authoritative credit ledger and its canonical schema.
- [ ] Confirm balance is derived from immutable ledger entries.
- [ ] Make quote/reserve/execute/settle/refund atomic and idempotent.
- [ ] Remove client-supplied credit amounts from authoritative debit decisions.
- [ ] Ensure paid generation blocks when metering is unavailable.
- [ ] Define missing provider usage fallback estimates.
- [ ] Preserve BYOK no-charge behavior.
- [ ] Separate monthly plan allowance from purchased/promotional credits.
- [ ] Verify expiry, rollover, top-up, refund and manual adjustment semantics.
- [ ] Add concurrency, duplicate-request and failed-stream tests.
- [ ] Reconcile provider cost, ledger debit and customer credit balance.

## 5. Stripe and billing

- [ ] Verify Stripe checkout and portal endpoints on the actual deployment.
- [ ] Verify all Stripe price IDs and top-up SKUs against shared plan metadata.
- [ ] Reject unknown SKU/price combinations; never grant default arbitrary credits.
- [ ] Verify webhook raw-body signature and timestamp tolerance.
- [ ] Verify event deduplication, replay protection and out-of-order event handling.
- [ ] Verify durable Postgres persistence for subscriptions, entitlements and payment event records.
- [ ] Test subscription lifecycle and top-up lifecycle in Stripe test mode.
- [ ] Verify refund, dispute and failed-payment entitlement policy.
- [ ] Verify top-up grant is tied to a verified payment event and idempotent ledger entry.
- [ ] Add daily reconciliation and actionable failure alerts.
- [ ] Create support runbook for missing credits, payment lookup and audited manual adjustments.
- [ ] Enable live Stripe only after release/legal/tax/privacy/reconciliation approval.

## 6. Account UX, quotas and operations

- [ ] Unified account AI overview: provider, model, key status, plan, available/reserved credits.
- [ ] Usage history by date, operation, modality, provider/model and charged credits.
- [ ] Upcoming monthly refill and purchased-credit visibility.
- [ ] Cost estimates vs actual settled usage distinction.
- [ ] Per-account/IP/concurrency/operation/global spend limits.
- [ ] Provider health, latency, error and fallback monitoring.
- [ ] Webhook lag, failed settlement, ledger variance and spend anomaly alerts.
- [ ] Kill switches for hosted AI, provider/model, modalities, top-ups and live billing.
- [ ] Desktop/mobile visual and accessibility certification.

## 7. Certification and launch

- [ ] BYOK-only beta certification.
- [ ] Hosted AI test-cohort certification.
- [ ] Stripe test-mode lifecycle matrix.
- [ ] Full provider/generation/metering failure matrix.
- [ ] Account isolation and security tests.
- [ ] Staging browser/mobile certification.
- [ ] Production spend caps and rollback/kill-switch drill.
- [ ] Exact-SHA release evidence and reconciliation sign-off.

## Existing source-of-truth work to reconcile (do not duplicate)

- `docs/architecture/GEMINI_PROVIDER_GOVERNANCE_AND_VERSION_POLICY.md`
- `docs/architecture/GEMINI_MODEL_CALLSITE_INVENTORY.md`
- `docs/plans/VIEWTUBE_BRAIN_MODEL_GATEWAY_CONVERGENCE_PLAN_2026-10-29.md`
- `tasks/p1-canonical-system-integration/workstreams/gemini-governance/plan.md`
- `docs/audits/VIEWTUBE_SOURCE_CODE_AI_GENERATION_AUDIT_2026-10-29.md`
- `docs/audits/VIEWTUBE_UI_COVERAGE_AND_LEGACY_SURFACE_AUDIT_2026-10-30.md`
- `docs/plans/VIEWTUBE_BETA_LAUNCH_PLAN.md`
- `docs/references/VIEWTUBE_BETA_LAUNCH_READINESS_MASTER_RESOURCE.md`
- `tasks/VIEWTUBEX_Top_25_Priorities.md`
- `archive/removed/plans/VIEWTUBE_BETA_LAUNCH_DONOR_2026-12-03.md`
- `docs/domains/beta-branch-collection/FEATURE_PRESERVATION_MATRIX.md`
- `docs/plans/CONSOL-BETA-LAUNCH.json`

## First execution order

1. Complete exact-head inventory and reconcile current task states.
2. Close security and server-authoritative metering gaps.
3. Finish model/generation boundary and caller migration.
4. Certify Stripe test-mode and billing persistence.
5. Build the unified account AI settings/usage experience.
6. Certify hosted AI and live billing behind explicit release gates.
