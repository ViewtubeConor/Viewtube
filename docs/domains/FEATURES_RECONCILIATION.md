# ViewTube Central Features Domain — Repository Reconciliation

**Production Date:** 2026-12-10  
**Last Edited:** 2026-12-10  
**Class:** DOMAIN_RECONCILIATION  
**Status:** INITIAL REPOSITORY CROSSWALK COMPLETE · FEATURE MATURITY / RUNTIME CERTIFICATION OPEN  
**Parent Authority:** `docs/domains/FEATURES.md`  
**Task authority:** `docs/governance/TASK_AUTHORITY.md`  
**Canonical task workspace:** `docs/recovery/task-index/ViewTube-Task-Index.html`  
**Branch inspected:** `fix/studio-controls-regression-recovery-2026-10-31`

## 1. Purpose and scope

This document reconciles all 49 feature families in the Central Features Domain against existing repository artifacts and the canonical Task Index. It is a crosswalk, not a second backlog and not a declaration of completion.

The review inspected the canonical feature inventory, scoped architecture and implementation documents, current source tree, selected code/test anchors, Task Authority, Task Index operating rules, Task Index HTML, and the December 10 Task Index reconciliation record.

### Evidence labels

- **CODE + DOC** — source implementation artifacts and substantial documentation both exist.
- **CODE + TEST + DOC** — source and focused tests exist, alongside substantial documentation.
- **CODE + TASK** — source artifacts and existing task records exist; a current canonical plan may also exist.
- **DOC + TASK** — substantial plan/specification and existing task records exist; implementation maturity is not certified.
- **DOC / TASK** — the repository has substantial planning/task lineage; code-level maturity still needs focused inspection.

These labels describe evidence presence only. They do not mean the feature is complete, production-connected, or verified. A file path establishes artifact existence, not that a production caller uses it. A test file establishes test coverage exists, not that the full creator workflow passes.

## 2. Task identity and mutation constraints

- All mapped `vt-####` identifiers already exist in the inspected Task Index corpus. The mapping was mechanically checked against the HTML; no unknown task IDs were included.
- The HTML currently renders 1,584 unique IDs across 36 modules according to `docs/recovery/task-index/PROVENANCE.md`. The raw embedded source contains repeated source references, so task identity must always be deduplicated globally by ID.
- Existing task IDs are references, not a claim about their current lifecycle or completion. The crosswalk does not change status, priority, ownership or acceptance criteria.
- No permanent task ID was created, renumbered, merged, deleted or marked complete.
- New work must be proposed through Task Authority only after duplicate/continuation/supersession classification, owner and observable acceptance criteria are established.
- Preserve task histories and donor provenance. Do not create a second feature task ledger.

## 3. Feature-by-feature evidence and existing task crosswalk

### Foundational feature systems

