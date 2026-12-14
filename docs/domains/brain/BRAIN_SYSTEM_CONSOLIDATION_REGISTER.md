# Brain System Consolidation Register

**Status:** Active
**Date:** 2026-12-14

| System/path | Classification | Decision | Gate |
|---|---|---|---|
| `src/context/channelContextQuestions.ts` | Canonical | Keep; sole 20-question registry | Tests assert 8 opening + 12 progressive |
| `src/context/ChannelContextProfile.ts` | Canonical | Keep; profile contract | Preserve existing optional fields |
| `src/context/ChannelContextScoring.ts` | Canonical | Keep; score opening required fields | Ensure completion means only required answers |
| `src/services/aiBrainContext.ts` | Canonical persistence + adapter | Keep; legacy fields remain temporarily | Migration and channel-scope tests |
| `src/views/AIBrainCommandInterface.tsx` | Canonical first-run UI | Opening questions only | Eight-step wizard and save/defer behavior |
| `src/views/settings/ChannelContextSettingsSection.tsx` | Canonical full-profile UI | Keep; all 20 questions | Same registry and same profile |
| `AI_BRAIN_INTAKE_QUESTIONS` | Duplicate definition | Retired from service | Field-key compatibility list replaces it |
| `LEGACY_CREATOR_PROFILE_FIELDS` | Adapter metadata | Keep temporarily | Remove only after zero-consumer proof |
| `ChannelContextIntakeApi.ts` scaffold | Scaffold / unknown reachability | Do not delete in batches 1–2 | Route/import/runtime caller audit first |
| `EvidenceQualityValidationApi.ts` scaffold | Scaffold / unknown reachability | Do not delete in batches 1–2 | Connect UI to canonical quality service or prove unused |
| `ChannelContextGraphBuilder.ts` | Structural projection | Keep, do not call evidence graph | Add evidence edges only under explicit contract |
| `EvidenceRecord.ts` + resolver + quality | Canonical evidence foundation | Keep distinct from creator profile | End-to-end provenance tests |
| localStorage profile persistence | Existing persistence boundary | Retain in this phase | Durable cross-device migration is separate work |

## Consolidation rules

- Do not combine creator context, user controls, style profile, evidence lineage, outcome learning and trace storage into one undifferentiated store.
- Share schemas, IDs, adapters and persistence infrastructure where appropriate; preserve distinct semantics.
- A scaffold is not dead code until routes, imports, runtime callers and tests have been checked.
- Documentation is not proof of shipped behavior.
- Quarantine first; delete only after migration, tests and zero-reachability proof.
