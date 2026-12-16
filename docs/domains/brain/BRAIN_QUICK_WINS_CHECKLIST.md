# Brain Quick-Wins Checklist

**Status:** ACTIVE EXECUTION CHECKLIST · updated 2026-12-16  
**Parent authority:** [ViewTube Brain](../BRAIN.md)  
**Controlling plan:** [Brain Foundation Implementation Plan](./BRAIN_FOUNDATION_IMPLEMENTATION_PLAN.md)  
**Cleanup rules:** [Brain Foundation Cleanup Plan](./BRAIN_FOUNDATION_CLEANUP_PLAN.md)

> This is the short execution queue for low-risk, high-value Brain foundation work. It is a checklist under the Brain domain authority, not a second task registry or a new runtime owner. Keep detailed architecture and acceptance criteria in the linked controlling documents.

## Quick wins — do first

- [x] Reconcile work against the repository's actual default branch before carrying forward feature-branch changes.
- [x] Preserve the current onboarding contract: 30 full-profile questions with a 20-question guided first-run projection (8 opening + 12 progressive). Do not restore the stale 20-total-question variant from the superseded branch.
- [x] Keep the existing profile schema, save/load service, legacy aliases and localStorage keys; no destructive profile migration is part of this work.
- [x] Replace the Channel Context Intake scaffold page with a compatibility landing page; retain the registered route and legacy hook/API until reachability is proven.
- [x] Replace the Evidence Quality Validation stub path with a read-only projection of EvidenceIntelligenceResolver / BrainEvidenceQuality.
- [x] Add channel-scoped evidence validation to ChannelContextGraphBuilder and connect its read-only projection to Brain Controls using the existing creator-answer evidence producer.
- [x] Keep creator answers, analytics evidence, preferences, style, outcomes and execution traces semantically separate.
- [ ] Regenerate and validate `governance/convergence/capability-evidence-map.json` from verified source and route evidence.
- [ ] Run the focused Brain/context/capability tests on the current default head; the release workflow's focused-contract job is blocked earlier by an unrelated Studio split-button contract failure.
- [x] Production build passed on default head `1d2a49e0c0dddbc219bdcb1104f802036c550582` (workflow run `49734980539`).
- [ ] Fix the Settings test TypeScript error on default head `1d2a49e0c0dddbc219bdcb1104f802036c550582` (`ChannelContextSettingsSection.test.tsx:239`, mocked response lacks full `Response` type), then rerun typecheck.
- [ ] Browser-check Brain Controls context map, channel switching, unscoped/legacy profile behavior, Channel Context Intake landing page and Evidence Quality Validation.
- [ ] Verify connected-channel evidence scope and explicit mismatch/empty-data behavior; missing analytics must not be represented as zero.

## Fast follow-ups — finish the foundation

- [ ] Complete repository-wide route/import/feature-flag/deep-link reachability audit for Channel Context Intake and other quarantined scaffolds.
- [ ] Confirm every supplied context-graph evidence record has the active channel ID, creator-confirmed owner, stable record ID and exact canonical sourceRef.
- [ ] Prove evidence parity across prompt-selected records, quality-graded records and turn-snapshot records using ordered IDs and content fingerprints.
- [ ] Reconcile the acceptance checklist and consolidation register with the actual source/CI/browser state; never mark a source edit as verified without a test or runtime result.
- [ ] Triage red CI suites separately from Brain regressions; preserve failing evidence rather than waiving unrelated gates. Current run `49734980539`: Brain quality loop and production build passed; typecheck failed on the Settings test mock; full suite failed; focused contracts stopped at Studio split-button contract; source governance stopped at Studio primitive registry (`StudioBarToggleTooltip` classified as missing representative).
- [ ] Retire duplicate or dead scaffold code only after zero-reachability, migration, rollback and compatibility proof; use a separate deletion change.

## Next batches

### Batch 5 — canonical creator-profile persistence and synchronization

- [x] Reuse the existing authenticated Brain intelligence endpoint/store; no second database, profile registry or auth system.
- [x] B5.1: pass the active connected channel ID through Settings and the canonical profile editor; reload the editor when the active channel changes (PR #135).
- [x] B5.2: add the dedicated user+channel creator-profile aggregate, revision checks, serialized first writes and explicit non-durable fallback (PR #136).
- [x] Initial B5.3 profile GET/PUT persistence branches and focused store tests (PR #136).
- [x] B5.3 hardening: schema-versioned request/response envelope, reject spoofed user identity and mismatched channels, return latest profile on 409 (merged PR #147; merge `4df3830`).
- [x] B5.4 client sync service: channel-keyed queue, stable mutation IDs, server hydration, exact acknowledgement, offline preservation, 401/403 handling, explicit conflict resolution and in-flight edit protection (merged PR #150; merge `bf2a592`).
- [x] B5.5 Settings/onboarding integration code: server hydration, local-first queue, sync states, Settings conflict choices, retry and stale-channel response guard; onboarding debounced sync only for a stable connected channel ID. Merged through PR #150's stacked implementation; browser and production acceptance remain open.
- [ ] B5.6: idempotent verified-channel migration, PostgreSQL restart proof, cross-channel isolation and browser verification. This is the next implementation batch.
- [ ] B5.7: update acceptance, capability evidence and cleanup registers only after implementation evidence exists.
- [ ] Preserve existing localStorage keys and legacy profile data until a separately reviewed migration proves safe; never overwrite creator corrections silently.

### Batch 6 — governed learning

- [ ] Trace the lifecycle from creator correction/preference through evidence classification, recommendation, action, publication, measured outcome and evaluation.
- [ ] Keep user-provided statements distinct from observed analytics and derived interpretation.
- [ ] Require explicit review/promotion through the existing knowledge owner before changing durable confirmed facts.
- [ ] Preserve outcome comparability, attribution ancestry, confidence and insufficient-data states.
- [ ] Add end-to-end tests proving that preference is not permission and creator selection is not measured success.

## Merge and completion rule

A checkbox may be marked complete only when its evidence is linked or recorded in the relevant implementation/acceptance document. Documentation-only completion does not certify runtime behavior. Preserve the current default-branch onboarding contract and all legacy data until a separately reviewed migration proves safe.