| ID | Feature | Evidence class | Repository evidence anchors | Existing Task Index IDs |
|---|---|---|---|---|
| FTR-001 | Post-publication Analytics & Outcome Pipeline | CODE + TEST + DOC | `src/services/postPublicationOutcomePipeline.test.ts`; `src/services/asset-engine/PostPublishAnalyticsBridge.ts`; `docs/architecture/POST_PUBLICATION_ANALYTICS_OUTCOME_PIPELINE_INTEGRATION_2026-10-15.md` | `vt-1679`, `vt-1709`, `vt-2528` |
| FTR-002 | Brain Evidence & Provenance Systems | CODE + TEST + DOC | `src/services/brain/EvidenceRecord.ts`; `src/services/brain/BrainEvidenceQuality.ts`; `docs/brain/EVIDENCE_UNIFICATION_PLAN.md`; `docs/domains/BRAIN.md` | `vt-1721`, `vt-2487`, `vt-2526` |
| FTR-003 | YouTube Studio CSV + Google Sheets Analytics Reconciliation | CODE + DOC + TASK | `src/services/analytics/DataStore.ts`; `src/services/analytics/MetricRegistry.ts`; `src/services/externalIngestSources.ts`; `src/features/capabilities/csv-document-analytics/` | `vt-2482`, `vt-2510`, `vt-2205`, `vt-1575` |
| FTR-004 | Projects, Calendar & Content Planning | CODE + DOC + TASK | `src/components/projects/ProjectBuilder.tsx`; `src/components/projects/ProjectPlannerCalendar.tsx`; `docs/Projects.md`; `docs/architecture/VIEWTUBE_PROJECTS_CONTENTBUILD_WORKFLOW_MASTER_RESOURCE.md` | `vt-1661`, `vt-1271`, `vt-1272`, `vt-1666`, `vt-1668` |
| FTR-005 | YouTube API Integrations & Feature Coverage | CODE + DOC + TASK | `api/youtube/`; `server/simple-youtube.mjs`; `docs/architecture/YOUTUBE_API_STABILIZATION_V1_TRACKER.md` | `vt-2809`, `vt-2200`, `vt-1589` |
| FTR-006 | Google Account OAuth, Session & Connection Completion | CODE + DOC + TASK | `server/account-auth.mjs`; `server/account-store.mjs`; `src/services/googleOAuthConsent.ts`; current authority `docs/architecture/SIMPLE_AUTH_V1.md`; historical sequencing `docs/architecture/YOUTUBE_AUTH_API_SIMPLIFICATION_PLAN.md` | `vt-1530`, `vt-1533`, `vt-1535`, `vt-2197`, `vt-2198`, `vt-2715` |
| FTR-007 | Asset Engine & ContentBuild Systems | CODE + DOC + TASK | `src/services/asset-engine/ContentBuildRepository.ts`; `src/services/asset-engine/GenerationWorkflow.ts`; `src/services/asset-engine/contracts.ts`; `docs/architecture/VIEWTUBE_ASSET_ENGINE_MASTER_RESOURCE.md` | `vt-1661`, `vt-1668`, `vt-1689`, `vt-2588` |
| FTR-008 | Channel Profile & Creator Onboarding | CODE + DOC + TASK | `src/context/channelContextQuestions.ts`; `src/services/brain/OnboardingBootstrap.ts`; `src/views/settings/ChannelContextSettingsSection.tsx`; `docs/brain/CHANNEL_CONTEXT_SYSTEM.md` | `vt-2746`, `vt-2268`, `vt-2269`, `vt-2780` |
| FTR-009 | Vault Assets, Content & File Storage | CODE + TEST + DOC + TASK | `src/features/vault-workbench/`; `src/components/subtoolbox/VaultAssetModule.tsx`; current domain authority `docs/domains/VAULT.md`; controlling plan `tasks/viewtube-vault/plan.md`; technical master `docs/vault/VAULT_ASSET_WORKBENCH_MASTER.md` | `vt-2804`, `vt-2807`, `vt-1682`, `vt-1683`, `vt-1689` |

### Additional repository-evidenced feature systems

