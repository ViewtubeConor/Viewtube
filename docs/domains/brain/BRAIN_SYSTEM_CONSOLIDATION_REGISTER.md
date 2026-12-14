# Brain System Consolidation Register

**Status:** Active
**Updated:** 2026-12-14

| System/path | Classification | Decision | Gate |
|---|---|---|---|
| `src/context/channelContextQuestions.ts` | Canonical | Keep; sole 20-question registry | 8 opening + 12 progressive tests |
| `src/context/ChannelContextProfile.ts` | Canonical | Keep; profile contract | Preserve optional legacy fields |
| `src/context/ChannelContextScoring.ts` | Canonical | Keep; opening completion score | Required-field semantics |
| `src/services/aiBrainContext.ts` | Canonical persistence + adapter | Keep; legacy fields remain temporarily | Migration and channel-scope tests |
| `src/views/AIBrainCommandInterface.tsx` | Canonical first-run UI | Opening questions only | Wizard/save/defer runtime checks |
| `src/views/settings/ChannelContextSettingsSection.tsx` | Canonical full-profile UI | Keep; full registry | Same profile and registry |
| `AI_BRAIN_INTAKE_QUESTIONS` | Duplicate definition | Retired; compatibility field list remains | Remove adapter only after zero consumers |
| `ChannelContextIntakeApi.ts` + hook | Quarantined scaffold | No longer called by registered page; files retained for recovery | Route and feature-flag disposition before deletion |
| `ChannelContextIntakePage.tsx` | Compatibility landing page | Directs users to canonical Brain onboarding/settings; no scaffold fetch | Verify destination UX and route lifecycle |
| `EvidenceQualityValidationApi.ts` | Canonical read-only adapter | Calls EvidenceIntelligenceResolver; no independent endpoint/store | Test scope/provenance and actual canonical bundle |
| `EvidenceQualityValidationPage.tsx` | Registered quality UI | Loads real report, no longer labels action as stub | Visual/accessibility check and report UX |
| `ChannelContextGraphBuilder.ts` | Creator-context projection | Optional exact-sourceRef evidence IDs from CreatorAnswerEvidence; no invented IDs | Verify channel scope and sourceRef mapping |
| `EvidenceRecord.ts` + resolver + quality | Canonical evidence foundation | Keep distinct from creator profile | End-to-end prompt/grade/snapshot parity |
| localStorage profile persistence | Existing persistence boundary | Retain in this phase | Durable cross-device migration is separate |

## Consolidation rules

- Keep creator context, controls, style profile, evidence lineage, outcome learning and trace storage semantically distinct.
- Share schemas, IDs, adapters and persistence infrastructure where appropriate.
- A registered scaffold is not dead code; quarantine its execution path and retain it until route/caller review is complete.
- Documentation is not proof of shipped behavior.
- Delete only after migration, tests and zero-reachability proof.
