# ViewTube Central Features Domain

**Production Date:** 2026-12-09  
**Last Edited:** 2026-12-09  
**Class:** DOMAIN_AUTHORITY  
**Status:** ACTIVE — 49-feature inventory established; implementation plan published; feature-by-feature reconciliation pending  
**Concern:** product-feature inventory, boundaries, completeness, dependencies, and implementation readiness  
**Owner:** Features Domain  
**Registry ID:** DOC-DOMAIN-FEATURES  
**Related Authorities:** docs/architecture/PRODUCT_ARCHITECTURE.md; docs/governance/DOCUMENTATION.md; docs/governance/TASK_AUTHORITY.md; docs/governance/VERIFICATION.md; docs/domains/BRAIN.md; docs/domains/AI_PLATFORM_AND_MONETIZATION.md; docs/Analytics.md; docs/Projects.md; docs/YouTube.md; docs/Vault.md

## 1. Purpose

The Central Features Domain is ViewTube's product-facing inventory and coordination home for major application features and their necessary sub-features.

It exists to:

- discover and organize all major user-facing and platform capabilities;
- define each feature's purpose, scope, owner, sub-features, dependencies, and expected creator outcome;
- connect existing code, canonical documentation, plans, ideas, skills, tests, routes, and user workflows;
- distinguish implemented, partially implemented, planned, blocked, duplicated, and unverified capabilities;
- identify missing sub-features and incomplete handoffs;
- prioritize and sequence feature completion;
- provide a reliable basis for future feature implementation plans and readiness reviews.

This domain is an index, analysis, and product-completion authority. It is not a new runtime, database, application-wide governance framework, task tracker, analytics store, or replacement for existing product owners.

## 2. Ownership boundaries

The Features Domain owns the **catalog and product-level reconciliation** of features. It does not take implementation ownership away from existing systems.

| Concern | Canonical owner / authority | Features Domain responsibility |
| --- | --- | --- |
| Product architecture and capability boundaries | `docs/architecture/PRODUCT_ARCHITECTURE.md` | Map feature entries to the existing architecture |
| Task identity, status and completion authority | Task Authority + canonical Task Index | Link existing `VT-####` identities; never mint competing task status |
| Documentation lifecycle and registries | Documentation Governance | Register and maintain this domain under existing rules |
| Creator AI reasoning and evidence orchestration | Brain domain / BrainRuntime | Track Brain capabilities without creating a second evidence or memory owner |
| AI providers, model catalog, credits, metering and Stripe | AI Platform & Monetization domain | Track dependencies and product-facing integration points |
| Analytics acquisition, normalization and metric truth | VT-SYNC / analytics-canon | Track analytics features; never create parallel metric truth |
| Projects and durable content identity | Projects / ContentBuild | Track planning and lifecycle capabilities |
| Asset generation, variants and publishing preparation | Asset Engine | Track generation and asset-production capabilities |
| Durable media, files, metadata and asset organization | Vault | Track storage, import, search, lineage and reuse capabilities |
| Google identity, OAuth and account session | Account/auth canonical owner | Track account and authorization readiness |
| YouTube reads/writes and external publication | YouTube API and Publishing owners | Track API coverage, permission boundaries and verified external state |
| Editor and deterministic rendering | Editor / Remotion authorities | Track editing, render, export and parity capabilities |

A feature may depend on several owners. That does not create a permanent cross-domain integration framework. Record only concrete interfaces, dependencies and handoffs needed by that feature.

## 3. Feature inventory rules

1. **One feature, one canonical owner.** A feature can have multiple surfaces, but it must not acquire duplicate persistence or competing write owners.
2. **Extend before creating.** Search the current code, domain authorities, master resources, task lists, ideas registry and production callers before proposing a new subsystem.
3. **Feature is not the same as widget.** A feature may appear in a page, Studio Hub, Toolbox, SubToolbox, dashboard widget, editor, settings view, API or workflow.
4. **Feature is not the same as task.** This catalog groups capabilities. The Task Index and Task Authority continue to own actionable task identity and lifecycle.
5. **Preserve provenance.** Keep source paths, existing idea IDs, plans, branches/PRs, task IDs, tests and verification receipts attached to the feature record.
6. **Do not infer completion from documentation.** A plan, component, route, API endpoint or passing unit test alone does not prove an end-to-end user-ready feature.
7. **Missing is not zero; unknown is not incomplete.** Mark evidence unavailable or status unverified when the repository does not prove the state.
8. **Do not delete donor material on discovery alone.** Reconcile unique behavior, consumers, lineage and regression coverage before consolidation or retirement.