| ID | Feature | Evidence class | Repository evidence anchors | Existing Task Index IDs |
|---|---|---|---|---|
| FTR-010 | VT-SYNC Analytics Acquisition & Dataset Synchronization | CODE + DOC + TASK | `src/features/vt-sync-local/`; `docs/analytics/VIEWTUBE_ANALYTICS_VT_SYNC_MASTER_RESOURCE.md` | `vt-1545`, `vt-1546`, `vt-1547`, `vt-1550`, `vt-2716`, `vt-2747` |
| FTR-011 | Analytics Dataset & Report-Family Registry | CODE + DOC + TASK | `src/features/vt-sync-local/upstream/analyticsReportRegistry.ts`; `src/features/vt-sync-local/upstream/analyticsMetricContract.ts`; `docs/analytics/VIEWTUBE_ANALYTICS_VT_SYNC_MASTER_RESOURCE.md` | `vt-1574`, `vt-1575`, `vt-2622`, `vt-2623` |
| FTR-012 | CSV, ZIP & Google Sheets Analytics Import/Reconciliation | CODE + DOC + TASK | `src/services/analytics/DataStore.ts`; `src/services/externalIngestSources.ts`; `src/features/capabilities/csv-document-analytics/` | `vt-2482`, `vt-2510`, `vt-2204`, `vt-2205`, `vt-2633`, `vt-2634` |
| FTR-013 | Canonical Metrics, Windows & Comparability | CODE + TEST + DOC + TASK | `src/services/analytics-canon/`; `src/services/analytics/windows.ts`; `src/services/analytics/MetricComparabilityPolicy.ts` | `vt-1574`, `vt-1575`, `vt-1576`, `vt-2202`, `vt-2497`, `vt-2623` |
| FTR-014 | Analytics Tables, Data Visuals & Controller System | CODE + DOC + TASK | `src/features/vt-sync-local/shell/`; `src/components/UnifiedAnalyticsVisualModule.tsx`; `docs/MOBILE_ANALYTICS_CONTROLLER_TEST_MATRIX_2026-09-14.md` | `vt-1551`, `vt-1553`, `vt-1546`, `vt-2511`, `vt-2624`, `vt-2639` |
| FTR-015 | Post-Publication Analytics Checkpoints & Outcome Pipeline | CODE + TEST + DOC + TASK | `src/services/postPublicationOutcomePipeline.test.ts`; `src/services/asset-engine/PostPublishAnalyticsBridge.ts`; post-publication outcome integration plan | `vt-1679`, `vt-1709`, `vt-2528`, `vt-2525` |
| FTR-016 | Deterministic Analytics Intelligence Hub | CODE + TEST + DOC + TASK | `src/components/IntelligenceHub/`; `src/services/brain/DeterministicAnalyticsInsights.ts`; deterministic evidence master plan | `vt-2707`, `vt-1711`, `vt-2486` |
| FTR-017 | Brain Evidence Records, Provenance & Quality Gates | CODE + TEST + DOC + TASK | `src/services/brain/EvidenceRecord.ts`; `src/services/brain/BrainEvidenceQuality.ts`; evidence unification plan | `vt-1573`, `vt-1576`, `vt-1721`, `vt-2526` |
| FTR-018 | Brain Evidence Explorer & Evidence Review | CODE + DOC + TASK | `docs/brain/ui-coverage/01-evidence-explorer.md`; `docs/brain/ui-coverage/08-evidence-conflict-explorer.md`; `src/components/IntelligenceHub/EvidencePreflightPanel.tsx` | `vt-1721`, `vt-2486`, `vt-2487` |
| FTR-019 | Anomaly Detection & Explainable Intelligence Signals | CODE + TASK | `src/services/brain/AnalyticsIntelligenceWorkflow.ts`; `src/components/IntelligenceHub/DeterministicAnalyticsFindingsPanel.tsx`; anomaly thread artifact | `vt-2036`, `vt-2885`, `vt-2422` |
| FTR-020 | Brain Runtime & Creator AI Orchestration | CODE + DOC + TASK | `src/services/brain/`; `src/services/brain/BrainOrchestrator.ts`; `docs/domains/BRAIN.md` | `vt-1715`, `vt-1716`, `vt-1717`, `vt-2893` |
| FTR-021 | Creator Context Broker & Task-Specific Context Resolution | CODE + DOC + TASK | `src/context/channelContextScope.ts`; `src/services/brain/BrainProjectContext.ts`; Brain phase completion record | `vt-1718`, `vt-2588`, `vt-2833`, `vt-2277` |
| FTR-022 | Channel Profile, Creator Context & Onboarding | CODE + DOC + TASK | `docs/brain/CHANNEL_CONTEXT_SYSTEM.md`; `src/context/channelContextQuestions.ts`; `src/services/brain/OnboardingBootstrap.ts` | `vt-2268`, `vt-2269`, `vt-2746`, `vt-2780` |
| FTR-023 | Brain Knowledge, Memory & Governed Learning Promotion | CODE + DOC + TASK | `src/services/brain/ChannelKnowledgeProjection.ts`; `src/services/brain/BrainMemoryClaims.ts`; `docs/domains/BRAIN.md` | `vt-2486`, `vt-2488`, `vt-2489`, `vt-2525`, `vt-2877` |
| FTR-024 | Google OAuth, Account Session & Credential Lifecycle | CODE + DOC + TASK | `server/account-auth.mjs`; `src/services/googleOAuthConsent.ts`; OAuth simplification and API stabilization plans | `vt-1530`, `vt-1531`, `vt-1533`, `vt-1535`, `vt-2197`, `vt-2198` |
| FTR-025 | Typed YouTube Data API Gateway & Capability Model | CODE + DOC + TASK | `api/youtube/`; `server/simple-youtube.mjs`; YouTube API stabilization tracker | `vt-2809`, `vt-2200`, `vt-1589` |
| FTR-026 | YouTube Analytics & Reporting API Services | CODE + DOC + TASK | `server/youtube-analytics-matrix.mjs`; `src/services/analytics/`; YouTube API stabilization tracker | `vt-1575`, `vt-2202`, `vt-2622`, `vt-2623` |
| FTR-027 | Video Manager & Published-Video Operations | CODE + DOC + TASK | `src/views/VideoManager.tsx`; `src/services/youtube/`; YouTube API stabilization tracker | `vt-2297`, `vt-1614`, `vt-1679` |
| FTR-028 | Playlist Management & Video Organization | CODE + DOC + TASK | `api/youtube/`; `docs/architecture/YOUTUBE_API_STABILIZATION_V1_TRACKER.md`; `docs/YouTube.md` | `vt-1554`, `vt-1632`, `vt-1623`, `vt-2642` |
| FTR-029 | Comment Responder & Comment Moderation | CODE + DOC + TASK | `src/features/creator-engagement/`; `src/services/youtube/`; YouTube API stabilization tracker | `vt-2303`, `vt-2636`, `vt-2637`, `vt-2649`, `vt-2200` |
| FTR-030 | Video Publisher Write/Create Workspace | CODE + DOC + TASK | `src/views/VideoPublisher.tsx`; `docs/plans/VIEWTUBE_VIDEO_PUBLISHER_WRITE_CREATE_IMPLEMENTATION_PLAN_2026-10-09.md` | `vt-2298`, `vt-2299`, `vt-1454` |
| FTR-031 | Upload, Publish Transaction & Publication Verification | CODE + DOC + TASK | `src/services/asset-engine/PublishTransaction.ts`; `src/services/asset-engine/ApprovedPublishSnapshot.ts`; publisher write/create plan | `vt-1714`, `vt-1679`, `vt-2932`, `vt-2937` |
| FTR-032 | Integrated Metadata Intelligence & Candidate Generation | CODE + DOC + TASK | `src/components/PublisherMetadataPackageOptions.tsx`; `src/components/metadata/PublishingControls.tsx`; integrated metadata master plan | `vt-1707`, `vt-1712`, `vt-2298`, `vt-2560` |
| FTR-033 | Publishing Package Persistence, Versions & Approved Snapshots | CODE + DOC + TASK | `src/services/asset-engine/PublishingPackageProjection.ts`; `src/services/asset-engine/ApprovedPublishSnapshot.ts`; publisher write/create plan | `vt-1714`, `vt-1679`, `vt-1709` |
| FTR-034 | Metadata Change History, Experimentation & Outcome Analysis | DOC + TEST + TASK | `docs/product/studio-hub/METADATA_INTELLIGENCE_HISTORY_AND_ANALYTICS_ARCHITECTURE_2026-10-06.md`; post-publication outcome tests; metadata master plan | `vt-2528`, `vt-1679`, `vt-1709`, `vt-2062` |
| FTR-035 | Project Builder & Project Workspace | CODE + DOC + TASK | `src/components/projects/ProjectBuilder.tsx`; `src/components/projects/ProjectStudioCanonical.tsx`; Projects/ContentBuild master resource | `vt-1661`, `vt-1271`, `vt-1664`, `vt-1666`, `vt-2516` |
| FTR-036 | Project Board, Kanban & Task Lifecycle | CODE + DOC + TASK | `src/components/projects/ProjectBoardWorkspace.tsx`; `src/components/projects/ProjectKanbanWorkspace.tsx`; project lifecycle vocabulary | `vt-1393`, `vt-1394`, `vt-1658`, `vt-1660`, `vt-1662`, `vt-2515`, `vt-2516` |
| FTR-037 | Project Planner Calendar & Scheduling | CODE + DOC + TASK | `src/components/projects/ProjectPlannerCalendar.tsx`; `src/services/calendar/projectCalendarEvents.ts`; calendar integration plan | `vt-1272`, `vt-1665`, `vt-1666`, `vt-1706`, `vt-2825`, `vt-2829` |
| FTR-038 | ContentBuild Identity, Lifecycle Repository & Event History | CODE + DOC + TASK | `src/services/asset-engine/ContentBuildRepository.ts`; `src/services/asset-engine/ProjectContentBuildBridge.ts`; Asset Engine master resource | `vt-1661`, `vt-1668`, `vt-2339`, `vt-2358`, `vt-2588`, `vt-2836` |
| FTR-039 | Asset Engine Generation Workflow & Tool Context | CODE + DOC + TASK | `src/services/asset-engine/GenerationWorkflow.ts`; `src/services/asset-engine/ToolContext.ts`; `src/services/assetEngine.ts` | `vt-1678`, `vt-2130`, `vt-2397`, `vt-2836` |
| FTR-040 | Asset Graph, Variants, Versions & Final Selection | CODE + DOC + TASK | `src/services/asset-engine/contracts.ts`; `src/services/asset-engine/ContentBuildRepository.ts`; Asset Engine master resource | `vt-1689`, `vt-2397`, `vt-2398`, `vt-2836` |
| FTR-041 | Vault Library & Adaptive Asset Workbench | CODE + DOC + TASK | `src/features/vault-workbench/`; `src/components/subtoolbox/VaultAssetModule.tsx`; `docs/domains/VAULT.md`; `docs/vault/VAULT_ASSET_WORKBENCH_MASTER.md` | `vt-2804`, `vt-2807`, `vt-1682`, `vt-1683`, `vt-2603` |
| FTR-042 | Vault Import Station & Ingestion Preflight | CODE + TEST + DOC + TASK | `src/services/__tests__/vaultImport.test.ts`; `src/services/__tests__/vaultDuplicatePreflight.test.ts`; `docs/domains/VAULT.md`; controlling `tasks/viewtube-vault/plan.md` | `vt-1684`, `vt-2510`, `vt-2204`, `vt-2205` |
| FTR-043 | Vault Search, Spectrum Tags & Smart Collections | CODE + TEST + DOC + TASK | `src/services/__tests__/vaultBrainSearch.test.ts`; `src/services/__tests__/vaultSmartCollectionAdvanced.test.ts`; `src/services/__tests__/vaultAdvancedFilterPersistence.test.ts` | `vt-1684`, `vt-1686`, `vt-2538`, `vt-2810` |
| FTR-044 | Vault Batch Operations, Organization & Export | CODE + TEST + DOC + TASK | `src/services/__tests__/vaultBatchOperations.test.ts`; `src/services/__tests__/vaultBatchOrganization.test.ts`; `src/services/__tests__/vaultMetadataExport.test.ts` | `vt-1839`, `vt-1684`, `vt-2215`, `vt-2216` |
| FTR-045 | Vault Media Inspection, Processing & Derivatives | CODE + TEST + DOC + TASK | `server/vault-media-processing.mjs`; `server/vault-intelligence.mjs`; Vault inspection and media-operation tests | `vt-1756`, `vt-2044`, `vt-2404`, `vt-2491`, `vt-2594` |
| FTR-046 | Vault Asset Lineage, Versions, Rights & Usage | CODE + TEST + DOC + TASK | Vault lineage/version/review-governance tests; `docs/vault/VAULT_ASSET_WORKBENCH_MASTER.md` | `vt-1683`, `vt-1689`, `vt-2398`, `vt-2538` |
| FTR-047 | YouTube Editor, Project Bridge & Remotion Rendering | CODE + DOC + TASK | `src/features/editor/`; `src/remotion-editor/src/engine/FEATURES.md`; Editor master resource; desktop project bridge handoff | `vt-1747`, `vt-1748`, `vt-1749`, `vt-2341`, `vt-2345`, `vt-2351`, `vt-2688`, `vt-2811` |
| FTR-048 | Script Architect & Script Project Persistence | CODE + TEST + DOC + TASK | `src/features/script-architect/scriptProjectStore.ts`; script project store tests; Asset Engine migration plan | `vt-2277`, `vt-2839`, `vt-2938` |
| FTR-049 | Video Director & Structured Production Project | CODE + TEST + DOC + TASK | `src/features/video-director/projectSchema.ts`; `src/features/video-director/projectStore.ts`; project store tests; Editor master resource | `vt-2826`, `vt-2839`, `vt-2358` |

