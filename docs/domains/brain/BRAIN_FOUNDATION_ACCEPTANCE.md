# Brain Foundation Acceptance Criteria

**Status:** Batches 1–4 implementation checklist; repository verification pending
**Updated:** 2026-12-14

## Batch 1 — documentation and inventory
- [x] Canonical 20-question design documented.
- [x] Eight-question opening and twelve-question progressive stages documented.
- [x] Canonical owner, field mappings, evidence semantics and quarantine gates documented.
- [ ] Regenerate capability evidence map from verified current code.

## Batch 2 — onboarding consolidation
- [x] Single canonical registry contains 20 questions.
- [x] First-run wizard uses eight opening questions.
- [x] Settings retains all 20 questions.
- [x] Duplicate legacy question definitions retired; compatibility field keys retained.
- [x] Regression assertions added.
- [ ] Run focused Vitest tests, typecheck and production build.
- [ ] Browser-check onboarding/settings and saved-profile migration.

## Batch 3 — scaffold quarantine and route consolidation
- [x] Confirmed Channel Context Intake is registered; it was not safe to delete as dead code.
- [x] Removed its page's active call to the `scaffold://channel-context-intake` API.
- [x] Replaced the page with a compatibility landing page directing creators to canonical Brain onboarding/settings.
- [x] Retained API/hook/registry files for recovery; no destructive deletion.
- [ ] Confirm whether the legacy route can be retired after canonical settings deep-link and feature-flag review.
- [ ] Run route smoke tests and verify the canonical settings destination.
- [x] Replaced Evidence Quality Validation scaffold API with a read-only adapter over the canonical EvidenceIntelligenceResolver/BrainEvidenceQuality path.
- [x] Removed misleading “stub API” UI label.
- [ ] Verify real connected-channel data and browser rendering.

## Batch 4 — evidence/context integration
- [x] Evidence quality adapter returns canonical report, channel scope, source owner and snapshot ID.
- [x] Added abort handling to the read-only adapter.
- [x] Channel context graph accepts optional canonical creator-answer evidence references.
- [x] Graph attaches evidence IDs only for exact matching sourceRef values; no IDs are fabricated.
- [x] Context-only graph behavior remains unchanged when no evidence records are supplied.
- [ ] Add full integration proof that the graph receives channel-scoped CreatorAnswerEvidence at its production caller.
- [ ] Verify sourceRef matching against all creator-answer question mappings.
- [ ] Confirm evidence used in prompts matches evidence graded and stored in turn snapshots.

## Semantic acceptance
- Creator answers remain USER_PROVIDED, not observed analytics.
- Missing analytics remain missing, never zero.
- Scope mismatch/unscoped data fails closed.
- No user preference becomes an authorization grant.
- Context graph and evidence lineage remain separate graph types.
- No duplicate evidence store, profile store, or quality formula is introduced.

## Release gate
Do not merge until focused tests, typecheck, build and route/runtime checks pass, or a specific external blocker is recorded. No stored profile data, compatibility fields, or registered route metadata may be deleted as part of these batches.
