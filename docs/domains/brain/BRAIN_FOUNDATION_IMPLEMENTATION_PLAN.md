# Brain Foundation Implementation Plan

**Status:** Batches 1–2 implemented on a feature branch; verification pending
**Date:** 2026-12-14
**Repository:** `ViewtubeConor/Viewtube`
**Base/default branch:** `fix/studio-controls-regression-recovery-2026-10-31`
**Implementation branch:** `feat/brain-onboarding-foundation-batch-1-2-2026-12-14`
**Parent authority:** [Brain domain](../BRAIN.md)
**Related audit:** [Evidence & Context audit](./EVIDENCE_AND_CONTEXT.md)

## Executive decision

Converge creator onboarding into one staged question registry and one ChannelContextProfile. The first-run experience asks eight essential questions. Twelve additional questions are progressively available in the existing Channel Context Settings screen. Existing persistence and compatibility fields are preserved; this implementation does not create another profile store.

## Quick wins and essential work

1. Correct the actual question inventory: the source registry had 30 entries, not 25.
2. Establish a single canonical question registry.
3. Divide the registry into eight opening and twelve progressive questions.
4. Define the field path and category for each question.
5. Explicitly label every answer as creator-provided.
6. Keep question relevance weights distinct from evidence confidence.
7. Reuse the existing ChannelContextProfile.
8. Reuse the existing local profile persistence path for this phase.
9. Keep the existing channel-scoped storage key and migration checks.
10. Reuse the existing settings page for progressive completion.
11. Make the first-run wizard ask only the opening eight.
12. Replace the legacy question-definition array with a compatibility list of legacy profile field keys.
13. Preserve series metadata and other optional legacy profile values even though they are not part of the new 20-question flow.
14. Preserve goal target data and completion/defer state.
15. Add tests for question count, stage membership, field uniqueness, persistence and evidence projection.
16. Document scaffold retirement as a later reachability-gated task.
17. Keep creator context graph and evidence lineage graph distinct.
18. Do not treat source/capability preferences as authorization.
19. Do not promote creator statements into measured analytics.
20. Keep persistence modernization separate from the onboarding change.

## Canonical question set

### Opening — eight required questions

1. What is your channel name? — `identity.name`
2. What does your channel make, and what is it about? — `identity.description`
3. What is your channel's main topic or niche? — `identity.niche`
4. Who is your ideal viewer? — `audience.idealViewer`
5. What does that viewer come to your channel to learn, experience, or accomplish? — `audience.problem`
6. What is your main goal for the next 90 days? — `goals.primaryGoal`
7. What content do you publish, and what format should we prioritize? — `content.types`
8. What should your channel's voice and presentation feel like? — `brand.voice`

### Progressive — twelve optional questions

9. What would success look like for your channel in 12 months? — `goals.successDefinition`
10. What transformation should viewers experience after watching? — `audience.transformation`
11. What experience level best describes your core audience? — `audience.experienceLevel`
12. Which content formats have worked best, or do you want to develop? — `content.bestFormats`
13. How often can you realistically publish? — `content.frequency`
14. Which subjects and themes should Brain prioritize? — `content.priorityThemes`
15. Which subjects, themes, or treatments should Brain avoid? — `content.blockedThemes`
16. Rank views, subscribers, retention, watch time, revenue, engagement and consistency. — `goals.priorityRanking`
17. Which channels are useful competitors, collaborators or creative references? — `identity.competitors`
18. Do you have products, services, memberships or other offers? — `goals.offers`
19. What should viewers ideally do after watching? — `goals.primaryCTA`
20. How much creative freedom should AI use, from 1 to 10? — `brand.creativity`

## Answer interpretation and evidence

Creator answers are valuable context, not independently verified facts. The evidence projection must retain the existing `USER_PROVIDED` epistemic state and channel identity.

- A stated audience is a creator-described audience, not verified demographics.
- A stated performance winner is a creator claim until analytics verifies it.
- A strategic goal is intent, not a measured target or forecast.
- A preferred source or capability is not a permission grant.
- Derived interpretations must remain distinct from the source answer and retain provenance.
- Numeric metrics must come from canonical analytics evidence, not natural-language answers.
- Contradictions should be surfaced, not silently resolved by overwriting either source.
- Channel context must remain scoped to the selected channel.

## Consolidation and quarantine decisions

| Item | Decision |
|---|---|
| `channelContextQuestions.ts` | Canonical 20-question registry |
| `ChannelContextProfile.ts` | Canonical structured profile |
| `ChannelContextScoring.ts` | Required opening completion score |
| `aiBrainContext.ts` | Existing persistence and compatibility boundary |
| `AIBrainCommandInterface.tsx` | Opening wizard uses eight opening questions |
| `ChannelContextSettingsSection.tsx` | Full 20-question progressive editor |
| Legacy question array | Retired; field-key compatibility list remains |
| Legacy profile fields | Retained until all consumers and persisted records are migrated |
| Channel Context Intake scaffold | Not removed; requires route/import/runtime reachability proof |
| Evidence Quality Validation scaffold | Not removed; requires consumer audit and canonical service integration |
| localStorage keys | Retained; no destructive migration in this batch |

## Implementation batches

### Batch 1 — documentation and inventory

Create and maintain:
- `BRAIN_FOUNDATION_CLEANUP_PLAN.md`
- `UNIFIED_CREATOR_ONBOARDING_SPEC.md`
- `ONBOARDING_MIGRATION_MAP.md`
- `BRAIN_SYSTEM_CONSOLIDATION_REGISTER.md`
- `BRAIN_QUARANTINE_REGISTER.md`
- `BRAIN_FOUNDATION_ACCEPTANCE.md`
- This implementation record.

### Batch 2 — onboarding consolidation

- Implement staged canonical registry.
- Limit first-run wizard to opening questions.
- Keep all questions in the existing settings editor.
- Replace duplicate legacy question definitions with field-key compatibility metadata.
- Preserve existing profile shape and storage.
- Test question counts, field uniqueness, profile persistence, channel isolation and evidence projection.

### Batch 3 — scaffold retirement

Do not delete scaffold APIs by name alone. Search routes, imports, runtime callers, tests and feature flags. Quarantine only after identifying a canonical replacement. Remove only after zero-reachability proof and passing regression tests.

### Batch 4 — evidence quality

Connect quality UI to the deterministic evidence-quality owner; improve metric identity, units, scale, timeframe and provenance checks. Keep graph semantics distinct.

### Batch 5 — durable persistence

Design authenticated cross-device persistence, sync, versioning, conflict handling, export and deletion as a separate migration.

## Verification still required

The GitHub source edits and documentation commits are present on the implementation branch. This environment has not run repository-local commands or browser checks. Before merge, run:

```bash
npx vitest run src/services/__tests__/aiBrainCreatorIntelligenceRebuild.test.ts src/services/aiBrainContext.test.ts
npm run typecheck
npm run build
```

Also verify the eight-step wizard and twenty-question settings editor in a browser, then confirm existing profiles migrate without data loss and remain channel-isolated.

## No destructive cleanup authorized

This batch does not delete legacy persisted data, remove legacy profile fields, remove scaffold APIs, replace localStorage, alter authorization, or merge evidence/context graphs. Those changes require separate reachability, migration and acceptance proof.
