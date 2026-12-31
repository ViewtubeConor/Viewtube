# AI Brain Product Rebuild — Existing System & Route Map

**Status:** Initial source audit; verify against each implementation PR  
**Branch:** `feature/ai-brain-product-rebuild-2026-12-30`

## Repository boundary

The active development work is being prepared in `ViewtubeConor/Viewtube`, on its actual default branch `fix/studio-controls-regression-recovery-2026-10-31`. The separate production source is `themotionvisual/ViewTubeBUILD` on `main`. The production repository was inspected read-only; this work must not assume the repositories are interchangeable or overwrite production-only changes.

## Confirmed onboarding baseline

PR #373 — [feat(onboarding): connect guided creator conversation and first profile](https://github.com/ViewtubeConor/Viewtube/pull/373) — is merged.

Its PR description records:
- Connected-channel setup continues into a guided conversation.
- Four adaptive opening questions, with a 2–6 question contract.
- Chat-like one-question-at-a-time flow, optional answer chips, free text, skip and progress.
- Existing account onboarding context supports resume across reloads/devices.
- Evidence-validated creator profile and 3–5 step starter game plan.
- Existing evidence packet, knowledge model, question registry and VT-SYNC first-run preset are reused.
- Comment reads require explicit first-run consent and existing comments permission.
- Community-post ingestion is deferred until a supported permissioned producer is verified.
- Exact channel identity is checked before cache, VT-SYNC or Brain evidence is used.
- The PR description explicitly says live verification with a real channel, first sync and Gemini credentials remains required.

This means the new UI must expose the merged flow and test it; it must not recreate it.

## Existing creator-facing route candidates

The current navigation component `src/components/brain/BrainWorkspaceNavigation.tsx` references:

| Current path | Current destination |
|---|---|
| `/brain/toolbox` | Brain toolbox |
| `/brain/toolbox/capabilities` | Capability discovery |
| `/brain/toolbox/knowledge` | Knowledge & memory |
| `/ai-brain` | Full Brain conversation |
| `/tools/brain-command-center` | Brain command center |
| `/analytics` | Analytics |
| `/projects` | Projects |
| `/studio` | Studio |

The page registry also identifies `/ai-brain` as a production top-nav page and `/brain-controls` as a production route currently hidden from navigation. Verify exact route elements and current redirects before changing any path.

## Source inventory

| File / directory | Current responsibility | Rebuild treatment |
|---|---|---|
| `src/views/BrainUserToolbox.tsx` | Brain destination launcher | Replace with the new home/workspace entry or preserve as compatibility wrapper |
| `src/views/AIBrainCommandInterface.tsx` | Main chat, runtime context, prompt library and numerous Brain interactions | Preserve core behavior; separate page presentation and shared shell incrementally |
| `src/views/BrainCapabilityWorkspace.tsx` | Creator-facing capability catalogue | Convert to task-oriented Opportunities/quick-start discovery |
| `src/views/BrainKnowledgeMemoryWorkspace.tsx` | Creator knowledge, memory claims and learning entries | Recompose as Learning & Memory |
| `src/views/BrainControlsPage.tsx` | Permission settings and context controls | Move to secondary Brain Settings |
| `src/views/BrainCommandCenter.tsx` | Command-center and internal orchestration concepts | Keep in Advanced / Administration unless a creator workflow is verified |
| `src/components/onboarding/GuidedCreatorConversation.tsx` | Adaptive guided creator conversation and report | Reuse; improve presentation/accessibility only with tests |
| `src/components/onboarding/FirstRunOnboardingHost.tsx` | First-run onboarding host and dismissal | Reuse; connect to the persistent Onboarding destination |
| `src/components/brain/BrainWorkspaceNavigation.tsx` | Current workspace links | Replace with canonical primary navigation and compatibility links |
| `src/components/brain/BrainEvidenceDrawer.tsx` | Evidence inspection | Reuse as shared evidence presentation |
| `src/components/brain/BrainRuntimePanel.tsx` | Runtime / readiness details | Move technical details into contextual status or Advanced |
| `src/components/brain/BrainPromptLibrary.tsx` | Prompt registry UI | Move to Advanced; canonical prompt source remains documentation + registry |
| `src/services/brain/BrainCapabilityRegistry.ts` | Capability source of truth | Preserve |
| `src/services/brain/BrainUserControls.ts` | Saved creator permission gates | Preserve |
| `src/services/brain/BrainRuntimeSnapshot.ts` | Runtime snapshot | Preserve |
| `src/services/brain/*`, `src/services/aiBrain*` | Evidence, memory, conversation, runtime and persistence | Map before changing; preserve contracts |

## Risks to resolve before page implementation

1. **Three overlapping entry points:** `/brain/toolbox`, `/ai-brain`, and command center currently compete for the Brain identity.
2. **Capability catalogue as product navigation:** capability IDs and availability are internal concepts; creators need tasks and outcomes.
3. **Onboarding visibility:** PR #373 connects the first-run flow, but the persistent route and incomplete-profile entry point need verification.
4. **Prompt surface prominence:** Prompt Library is useful for governance but not a primary creator destination.
5. **Settings mixed into context:** permissions, data readiness, creator answers and channel facts must be separate concepts.
6. **Route compatibility:** old URLs, deep links and pending handoffs must continue to resolve.
7. **Source-of-truth split:** development and production repositories need a deliberate reconciliation path.
8. **Channel/project switching:** all displayed evidence and async results must remain correctly scoped.

## Required implementation audit

Before touching existing view files, fetch the complete current implementations and map:
- Which page mounts which component.
- All route paths, aliases and registry entries.
- All local state and persistence keys.
- All server/API calls and canonical services.
- All permission gates and consent prompts.
- Existing tests and their test commands.
- Any cross-page navigation, query-string draft handoff or pending workflow links.

The initial package inspection confirmed a Vite + TypeScript + React application, with Vitest and scripts including `typecheck`, `lint`, `build`, `test:focused`, `verify:evidence`, `test:ai-systems-governance` and `test:ai-systems-herald`. Confirm package scripts from the branch before running them.

## Exit criteria for the audit phase

- A verified route-to-component map.
- A page-to-service/data contract matrix.
- An inventory of reusable components and tests.
- A list of redundant or conflicting UI entry points.
- A migration plan that preserves all existing user-visible tasks and backend contracts.
- A written statement of what is implemented, partial, blocked, and not implemented.
