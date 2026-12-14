# Brain Foundation Cleanup Plan

**Status:** Batches 1–4 implemented on linked feature branches; verification pending
**Updated:** 2026-12-14
**Base/default branch:** `fix/studio-controls-regression-recovery-2026-10-31`
**Implementation PR:** [#127](https://github.com/ViewtubeConor/Viewtube/pull/127)
**Parent authority:** [`docs/domains/BRAIN.md`](../BRAIN.md)
**Audit baseline:** [Brain Evidence & Context](./EVIDENCE_AND_CONTEXT.md)

## Purpose

Consolidate creator onboarding and channel-context intake without creating another profile store, runtime, evidence store, or capability registry. Preserve working behavior and stored creator answers. Quarantine registered scaffolds instead of deleting them by filename or assumption.

## Decisions

1. `src/context/channelContextQuestions.ts` is the sole canonical question registry.
2. The canonical questionnaire contains 20 questions: 8 opening and 12 progressive.
3. `ChannelContextProfile` remains the canonical structured creator/channel context.
4. `src/services/aiBrainContext.ts` remains the existing local profile persistence and compatibility boundary for this phase.
5. `ChannelContextSettingsSection` remains the full-profile editor.
6. The first-run Brain wizard uses only the eight opening questions.
7. Legacy profile fields remain temporarily as compatibility aliases, not a second question system.
8. Creator-provided answers remain `USER_PROVIDED`; question relevance weights are not evidence confidence.
9. Preferences about sources or capabilities never grant authorization.
10. Channel-scoped profile isolation and existing migration protections remain intact.
11. analytics-canon remains the analytics source of truth; EvidenceIntelligenceResolver coordinates read-only projections.
12. BrainEvidenceQuality remains the sole deterministic quality owner.
13. Context graph and evidence-lineage graph remain distinct.
14. Never invent evidence IDs: graph links require exact supplied canonical sourceRef matches.

## Batches

### Batch 1 — inventory and documentation — implemented

- Canonical 20-question set and eight-question opening documented.
- Answer semantics, field mappings, migration rules, quarantine candidates and acceptance checks documented.
- Brain authority index updated.

### Batch 2 — onboarding consolidation — implemented, verification pending

- One staged registry replaces duplicate question definitions.
- First-run wizard uses eight opening questions; settings retains all twenty.
- Legacy field keys and local storage are preserved.
- Regression assertions added.

### Batch 3 — scaffold quarantine — implemented, route review pending

- Confirmed Channel Context Intake is registered and had a page/hook caller; it was not safe to delete as dead code.
- Its page no longer invokes the scaffold API and now directs users to canonical Brain onboarding/settings.
- Its hook/API and registry metadata are retained in quarantine pending route and feature-flag disposition.
- Evidence Quality Validation scaffold API replaced with a read-only adapter over the canonical resolver/quality owner.

### Batch 4 — evidence/context integration — implemented, production graph caller pending

- Quality adapter returns the canonical report with channel/snapshot provenance and honors abort.
- Quality page no longer advertises a stub API.
- Context graph accepts optional exact-sourceRef creator-answer evidence references without inventing IDs.
- Production caller for graph evidence references has not been found; do not claim the graph is fully evidence-connected until one is verified and wired with channel-scoped records.

### Batch 5 — durable persistence

- Design authenticated, channel-scoped persistence and cross-device synchronization.
- Preserve local cache/offline behavior, export, deletion, versioning, conflict handling and rollback.
- Confirm existing server/API owner and authorization model before choosing a database.

### Batch 6 — end-to-end evidence parity and learning

- Verify prompt-selected records equal graded and turn-snapshot records by ordered IDs and content fingerprint.
- Complete graph production integration with scoped CreatorAnswerEvidence.
- Add evaluation fixtures and correction/rollback governance.

## Implementation protocol

- Work on feature branches based on the repository's actual default branch or an explicitly documented stacked PR.
- Write regression tests before behavior changes.
- Never delete profile keys or source records during migration.
- Never map ambiguous legacy fields into multiple canonical fields.
- Record every quarantine/removal with caller proof, migration impact, recovery path and commit.
- Do not update capability evidence mapping with guesses; regenerate only from verified route/caller/test/CI evidence.

## Verification and release gates

Repository-local tests, typecheck, production build and browser checks have not been run in this environment. Before merge, run the commands listed in `BRAIN_FOUNDATION_IMPLEMENTATION_PLAN.md`, inspect CI, verify connected-channel scope and test the actual routes.

No destructive cleanup is authorized until the corresponding migration and reachability gates pass.