## 4. Feature status vocabulary

| Status | Meaning |
| --- | --- |
| DISCOVERED | Identified in source code, documentation, plans, ideas or user requirements; implementation state not yet established |
| EXISTING | A current implementation or canonical owner is identifiable; end-to-end readiness may still be unverified |
| PARTIAL | Some required behavior exists, but material sub-features or handoffs are missing |
| PLANNED | A current plan or approved idea exists; production implementation is not established |
| BLOCKED | A named dependency, permission, data, provider, architecture or verification issue prevents progress |
| UNVERIFIED | Evidence is insufficient to make a reliable completion claim |
| DEFERRED | Intentionally sequenced after a prerequisite or later product milestone |
| RETIRED | Explicitly superseded or removed with successor and consumer disposition recorded |

**Initial inventory status:** entries below are feature candidates and source-backed capability groupings. They are not a declaration that each capability is incomplete, complete, approved for implementation, or ready for beta. Per-feature implementation status must be reconciled against current callers, tests, routes, task identities and runtime evidence during the next phase.

## 5. Foundational feature systems supplied by the product brief

These nine systems are the initial anchors of the Features Domain.

| ID | Main feature | Scope and necessary sub-feature families | Existing source anchors |
| --- | --- | --- | --- |
| FTR-001 | Post-publication Analytics & Outcome Pipeline | Publication-to-video binding; analytics checkpoints; metric and window reconciliation; per-video performance; outcome attribution; experiments; postmortems; learning feedback | `docs/architecture/POST_PUBLICATION_ANALYTICS_*`; `docs/analytics/VIEWTUBE_ANALYTICS_VT_SYNC_MASTER_RESOURCE.md`; analytics-canon |
| FTR-002 | Brain Evidence & Provenance Systems | Evidence records; claim-level source mapping; prompt/evidence parity; freshness and missingness; provenance; trace/receipt lineage; conflict and evidence-gap review; evaluation and governed learning | `docs/brain/EVIDENCE_UNIFICATION_PLAN.md`; `docs/brain/ui-coverage/`; `docs/domains/BRAIN.md` |
| FTR-003 | YouTube Studio CSV + Google Sheets Analytics Reconciliation | File detection; report-family classification; schema/column mapping; video-ID joins; date/window normalization; deduplication; conflict handling; provenance; merged data-table views; re-import and refresh | `src/services/analytics/DataStore.ts`; `src/services/analytics/MetricRegistry.ts`; `docs/Analytics.md`; CSV analytics references |
| FTR-004 | Projects, Calendar & Content Planning | Project identity; idea intake; briefs; goals; tasks; board/calendar/agenda; scheduling; dependencies; ContentBuild linkage; project persistence; published-state synchronization | `docs/Projects.md`; `docs/architecture/VIEWTUBE_PROJECTS_CONTENTBUILD_WORKFLOW_MASTER_RESOURCE.md`; calendar plans |
| FTR-005 | YouTube API Integrations & Feature Coverage | Typed Data API routes; Analytics API; Reporting API; capability/scope checks; quota; pagination; read/write coverage; error mapping; retries; remote-state verification; unsupported-control handoffs | `docs/architecture/YOUTUBE_API_STABILIZATION_V1_TRACKER.md`; YouTube API skills and services |
| FTR-006 | Google Account OAuth, Session & Connection Completion | Authorization flow; server-owned credentials; refresh lifecycle; session restoration; account/channel binding; scope and capability grants; reconnect/revocation; mobile persistence; disconnect and recovery | `docs/architecture/YOUTUBE_AUTH_API_SIMPLIFICATION_PLAN.md`; `server/account-auth.mjs`; auth-canon |
| FTR-007 | Asset Engine & ContentBuild Systems | Durable content identity; asset slots; generation requests; variants; versions; final selection; lineage; publishing package; generation receipts; editor handoff; YouTube binding; outcome linkage | `docs/architecture/VIEWTUBE_ASSET_ENGINE_MASTER_RESOURCE.md`; `docs/architecture/VIEWTUBE_PROJECTS_CONTENTBUILD_WORKFLOW_MASTER_RESOURCE.md` |
| FTR-008 | Channel Profile & Creator Onboarding | First-run setup; account/channel discovery; channel identity; creator goals; content formats; niche and audience context; profile completeness; confirmed knowledge; onboarding recovery and refresh | `docs/brain/CHANNEL_CONTEXT_SYSTEM.md`; `src/services/brain/OnboardingBootstrap.ts`; Channel Profile adapters |
| FTR-009 | Vault Assets, Content & File Storage | Import Station; durable asset identity; library; collections; tags; metadata; search; previews; versions; derivatives; deduplication; storage durability; rights; lineage; cross-tool retrieval and export | `docs/architecture/VIEWTUBE_CREATOR_VAULT_IMPLEMENTATION_PLAN_2026-09-24.md`; `docs/Vault.md`; `tasks/viewtube-vault/` |