## 4. High-confidence ownership boundaries to preserve

1. **Analytics canonicalization:** analytics-canon owns metric normalization/comparability; VT-SYNC owns acquisition/orchestration and source-specific sync state; Data Tables/Data Visuals consume canonical projections. CSV/Sheets imports must retain source provenance and must not overwrite API truth without explicit conflict handling.
2. **Brain evidence:** BrainRuntime owns orchestration; evidence records and source adapters own traceable claims; creator-provided profile answers remain distinct from observed analytics evidence.
3. **Google identity and YouTube capability:** server-owned OAuth/session credentials and typed API capability checks are prerequisites for protected operations. Unsupported API actions must be labeled unavailable or handed off to YouTube Studio, not simulated as successful.
4. **Content identity:** Project → ContentBuild → Video Package → Asset Engine assets/variants → Publishing Package → YouTube video binding → analytics/outcome history remains one durable content lineage. Do not create competing project, asset, package or outcome stores.
5. **Vault:** Vault owns durable asset organization, inspection and retrieval. Project/ContentBuild and Editor own contextual production workflows; cross-tool links preserve identity and provenance rather than duplicating editing or project state.
6. **Editor:** VT_E1 and Remotion work must converge through the canonical editor/project bridge. Do not treat the existence of two editor code paths as proof of finished parity.
7. **Task governance:** Task Index IDs are stable. Task Authority owns identity/lifecycle and evidence-gated DONE. Domain feature status is separate from Task Index UI status.

