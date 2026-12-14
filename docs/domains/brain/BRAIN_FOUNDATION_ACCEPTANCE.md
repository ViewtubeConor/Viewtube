# Brain Foundation Acceptance Criteria

**Status:** Batch 1–2 verification checklist
**Date:** 2026-12-14

## Batch 1 — documentation and inventory

- [x] Canonical 20-question design documented.
- [x] Eight-question opening set documented.
- [x] Twelve progressive questions documented.
- [x] Canonical owner and UI/persistence boundaries documented.
- [x] Legacy field mapping documented.
- [x] Evidence semantics and quarantine gates documented.
- [ ] Full route/import/runtime reachability audit for scaffold candidates.
- [ ] Capability evidence map regenerated from verified current code.

## Batch 2 — onboarding consolidation

- [x] Single canonical registry contains 20 questions.
- [x] Opening stage contains eight required questions.
- [x] Progressive stage contains twelve optional questions.
- [x] First-run wizard uses opening-stage registry.
- [x] Settings continues to use the full registry.
- [x] Legacy question-definition array replaced with compatibility field-key list.
- [x] Regression test covers stage counts, uniqueness and evidence projection.
- [ ] Run focused Vitest test.
- [ ] Run TypeScript typecheck.
- [ ] Run production build.
- [ ] Verify rendered onboarding and settings flows in browser.
- [ ] Confirm all pre-existing saved profile migration scenarios on actual runtime.

## Semantic acceptance

- Creator answers remain USER_PROVIDED.
- Completion score represents opening required-field completion only.
- User preferences never grant tool permissions.
- Creator statements about audience/performance are not presented as independently verified analytics.
- Existing profile keys and channel isolation behavior remain intact.

## Release gate

Do not merge until focused tests, typecheck and build pass, or the PR explicitly records a justified external blocker. Do not remove the scaffold APIs or persistence compatibility fields as part of this batch.