## 6. Forty additional main features

The following forty feature families were identified by reviewing the current product architecture, consolidated Ideas Library, implementation plans, code search results, API trackers, Vault and Editor resources, and existing workflow catalogs. They are additional to the nine foundational systems above.

### Creator command and YouTube operations

| ID | Additional main feature | Intended scope | Source lineage |
| --- | --- | --- | --- |
| FTR-010 | Creator Mission Control / Daily Command | One daily operating surface for active work, next actions, approvals, blockers, readiness, anomalies and evidence-backed priorities | IDEA-SPA-001 |
| FTR-011 | Unified YouTube Studio Control Center | One capability-aware control surface for channel, video, playlist, comments, live and supported Studio operations; clearly label read-only, writable and Studio-only actions | IDEA-YT-001 |
| FTR-012 | Publisher & Publish Flight Deck | Final package readiness, rights, metadata, audience settings, approvals, upload/schedule, retry/recovery and remote publication verification | IDEA-YT-002; IDEA-SPA-004 |
| FTR-013 | Channel Customization & Homepage Architect | Channel branding, supported homepage sections/shelves, featured groups, playlist placement, preview and handoff for controls not exposed by API | IDEA-YT-003 |
| FTR-014 | Comment & Community Operations Toolbox | Comment triage, reply drafting, moderation, community-post workflow, recurring feedback and creator approval | IDEA-YT-004; IDEA-WF-029 |
| FTR-015 | Playlist, Series & Content Architecture Manager | Playlist editing and ordering, series relationships, project/episode mapping, end-screen routing, playlist health and viewer-journey structure | IDEA-YT-005; IDEA-SPA-012 |
| FTR-016 | Live Control Room | Broadcast planning, stream binding, live health, eligible controls, chat moderation, event lifecycle and post-stream content handoff | IDEA-YT-006; IDEA-LIB-010 |
| FTR-017 | Subscriber, Subscription & Member Relationship Center | Separate channel subscriber analytics from account subscriptions and eligible membership data; cohort views and member-perk tracking without implying private subscriber identities are available | IDEA-YT-008 |
| FTR-018 | Monetization, Shopping & Commerce Operations Hub | Revenue and commerce readiness, fan-funding signals, memberships, shopping/merchant status and explicit handoffs for unsupported controls | IDEA-YT-009 |

### Planning, performance and channel intelligence