## 5. Findings and unresolved audit work

### Confirmed by this pass

- All 49 feature entries have at least one concrete repository code, test, documentation or task anchor.
- The 40 additional entries are not free-standing speculative product concepts; they are grouped around existing code and/or substantial plans with corresponding task lineage.
- All task IDs in the crosswalk exist in the inspected Task Index source.
- All referenced code/document paths from the feature catalog resolved in the inspected repository tree.
- Existing feature owners and Task Authority remain intact; no task IDs or statuses were changed.

### Not yet certified

- Whether each source artifact is imported by a production route or current caller.
- Whether backend persistence is durable across accounts/devices where required.
- Whether the UI is complete, accessible and responsive on current mobile devices.
- Whether the full YouTube OAuth/API operations pass authenticated runtime tests.
- Whether all analytics source merges are correct under duplicate, stale, partial and conflicting data.
- Whether Project/ContentBuild/Asset Engine/Vault/Editor/Publishing Package links preserve identity end to end.
- Whether each feature's required acceptance criteria and existing tasks are current, non-duplicated and correctly sequenced.
- Whether a feature is DONE, PARTIAL, PLANNED, BLOCKED or DEFERRED. The source inventory alone does not establish those lifecycle judgments.

## 6. Wave 0 first-pass maturity findings — FTR-001 through FTR-019

