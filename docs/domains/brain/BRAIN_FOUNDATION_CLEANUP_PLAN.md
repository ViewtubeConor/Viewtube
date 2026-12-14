# Brain Foundation Cleanup Plan

**Status:** IMPLEMENTATION IN PROGRESS — Batches 1 and 2
**Date:** 2026-12-14
**Branch:** `feat/brain-onboarding-foundation-batch-1-2-2026-12-14`
**Parent authority:** [`docs/domains/BRAIN.md`](../BRAIN.md)
**Audit baseline:** [Brain Evidence & Context](./EVIDENCE_AND_CONTEXT.md)

## Purpose

Consolidate the existing creator onboarding and channel-context intake without creating another profile store, runtime, evidence store, or capability registry. Preserve working behavior and stored creator answers. Remove parallel definitions only after caller and compatibility checks.

## Decisions

1. `src/context/channelContextQuestions.ts` is the sole canonical question registry.
2. The canonical questionnaire contains 20 questions: 8 opening questions and 12 progressive questions.
3. `ChannelContextProfile` remains the canonical structured creator/channel context shape.
4. `src/services/aiBrainContext.ts` remains the existing local profile persistence and compatibility boundary for this phase.
5. `ChannelContextSettingsSection` remains the full-profile editor and exposes the same 20 canonical questions.
6. `CreatorIntakeWizard` in `src/views/AIBrainCommandInterface.tsx` uses only the eight opening questions. Progressive questions are completed later in settings.
7. Legacy `AiBrainCreatorProfile` fields remain temporarily as compatibility aliases; their question definitions are retired. They are not a second question system.
8. Creator-provided answers remain `USER_PROVIDED`; question relevance weights are not evidence confidence.
9. Preferences about sources or capabilities never grant authorization.
10. Channel-scoped profile isolation and existing migration protections must remain intact.

## Batches

### Batch 1 — inventory and documentation

- Record the current architecture, owners, question count and caller boundaries.
- Define the canonical 20-question set and eight-question opening.
- Document answer semantics, field mappings, migration rules, quarantine candidates and acceptance checks.
- Explicitly distinguish verified analytics/evidence from creator-provided context.
- Update the Brain authority index and capability map only where verified.

### Batch 2 — onboarding consolidation

- Replace the 30-entry question registry with the canonical 20-entry staged registry.
- Make the first-run wizard render the eight opening questions only.
- Keep all 20 questions available in Channel Context Settings.
- Replace the legacy ten-question definition array with a field-key compatibility list.
- Preserve legacy profile fields and current local persistence keys during this migration.
- Add tests for question counts, stage membership, uniqueness, profile persistence, and USER_PROVIDED evidence projection.

### Batch 3 — scaffold and dead-path retirement (not included in this implementation)

- Search routes, imports, runtime callers, tests and feature flags for the scaffold intake API.
- Quarantine the scaffold only after confirming no active callers.
- Repeat for Evidence Quality Validation scaffold; connect any UI to the canonical deterministic quality implementation.
- Regenerate capability evidence mapping.
- Remove compatibility adapters only after a documented migration window and zero-consumer proof.

### Batch 4 — evidence and context quality

- Add answer-level provenance/version/freshness metadata without upgrading user claims to verified facts.
- Improve metric identity, units, scale and timeframe checks.
- Connect creator context projection to explicit evidence references where the evidence contract permits.
- Keep creator context graph and evidence lineage graph semantically distinct.

### Batch 5 — durable persistence

- Design authenticated, channel-scoped persistence and cross-device synchronization.
- Migrate local-only stores with export, deletion, conflict handling and rollback.
- Do not begin this as part of onboarding cleanup.

## Implementation protocol

- Work on a feature branch based on the repository's actual default branch.
- Use tests before behavior changes; preserve focused tests and run repository typecheck/build where available.
- Never delete profile keys or source records during migration.
- Never map ambiguous legacy fields into multiple canonical fields.
- Record each quarantine/removal with caller proof, migration impact, recovery path and commit.
- Update this plan and the Brain authority whenever ownership or contracts change.

## Current scope boundary

Batches 1 and 2 do not migrate localStorage to a server database, implement new evidence graph storage, delete legacy persisted data, or remove the Channel Context Intake scaffold. Those require separate verification and acceptance work.