| ID | Additional main feature | Intended scope | Source lineage |
| --- | --- | --- | --- |
| FTR-019 | Research-to-Project Builder | Turn source-grounded research, notebooks, transcripts, URLs or Brain work into a Project, brief, tasks, script outline, asset slots and ContentBuild | IDEA-SPA-002; IDEA-GAI-007 |
| FTR-020 | Packaging & Metadata Experiment Laboratory | Compare title, thumbnail and metadata variants using evidence, explicit creator selection, experiment history and outcome attribution | IDEA-SPA-003; IDEA-WF-004; IDEA-WF-005 |
| FTR-021 | Video Lifecycle Timeline | One video-level timeline of idea, research, production, assets, edits, render, approval, publication, analytics, experiments and outcomes | IDEA-SPA-005 |
| FTR-022 | Project Dependency & Blocker Radar | Detect true completion blockers across missing assets, research, approvals, rights, render, account permissions and publishing readiness | IDEA-SPA-006; IDEA-WF-019 |
| FTR-023 | Content Experiment Manager | Hypotheses, controlled variables, baselines, variant identity, measurement windows, experiment status and measured conclusions | IDEA-SPA-007; IDEA-WF-034 |
| FTR-024 | Retention Lab & Scene/Chapter Diagnostics | Retention curves, dips/spikes, hook and scene diagnostics, transcript/chapter alignment and evidence-qualified editing opportunities | IDEA-SPA-008; IDEA-TWB-014 |
| FTR-025 | Discovery & Distribution Pathway Explorer | Traffic-source mix, playback origins, external/share pathways, viewer movement and discovery-source comparisons | IDEA-SPA-009; IDEA-TWB-018 |
| FTR-026 | Audience Intelligence & Cohort Workbench | New/returning viewers, subscriber conversion, audience segments, geography, device, format and lifecycle cohort comparisons | IDEA-SPA-010; IDEA-TWB-017 |
| FTR-027 | Monetization & Revenue Opportunity Intelligence | Revenue trends and eligible dimensions, RPM/CPM context, format/geography/watch behavior, memberships and evidence-qualified opportunities | IDEA-SPA-011 |
| FTR-028 | Comment-to-Content Opportunity Miner | Cluster repeated questions and requests, connect them to existing videos/projects, assess evidence strength and propose creator-approved follow-up Projects | IDEA-SPA-013 |
| FTR-029 | Channel Change Journal & Outcome Map | Record meaningful creator changes and overlay later analytics with explicit event ancestry; distinguish correlation from causal proof | IDEA-SPA-014 |
| FTR-030 | Channel Scenario Planner | Model alternative cadence, format mix, live strategy, series and production-slate assumptions using historical evidence and transparent ranges | IDEA-SPA-015 |
| FTR-031 | Search & Keyword Intelligence | Search opportunity research, keyword overlap, query-to-content mapping, topic gaps and channel-fit prioritization | IDEA-TWB-015; IDEA-WF-009 |
| FTR-032 | Video Performance Autopsy & Optimization Workbench | Diagnose an individual video's packaging, CTR, retention, traffic, audience and distribution; convert supported findings into bounded actions | IDEA-TWB-005; IDEA-TWB-009 |

### Production, editing and media capabilities

| ID | Additional main feature | Intended scope | Source lineage |
| --- | --- | --- | --- |
| FTR-033 | Thumbnail Studio & Visual Packaging | Thumbnail creation, asset selection, variant comparison, mobile legibility, YouTube upload handoff and measured refresh experiments | IDEA-TWB-011; YouTube API stabilization tracker |
| FTR-034 | Metadata & SEO Workbench | Title, description, tags, chapters, hashtags and related metadata drafting, validation, comparison and package persistence | IDEA-TWB-013; Publisher metadata plans |
| FTR-035 | Video Editor & Remotion Production System | Timeline editing, track/clip contracts, deterministic preview/render parity, templates, transitions, effects, project bridge, export and render-job recovery | `docs/editor/VIEWTUBE_YOUTUBE_EDITOR_SYSTEM_MASTER_RESOURCE.md` |
| FTR-036 | Shorts Extraction & Multi-Format Repurposing | Extract self-contained segments, portrait/square reframing, keyframe tracking, caption-safe composition and source-to-derivative lineage | IDEA-WF-012; pending-features inventory; Editor resources |
| FTR-037 | Script & Story Architecture | Script drafting, narrative structure, hooks, story beats, research integration, revisions and production-ready script handoff | IDEA-WF-016; Studio Hub tool prompts |
| FTR-038 | Storyboard & Shot Planning | Shot lists, scene/shot relationships, visual references, generated-sequence planning and asset-slot handoff | IDEA-WF-014; IDEA-GAI-001 |
| FTR-039 | Media Analyzer & Video Genome | Inspect source media and transcripts; derive reusable structure, scenes, patterns and analysis outputs through a canonical adapter rather than duplicate analysis engines | Studio Hub integration reconciliation; Editor resources |
| FTR-040 | Captions, Transcription & Localization Studio | Caption acquisition/editing, transcript alignment, SRT/VTT, translation/dubbing workflow and localized asset/version lineage | YouTube API stabilization tracker; IDEA-WF-027; Vault media tools |
| FTR-041 | Audio, Voice & Sound Production | Audio cleanup, voice-over workflow, music/sound asset management, synchronization, mix review and render handoff | Editor master resource; creator media research |
| FTR-042 | Copyright, Rights & Reuse Compliance | Rights metadata, source/license provenance, claim/strike awareness, asset usage review, AI-generated media labeling and pre-publication checks | IDEA-WF-039; IDEA-LIB-014; Vault Rights Inspector |