This is a source inspection, not an end-to-end test run. The findings below are strong enough to shape implementation sequencing, but all runtime and deployment claims remain unverified.

| Feature | First-pass finding | Current maturity interpretation | Priority verification / gap |
|---|---|---|---|
| FTR-001 — Post-publication outcome | `runPostPublicationOutcomePipeline` is imported and invoked from `src/services/canonicalSync/repository.ts`; focused tests cover publication-to-checkpoint/evaluation flow. | Core service and a production sync integration point are present. | Verify actual authenticated sync invokes it on the deployed build; exercise exact ContentBuild/PublishTransaction/approved-snapshot/video identity and partial/retry cases. |
| FTR-002 — Brain evidence | `EvidenceRecord` and `BrainEvidenceQuality` contracts exist. Brain evidence unification docs describe prompt/grade/snapshot parity; the evidence explorer has its own UI coverage specification. | Core evidence model/quality logic exists; complete creator-facing review surface and current runtime parity remain unverified. | Inspect current BrainContextBroker/BrainRuntimeSnapshot callers and prove the exact records rendered, graded and snapshotted are identical; finish evidence explorer coverage. |
| FTR-003 — CSV + Sheets reconciliation | `EXTERNAL_INGEST_SOURCES` enables Google Sheets in `file_import` mode; YouTube Reporting is staged/disabled. Google Sheets therefore has a file-import bridge, not proof of a live Sheets API connector. Existing tasks cover CSV schema detection and mobile rehydration. | Partial: source contract and import paths exist; complete source merge and mobile persistence are not certified. | Verify real CSV/Sheets exports, schema/report-family mapping, ID/date joins, dedupe/conflict behavior, re-import and mobile Safari persistence. Clearly distinguish file import from live Sheets API sync. |
| FTR-004 — Projects / Calendar | Project Builder and Project Planner Calendar components exist; project identity service links Project to ContentBuild and Video Package. Existing task lineage calls for canonical project model and migration of important persistence from local-only state. | Substantial UI/model implementation exists; cross-tool persistence and all schedule handoffs remain unverified. | Verify one shared Project model across list/board/calendar/editor/publisher, server/account persistence, autosave/recovery and calendar event ownership. |
| FTR-005 — YouTube API | The YouTube API stabilization tracker explicitly says partially complete. It records completed typed endpoints and open items including moderation UI and legacy helper retirement. | Partial, with meaningful typed API coverage. | Finish tracker checklist against current code; verify all consumer routes, scopes, quota/retry behavior, unsupported handoffs and authenticated runtime. |
| FTR-006 — OAuth / session | Server-owned OAuth/session code and PostgreSQL account schema exist. `accountStoreMode()` selects `development-file` when `DATABASE_URL` is absent; therefore production account durability depends on deployment configuration. | Core server auth is implemented; production configuration and full connect/refresh/revoke journeys are not certified. | Verify production DATABASE_URL, callback, PKCE/state, HttpOnly session, refresh, expiry, revocation, reconnect, disconnect and mobile restore. Current authority is `SIMPLE_AUTH_V1.md`; older simplification plan is historical. |
| FTR-007 — Asset Engine / ContentBuild | ContentBuild repository, generation workflow, project bridge, typed variants/events and package handoffs exist. The inspected `ContentBuildRepository.ts` persists builds/events in browser localStorage with in-memory fallback. | Rich local implementation exists; it does not yet prove server-backed cross-device durable identity. | Prioritize server/account-scoped persistence, idempotent events, concurrency/recovery and end-to-end identity before describing ContentBuild as durable across devices. |
| FTR-008 — Channel profile / onboarding | A 25-question channel context profile, required-field scoring and Brain prompt integration are documented. The canonical `aiBrainContext` adapter reads/writes `vt_ai_brain_context_v1` in localStorage; the domain doc says automated build/test verification remains pending for the implementation branch. | Partial: profile and prompt integration exist; persistence durability and merged/runtime verification are open. | Verify current-branch callers, channel-scoped save/load, migration, prompt use, onboarding resume and account/device continuity. |
| FTR-009 — Vault | Current `docs/domains/VAULT.md` and `tasks/viewtube-vault/plan.md` govern a simplification-first library/import workflow. `vaultAdapter.ts` stores asset records in localStorage. Vault phase audits explicitly identify browser-local storage, local operation receipts, absent server authorization and unverified durable worker/media storage. | Existing real workbench and asset operations exist; storage/security/worker durability and the current simplification branch merge/runtime state remain open. | Follow the 2026-12-09 controlling Vault plan; remove redundant subtoolbox affordances only after preserving useful behavior; verify server authorization, durable media storage, operation receipts, import and mobile workflows. Do not resume historical Lane A–G order blindly. |