### Knowledge, operations and platform reliability

| ID | Additional main feature | Intended scope | Source lineage |
| --- | --- | --- | --- |
| FTR-043 | Asset Discovery, Deduplication & Reuse Intelligence | Find similar assets, identify duplicates, inspect versions/derivatives/usage and recommend safe Vault reuse without creating a second asset store | Vault implementation plan; IDEA-WF-017; IDEA-WF-018 |
| FTR-044 | Creator Reference & Education Library | Searchable, versioned creator guides for YouTube discovery, analytics, packaging, retention, monetization, publishing, rights and practical next actions | IDEA-LIB-001 through IDEA-LIB-015 |
| FTR-045 | Creator Workflow Recipes & Automation | Reusable creator workflows that connect research, planning, production, publishing, analytics and learning with approval gates and traceable handoffs | IDEA-WF-001 through IDEA-WF-040; IDEA-GAI-005 |
| FTR-046 | Notifications & Attention Rules | Prioritized notifications for publish failures, sync anomalies, render completion, comments, blockers, approvals and opportunities with user-configurable attention rules | IDEA-SET-008 |
| FTR-047 | Privacy & Data Governance Center | Explain stored data, connected-service scope, AI-use permissions, retention, export, deletion and consent controls | IDEA-SET-009 |
| FTR-048 | System Health & Diagnostics Center | User-facing account, API, sync, queue, provider, storage and configuration diagnostics with truthful status and safe recovery actions | IDEA-SET-010; auth/diagnostics reliability idea |
| FTR-049 | Channel Strategy & Growth Sprint | Turn current channel evidence and creator goals into a bounded multi-video slate, strategic priorities, dependencies and review checkpoints | IDEA-WF-036; IDEA-SPA-015 |

## 7. Important feature relationships

The inventory is intentionally organized around creator outcomes rather than individual widgets. The most important lifecycle relationship is:

```text
Channel Profile / Onboarding
          ↓
Research & Opportunity
          ↓
Project → ContentBuild
          ↓
Script / Story / Storyboard
          ↓
Asset Engine ↔ Vault
          ↓
Editor / Remotion
          ↓
Packaging & Metadata
          ↓
Publisher → YouTube video identity
          ↓
Post-publication Analytics
          ↓
Experiments → Outcomes → Brain Evidence
          ↓
Learning → Channel Strategy → Next Project
```

Supporting platform capabilities—Google OAuth, YouTube APIs, analytics ingestion, CSV/Sheets reconciliation, notifications, privacy, diagnostics and workflow automation—must support this lifecycle without becoming competing sources of truth.

## 8. Initial source audit

The initial audit inspected the current repository's default branch and relevant source families, including:

- `docs/domains/` and existing domain authorities;
- `docs/Index.md`, product architecture and system convergence resources;
- the consolidated `ideas/registry.json` (228 stable idea records; 190 active master ideas in its generated projection);
- `ideas/MASTER_IDEAS.md` and `ideas/CONSOLIDATION_REPORT.md`;
- Analytics, Brain evidence, Projects/ContentBuild, Asset Engine, Vault, YouTube API and Editor master resources;
- API/auth trackers, current source search results, existing tests and task inventories;
- beta feature-preservation and current implementation readiness references.

This was a targeted source-family audit, not a full file-by-file certification of all 4,368 repository paths. Feature implementation state remains to be verified against production callers, current branch diffs, task records and runtime evidence.

### Findings that should shape the next phase

1. The Ideas Library already contains a large, provenance-preserving inventory. Reuse its stable idea IDs; do not re-import its 190 master ideas as new feature records.
2. Several proposed surfaces have already been consolidated in the Ideas Library. In particular, Publisher/Publish Flight Deck, comment/community operations, publishing calendar/state sync, retention diagnostics, audience intelligence, discovery/distribution, revenue opportunity intelligence and Brain Hub should not be recreated as duplicate products.
3. The Project/ContentBuild/Asset Engine/Vault relationship has canonical architecture resources. The Features Domain should track the gaps and handoffs against those authorities, not redefine the contracts.
4. YouTube API coverage is a collection of typed capability families, not one generic integration checkbox. Upload, captions, playlists, comments, moderation, Analytics, Reporting, quota, OAuth and remote verification need distinct readiness evidence.
5. Brain evidence work has explicit epistemic, provenance, scope and freshness requirements. UI presence or model-generated citations are not proof of source-backed evidence.
6. Analytics CSV/Sheets merging must preserve canonical metric compatibility, report family, video identity, time window, deduplication and provenance. Imported rows must not silently overwrite API truth.
7. Vault documentation distinguishes durable identity and lineage from local browser persistence. The next phase must verify actual storage durability and not mistake a UI library for complete file storage.
8. Existing docs and code frequently describe planned or partial systems. The catalog deliberately avoids converting every documented idea into an implementation task.

## 9. Next phase: feature-by-feature reconciliation

The implementation plan is now published at `docs/domains/FEATURES_IMPLEMENTATION_PLAN.md`. It defines dependency-aware implementation waves, canonical ownership boundaries, readiness gates, acceptance criteria and end-to-end verification. It does not claim that individual features have been fully audited or that their implementation is complete.

Each of the 49 entries must now be reconciled using the same feature record:

- creator problem and intended outcome;
- canonical feature owner and any existing owner overlap;
- user-facing surfaces and entry points;
- current production callers, routes, services and data sources;
- required sub-features and explicit non-goals;
- existing stable idea IDs, plan families and `VT-####` task identities;
- data/API/permission dependencies and handoff contracts;
- persistence and identity requirements;
- tests, browser verification, screenshots and runtime evidence;
- current state: existing, partial, planned, blocked, deferred or unverified;
- remaining gaps, priority, sequencing and measurable acceptance criteria.

The reconciliation should populate the feature matrix and promote only verified gaps through the existing Task Authority and canonical Task Index, preserving existing task identities and evidence-gated completion.

## 10. Completion criteria for this domain

- [ ] All 49 main features have a confirmed canonical owner or an explicitly unresolved ownership question.
- [ ] Existing sub-features are mapped without duplicating their owning system.
- [ ] Existing plans, idea IDs, code paths, skills and task IDs are linked with provenance.
- [ ] Feature states are verified; no documentation-only completion claims.
- [ ] Duplicate proposals are merged by reference to existing survivors, not copied into a parallel registry.
- [ ] Missing sub-features and concrete dependencies are identified.
- [x] A prioritized implementation plan is published at `docs/domains/FEATURES_IMPLEMENTATION_PLAN.md`.
- [ ] The implementation plan's Wave 0 reconciliation is completed for all 49 features.
- [ ] Task Index and Task Authority records are updated only through their existing authorized process.

## Master System relationship

The Features Domain is a bounded sibling domain under the ViewTube Sovereign Master System. It inherits shared documentation, task, verification and agent-coordination governance. It does not create a second product architecture, feature task ledger, evidence store, or permanent cross-domain integration framework.