| FTR-010 — VT-SYNC | `localSyncEngine.ts`, `localDbRepository.ts`, IndexedDB schema and multiple focused sync/merge tests exist. | Core sync engine and IndexedDB-backed local dataset repository are present. | Verify all 34 frozen visible datasets, authenticated API sync, interrupted sync recovery, IndexedDB failure/partial states and current production route wiring. |
| FTR-011 — Report registry | The v1 report registry explicitly describes itself as a frozen, descriptive Phase-0 contract; the existing sync engine remains the executor until later migration phases. | Contract/catalog exists; registry-driven execution is not complete. | Treat this as a planning/contract layer, not proof that every dataset query is generated from the registry. Reconcile migration status and report-family coverage. |
| FTR-012 — CSV / ZIP / Sheets | Manual CSV import adapters and Google Sheets file-import source exist. Separately, `CsvDocumentAnalyticsApi.ts` is a typed scaffold that calls a `scaffold://` endpoint and throws rather than returning fake data. | Partial: file import is real; the CSV/document analytics API capability is intentionally unimplemented. | Keep real import flows distinct from the stub capability. Implement only after a canonical backend endpoint/schema exists; verify ZIP and Sheets export/import cases and provenance. |
| FTR-013 — Metrics and comparability | analytics-canon contracts, current evidence projections and metric comparability rules exist; legacy DataStore/MetricRegistry remain in the migration lineage. | Canonical contracts and comparability logic exist; consumer migration and parity with all legacy consumers require verification. | Verify every production consumer uses canonical selectors/contracts; reconcile units, scopes, format, aggregation, window, coverage and unavailable states. |
| FTR-014 — Tables, visuals and controllers | VT-SYNC shell, unified analytics visual module, controller rail and mobile test matrix exist; task records cover table overflow, mobile rendering and 5,000+ row virtualization. | Shared visual/controller architecture exists; complete responsive/performance certification remains open. | Test real data, controller persistence, 5,000+ row behavior, mobile widths, loading/disappearing modules and keyboard/touch interaction. |
| FTR-015 — Post-publication pipeline | Pipeline is called from canonical sync repository and focused tests cover exact publication/checkpoint/evaluation lineage. | Integrated code path and tests exist; runtime proof remains open. | Confirm scheduled/normal sync invokes it in deployment, handles partial analytics and retries idempotently, and records exact non-causal evidence. |
| FTR-016 — Intelligence Hub | Hub UI, evidence preflight, deterministic insights, report storage and focused component/service tests exist. The inspected Hub initializes report state from localStorage. | Functional surface and deterministic intelligence foundations exist; report-history durability and complete evidence/runtime gates remain open. | Verify source evidence freshness, local-vs-server report persistence, failure states, mobile layout and handoff into Projects/Brain. |
| FTR-017 — Evidence records / quality | EvidenceRecord and BrainEvidenceQuality implementations exist and are referenced by evidence unification docs. | Core data model and quality evaluator exist. | Prove the same records feed prompt rendering, quality grading and runtime snapshots; test scope mismatch, stale, missing, partial and conflicting evidence. |
| FTR-018 — Evidence Explorer | Evidence preflight panel exists; dedicated explorer and conflict-explorer coverage specs describe the creator-facing evidence review surface. | Partial: evidence summary component exists; complete explorer/conflict workflow is documented but not certified as a finished production surface. | Verify route/entry point, selected-turn evidence details, conflict resolution, refresh limits, accessible responsive states and source links. |
| FTR-019 — Anomaly intelligence | Deterministic analytics insights include anomaly findings; AnalyticsIntelligenceWorkflow records evidence references, snapshots, formula/version and epistemic layers; anomaly workflow and panels exist. | Deterministic anomaly/interpretation foundation exists. | Verify current anomaly source adapters, thresholds, channel isolation, privacy gates, false-positive handling and creator-approved action handoffs. |

### Cross-feature blockers surfaced by this pass

1. **Durable user data:** ContentBuild, Vault assets/operation receipts and Brain channel context have browser-local persistence in the inspected adapters. This conflicts with cross-device/shared durability expectations and should be treated as a foundational backend gap, not patched independently by each feature.
2. **OAuth production configuration:** server-side account storage supports PostgreSQL, but falls back to development-file mode without `DATABASE_URL`. Confirm deployment configuration before claiming production account durability.
3. **Google Sheets scope:** current enabled adapter is file import. Do not describe it as a live Google Sheets API sync unless a separate OAuth/API connector is found and verified.
4. **YouTube API coverage:** a substantial typed API foundation exists, but the current stabilization tracker remains partially complete. Open tracker items must be reconciled to the Task Index before deletion or scope changes.
5. **Vault scope discipline:** the latest Vault authority and controlling plan explicitly prioritize a simplified creator asset library and one import flow. Feature catalog breadth must not reintroduce redundant panels or unnecessary subtoolbox systems.

## 7. Next reconciliation sequence

1. **Wave 0 — canonical baseline:** inspect each feature owner document and current production callers; record maturity by architecture/backend/frontend/integration/tests/runtime/responsive/documentation/release axes. Do not change task lifecycle.
2. **Wave 1 — platform and identity:** OAuth, typed YouTube API capabilities, creator onboarding/context, Brain runtime/evidence.
3. **Wave 2 — analytics data plane:** VT-SYNC, dataset/report registry, CSV/Sheets, canonical metrics, tables/visual controllers, post-publication checkpoints, Intelligence Hub.
4. **Wave 3 — content lifecycle:** Project Builder/Board/Calendar, ContentBuild identity, Asset Engine generation/variants, Script Architect and Video Director bridges.
5. **Wave 4 — Vault:** library/workbench, import, search/collections, batch/export, inspection/derivatives, lineage/rights.
6. **Wave 5 — YouTube operations and publishing:** Video Manager, playlists, comments, Publisher, transactions, metadata candidates/history, approved Publishing Packages.
7. **Wave 6 — editor and end-to-end parity:** VT_E1/Remotion, project/Vault/Asset Engine handoffs, desktop/mobile parity, rendering/export.
8. **Wave 7 — release certification:** authenticated user journeys, data correctness, mobile QA, recovery, permissions, deployment and beta acceptance.

No implementation task should be added merely because a feature appears in this catalog. First reconcile the existing task IDs and identify a specific, evidence-backed gap; then submit a Task Authority proposal if a new task identity is truly needed.
