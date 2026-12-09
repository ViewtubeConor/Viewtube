# ViewTube Central Features Domain — Implementation Plan

**Production Date:** 2026-12-09  
**Last Edited:** 2026-12-09  
**Class:** DOMAIN_IMPLEMENTATION_PLAN  
**Status:** SUPERSEDED — the 40 additional feature entries were replaced by a repository-evidenced inventory on 2026-12-09; do not execute this plan until IDs, scope, dependencies and waves are re-reconciled  
**Parent Authority:** `docs/domains/FEATURES.md`  
**Owner:** Features Domain  
**Scope:** Reconcile, prioritize, complete and verify the 49 feature families in the Central Features Domain.

> **Supersession notice — 2026-12-09:** This plan was authored against the earlier speculative FTR-010–FTR-049 list. The parent catalog now replaces those 40 entries with repository-evidenced feature systems. This document is retained as planning history only. Its feature mapping, implementation waves, dependency assumptions and completion criteria are not an approved execution sequence until rebuilt against the current `docs/domains/FEATURES.md`. Do not create tasks or implement from this version.

## 1. Purpose and execution contract

This plan converts the 49-feature catalog (FTR-001–FTR-049) into a controlled implementation program. It is intended to finish the existing ViewTube application as a coherent creator product, not to create 49 independent applications or 49 parallel data systems.

The plan has four outcomes:

1. Establish a trustworthy feature-by-feature view of what already works, what is partial, and what is missing.
2. Complete foundational identity, data, lifecycle, storage and platform capabilities before dependent product surfaces.
3. Consolidate existing implementations and plans into their canonical owners instead of rebuilding them.
4. Verify creator workflows end to end, including mobile behavior, real persisted data, external-service permissions and failure recovery.

**Important:** The inventory document is a discovery artifact. A listed feature is not automatically approved for immediate coding, incomplete, or user-ready. The first execution step is evidence-based reconciliation against the current default branch.

## 2. Governing rules

- `docs/domains/FEATURES.md` owns the catalog and feature-level scope map.
- Existing domain owners remain authoritative for their systems. Features Domain coordinates; it does not replace them.
- Task Authority and the canonical Task Index own task identity and completion status. Reuse existing `VT-####` tasks; do not mint a competing task ledger.
- Existing stable idea IDs, plans, branches, PRs, code paths and tests must be preserved as lineage.
- Extend a canonical implementation before creating a new service, store, route, widget, workbench or integration.
- A feature can have multiple surfaces but only one canonical write/persistence owner for each data concern.
- Treat YouTube API access as capability-specific. Never present unsupported Studio actions as working in-app controls.
- Keep metric units, report family, dimension compatibility, date window, scope, freshness and provenance with analytics data.
- Keep Brain evidence, claims, source lineage and confidence distinct from generated suggestions or unverified model output.
- Do not mark a feature complete because a page, component, endpoint, plan or test exists. Require a verified user workflow.
- All destructive, external-write, publishing, account, privacy and data-retention operations require explicit authorization and safe recovery.
- Keep cross-domain integration narrow and feature-specific. Do not introduce a universal integration layer unless a concrete dependency proves it is necessary.

## 3. Feature record and readiness protocol

Every feature FTR-001–FTR-049 receives a reconciliation record with:

| Field | Required evidence |
|---|---|
| Creator outcome | User problem, expected result and primary workflow |
| Canonical owner | Existing domain/service responsible for behavior and persistence |
| Existing implementation | Routes, components, services, schemas, jobs, adapters and production callers |
| Source lineage | Relevant docs, plans, stable idea IDs, tasks, branches and PRs |
| Sub-feature coverage | Required capabilities mapped to existing, partial, missing or not-applicable |
| Data contract | Canonical IDs, ownership, schema, persistence, provenance and retention |
| Dependencies | Auth, provider scopes, APIs, storage, other feature owners and sequencing |
| Verification | Unit/integration tests, browser workflow, mobile evidence, failure-path tests and runtime receipt |
| State | DISCOVERED, EXISTING, PARTIAL, PLANNED, BLOCKED, UNVERIFIED, DEFERRED or RETIRED |
| Priority | P0 release blocker, P1 core creator workflow, P2 product depth, P3 expansion |
| Acceptance | Observable behavior and explicit pass/fail criteria |

### Readiness gates

**R0 — Discovery complete:** owner, source lineage and sub-feature list are known.

**R1 — Contract ready:** canonical identity, API/data contract, permissions, persistence and dependencies are explicit.

**R2 — Implementation complete:** required production behavior is implemented in the owning system; no duplicate owner has been introduced.

**R3 — Verified:** automated tests and real user-flow verification pass, including relevant mobile and error/recovery paths.

**R4 — Operational:** diagnostics, user-facing status, documentation, support/recovery behavior and ownership handoff are complete.

A feature cannot be reported as complete until its applicable R0–R4 gates are met. Not-applicable gates must include a short reason.

## 4. Prioritized implementation waves

The sequence below is dependency-aware. It does not assume every feature needs net-new code. Existing complete capabilities should be certified and removed from the build queue; partial capabilities should be finished in place.

### Wave 0 — Repository reconciliation and feature baselines

**Priority:** P0  
**Purpose:** Establish accurate implementation status before making changes.

Scope:
- Reconcile all 49 feature records against the default branch.
- Inspect existing domain authorities, product architecture, source code, production routes/callers, schemas, tests, task records and ideas.
- Identify existing feature surfaces that are disconnected from their canonical service.
- Identify duplicate stores, duplicate routes, competing write paths, dead pages, stale documentation and orphaned tasks.
- Link existing `VT-####` tasks and preserve existing idea IDs.
- Build a dependency map and classify each sub-feature as existing, partial, missing, blocked, deferred or not applicable.
- Establish a baseline of current build/test failures before feature work begins.

Deliverables:
- A feature reconciliation matrix covering FTR-001–FTR-049.
- A canonical owner and dependency map.
- A prioritized gap register linked to existing task identities.
- A list of existing capabilities that only need verification or documentation.
- A list of duplicate or obsolete proposals with explicit survivor/disposition.

Exit gate: no implementation wave begins without a named owner, source lineage, dependency and acceptance criteria for the target feature.

### Wave 1 — Account, channel identity and platform foundations

**Priority:** P0  
**Feature families:** FTR-005, FTR-006, FTR-008, FTR-047, FTR-048.

Complete:
- Google OAuth authorization, server-owned credential lifecycle, refresh, session restoration, reconnect, revocation, disconnect and mobile persistence.
- Account-to-channel discovery and durable channel binding.
- Channel Profile onboarding, creator goals, audience/content context, confirmation and refresh.
- YouTube API capability matrix: supported reads, writes, scopes, quota, pagination, retries, error classification and remote verification.
- Privacy and data governance for connected accounts, AI usage, retention, export, deletion and consent.
- System health and diagnostics for account, API, provider, sync, queue, storage and configuration status.

Required sub-feature gates:
- No browser-managed Google refresh token or hidden parallel OAuth state.
- Account session survives reload and navigation; expired credentials refresh server-side.
- Revoked credentials become a precise reconnect-required state, not a generic app logout.
- Channel and account identity are distinct and explicitly bound.
- Every YouTube action declares read/write capability and required scope.
- Unsupported API actions are shown as Studio handoffs, not simulated success.
- Privacy actions are auditable and safe; deletion/export behavior is documented and verified.

Exit gate: a creator can connect, restore, inspect, reconnect and disconnect an account reliably, and all YouTube consumers use the canonical account/capability contract.

### Wave 2 — Canonical content lifecycle, Projects and Vault

**Priority:** P0  
**Feature families:** FTR-004, FTR-007, FTR-009, FTR-019, FTR-021, FTR-022, FTR-043.

Complete:
- Project identity, idea intake, briefs, goals, tasks, board, calendar and durable persistence.
- One canonical ContentBuild relationship per Project and clear ownership of content lifecycle state.
- Asset Engine generation requests, slots, variants, versions, final selection, generation receipts and publishing-package handoff.
- Vault import, durable file identity, collections, tags, metadata, search, preview, version/derivative lineage, rights and retrieval.
- Research-to-Project creation and source attachment.
- Video lifecycle timeline and dependency/blocker projection.
- Asset discovery, duplicate detection, reuse and lineage-aware Send To behavior.

Required sub-feature gates:
- Project → ContentBuild → canonical Video Package identity is stable and persisted.
- No duplicate Project, ContentBuild, asset or file identity is created by a retry.
- Asset Engine owns production semantics; Vault owns durable file/asset storage and organization.
- Generated and imported assets retain source, model/tool, prompt, version, rights and project lineage where applicable.
- Calendar and board views are projections of the same persisted project/schedule state.
- Blockers point to real missing dependencies and can route to the owning workflow.
- File import/export, batch operations and mobile layouts are tested with realistic assets.

Exit gate: a creator can start with an idea or research, create a Project, build and organize assets, and recover the work after reload without losing canonical identity or lineage.

### Wave 3 — Analytics ingestion, reconciliation and Brain evidence

**Priority:** P0  
**Feature families:** FTR-001, FTR-002, FTR-003, FTR-023, FTR-024, FTR-025, FTR-026, FTR-027, FTR-029, FTR-030, FTR-032.

Complete:
- Post-publication binding of ContentBuild/Publishing Package to the actual YouTube video identity.
- Analytics API and Reporting API ingestion with compatible metric/dimension families.
- YouTube Studio CSV import and Google Sheets ingestion/merge into canonical data tables.
- Schema and column mapping, video-ID joins, date/window normalization, deduplication, conflict handling, provenance and refresh.
- Canonical metric registry and comparability guards across units, scopes, windows and report families.
- Brain evidence records, source-to-claim lineage, freshness, missingness, conflict handling, trace receipts and governed learning.
- Per-video performance diagnostics, retention and chapter analysis, traffic/discovery, audience cohorts and revenue intelligence.
- Experiment definitions, controlled variables, variant identity, baseline, measurement window and conclusions.
- Channel change journal and outcome map.
- Scenario planning with explicit assumptions and ranges, not unsupported guaranteed forecasts.

Required sub-feature gates:
- Imported rows never silently overwrite canonical API truth.
- Every merged row retains source, import/report identity, metric definition, scope and time window.
- Duplicate imports are idempotent; conflicting values remain inspectable.
- Missing data, zero, not applicable, unavailable scope and delayed reporting remain distinct states.
- Post-publication analytics attach to the exact published video and package lineage.
- Brain claims link to actual evidence and preserve uncertainty; generated recommendations are not evidence.
- Outcome attribution distinguishes observed correlation from demonstrated causation.
- Cross-format or cross-window comparisons are blocked or clearly qualified when incompatible.

Exit gate: a creator can publish, ingest API and CSV/Sheets analytics, inspect trustworthy merged data, understand performance and feed evidence-qualified learning back into future work.

### Wave 4 — Publishing and YouTube creator operations

**Priority:** P0/P1  
**Feature families:** FTR-011, FTR-012, FTR-013, FTR-014, FTR-015, FTR-016, FTR-017, FTR-018, FTR-046.

Complete:
- Unified capability-aware YouTube operations surface.
- Publisher preflight, metadata/package approval, resumable upload, schedule, retry, recovery and remote verification.
- Publishing calendar and YouTube state synchronization.
- Video metadata, thumbnail, captions, playlist and supported channel updates.
- Comments, replies, moderation and community workflows.
- Playlist and series architecture, order, channel section relationships and end-screen routing handoffs.
- Live event planning, eligible controls, stream health, moderation and post-event archive handoff.
- Subscriber analytics, account subscriptions and eligible channel membership data kept conceptually distinct.
- Monetization and commerce readiness with explicit support/permission boundaries.
- Notifications for sync anomalies, publish failures, approvals, comments, render completion and meaningful opportunities.

Required sub-feature gates:
- A failed later publishing stage does not duplicate an already-created YouTube upload.
- The app records the remote YouTube video ID and verifies resulting state.
- All external writes require explicit user authorization and report their actual outcome.
- Calendar displays local planned state and remote YouTube state separately when they differ.
- API-unavailable controls provide an actionable Studio handoff.
- Comment and live operations honor scopes, permissions, moderation rules and recoverable errors.
- Notifications are deduplicated, prioritized and configurable.

Exit gate: a creator can prepare, approve, publish, schedule, verify and manage supported YouTube operations without false success states or losing package lineage.

### Wave 5 — Production, creative tools and packaging

**Priority:** P1  
**Feature families:** FTR-020, FTR-031, FTR-033, FTR-034, FTR-035, FTR-036, FTR-037, FTR-038, FTR-039, FTR-040, FTR-041, FTR-042.

Complete:
- Title/thumbnail/metadata packaging experiments and selection history.
- Search and keyword intelligence connected to channel-fit research and Projects.
- Thumbnail creation, variants, comparison and publishing handoff.
- Metadata/SEO drafting, validation and persistence in the canonical package.
- Editor/Remotion timeline, deterministic preview/render parity, templates, effects, transitions, export and render recovery.
- Shorts extraction and multi-format derivatives with keyframe framing and source lineage.
- Script/story architecture and storyboard/shot planning.
- Media analysis and video genome outputs through canonical adapters.
- Captions, transcription, localization and version lineage.
- Audio, voice-over, sound and mix workflows.
- Copyright, rights, licensing and AI-media provenance checks.

Required sub-feature gates:
- Preview and final render use the same deterministic timeline/asset contracts.
- Editor outputs are versioned and attached to the canonical ContentBuild.
- Derived Shorts/localized assets retain source video and segment/translation lineage.
- Packaging experiments preserve exact selected variants and later outcome joins.
- Metadata edits update the canonical package before publication; no competing draft store.
- Media analysis results are reproducible or carry explicit model/version provenance.
- Rights uncertainty blocks or warns at the appropriate pre-publication gate.

Exit gate: a creator can research, script, storyboard, generate or import assets, edit, render, package and prepare derivatives without breaking identity or lineage.

### Wave 6 — Creator intelligence, education and workflow automation

**Priority:** P1/P2  
**Feature families:** FTR-010, FTR-028, FTR-044, FTR-045, FTR-049.

Complete:
- Daily Creator Command / Mission Control as a compact projection of active Projects, blockers, approvals and evidence-backed next actions.
- Comment-to-content opportunity mining with traceable source clusters and creator approval.
- Creator Reference Library with versioned, searchable guides and links to practical workflows.
- Reusable workflow recipes across research, planning, production, publishing, analytics and learning.
- Channel Strategy & Growth Sprint to turn goals and measured channel evidence into a bounded production slate.

Required sub-feature gates:
- Mission Control summarizes canonical system state; it does not become a second task or project database.
- Recommendations cite the underlying evidence and disclose missingness/uncertainty.
- Workflow automation uses explicit approval gates for external writes and destructive actions.
- Every workflow is resumable, idempotent where possible, and records its handoffs.
- Reference material is versioned and separated from live account data.
- Strategy plans state assumptions and checkpoints rather than promising outcomes.

Exit gate: the app turns creator evidence into practical, approved workflows and strategic next actions without bypassing canonical feature owners.

### Wave 7 — Product integration, usability and release certification

**Priority:** P0 release gate; runs continuously after earlier waves.

Complete:
- Consolidate duplicate widgets, pages, toolboxes and subtoolboxes into canonical workbenches.
- Ensure dashboard surfaces are compact launch/status projections rather than duplicate feature implementations.
- Verify mobile-first layout, navigation, loading, empty/error states, persistence and recoverability.
- Ensure accessible keyboard, focus, labels and readable status behavior.
- Audit loading states, long-running jobs, cancellation, retries, queue recovery and stale data indicators.
- Confirm feature documentation, help, diagnostics, user-facing permission explanations and support paths.
- Verify telemetry/observability without leaking credentials or sensitive account data.
- Run regression suites across account, projects, Vault, Asset Engine, editor, publisher, analytics and Brain.

Release acceptance:
- A new creator can onboard and connect a channel.
- The creator can plan a Project and create/attach a ContentBuild.
- The creator can research, create/import assets, store them in Vault, edit and prepare a package.
- The creator can publish or schedule through supported API capabilities and verify remote state.
- The creator can import/reconcile analytics and inspect trustworthy post-publication outcomes.
- Brain evidence can explain recommendations with traceable source provenance.
- The creator can resume work on mobile and desktop without losing identity, state or lineage.
- Failures are visible, actionable and recoverable; unsupported capabilities are never represented as successful.

## 5. Feature-to-wave assignment

The table is the top-level execution routing map. Detailed sub-feature status and task IDs are populated during Wave 0.

| Feature IDs | Feature family | Primary wave | Dependency note |
|---|---|---:|---|
| FTR-001 | Post-publication Analytics & Outcome Pipeline | 3 | Requires publish-to-video binding and canonical analytics |
| FTR-002 | Brain Evidence & Provenance Systems | 3 | Requires evidence contracts and canonical sources |
| FTR-003 | Studio CSV + Sheets Analytics Reconciliation | 3 | Requires metric registry, report identity and data tables |
| FTR-004 | Projects, Calendar & Content Planning | 2 | Base creator lifecycle identity |
| FTR-005 | YouTube API Integrations & Coverage | 1 | Platform prerequisite |
| FTR-006 | Google Account OAuth & Session | 1 | Platform prerequisite |
| FTR-007 | Asset Engine & ContentBuild | 2 | Base production identity |
| FTR-008 | Channel Profile & Onboarding | 1 | Depends on account/channel identity |
| FTR-009 | Vault Assets & File Storage | 2 | Asset persistence and lineage |
| FTR-010 | Creator Mission Control | 6 | Depends on canonical state from all owners |
| FTR-011 | YouTube Studio Control Center | 4 | Depends on capability-aware API layer |
| FTR-012 | Publisher & Publish Flight Deck | 4 | Depends on package, auth and API |
| FTR-013 | Channel Customization & Homepage | 4 | Depends on supported API capability mapping |
| FTR-014 | Comment & Community Operations | 4 | Depends on auth and comment/community scopes |
| FTR-015 | Playlist, Series & Content Architecture | 4 | Depends on Projects and playlist API |
| FTR-016 | Live Control Room | 4 | Depends on account scopes and live API capability |
| FTR-017 | Subscriber & Member Relationships | 4 | Depends on eligible analytics/API availability |
| FTR-018 | Monetization & Commerce | 4 | Depends on eligible account and revenue data |
| FTR-019 | Research-to-Project Builder | 2 | Depends on Projects, Brain and ContentBuild |
| FTR-020 | Packaging & Metadata Experiment Lab | 5 | Depends on package identity and analytics |
| FTR-021 | Video Lifecycle Timeline | 2 | Depends on lifecycle event lineage |
| FTR-022 | Project Dependency & Blocker Radar | 2 | Depends on project/task/asset state |
| FTR-023 | Content Experiment Manager | 3 | Depends on analytics and variant identity |
| FTR-024 | Retention Lab & Scene Diagnostics | 3 | Depends on retention data and media structure |
| FTR-025 | Discovery & Distribution Explorer | 3 | Depends on compatible traffic/playback reports |
| FTR-026 | Audience Intelligence & Cohorts | 3 | Depends on canonical audience metrics |
| FTR-027 | Monetization & Revenue Intelligence | 3 | Depends on revenue scopes/report families |
| FTR-028 | Comment-to-Content Miner | 6 | Depends on comment data, Brain evidence and Projects |
| FTR-029 | Channel Change Journal & Outcome Map | 3 | Depends on event history and analytics |
| FTR-030 | Channel Scenario Planner | 3 | Depends on comparable historical data |
| FTR-031 | Search & Keyword Intelligence | 5 | Depends on research and channel context |
| FTR-032 | Video Performance Autopsy | 3 | Depends on analytics and package/change history |
| FTR-033 | Thumbnail Studio | 5 | Depends on Vault, Asset Engine and Publisher |
| FTR-034 | Metadata & SEO Workbench | 5 | Depends on canonical package and YouTube metadata contracts |
| FTR-035 | Video Editor & Remotion | 5 | Depends on ContentBuild and versioned assets |
| FTR-036 | Shorts & Multi-Format Repurposing | 5 | Depends on editor timeline and source lineage |
| FTR-037 | Script & Story Architecture | 5 | Depends on Projects and research |
| FTR-038 | Storyboard & Shot Planning | 5 | Depends on Projects, Asset Engine and Vault |
| FTR-039 | Media Analyzer & Video Genome | 5 | Depends on media adapters and provenance |
| FTR-040 | Captions, Transcription & Localization | 5 | Depends on media, YouTube API and version lineage |
| FTR-041 | Audio, Voice & Sound | 5 | Depends on editor and Vault |
| FTR-042 | Copyright, Rights & Reuse | 5 | Depends on Vault metadata and publishing preflight |
| FTR-043 | Asset Discovery & Reuse | 2 | Depends on Vault identity and lineage |
| FTR-044 | Creator Reference Library | 6 | Can reuse existing resource library |
| FTR-045 | Workflow Recipes & Automation | 6 | Depends on canonical feature actions and approvals |
| FTR-046 | Notifications & Attention Rules | 4 | Depends on canonical event sources |
| FTR-047 | Privacy & Data Governance | 1 | Cross-cutting platform foundation |
| FTR-048 | System Health & Diagnostics | 1 | Cross-cutting platform foundation |
| FTR-049 | Channel Strategy & Growth Sprint | 6 | Depends on channel context and evidence-backed analytics |

## 6. Cross-feature contracts that must be verified

These are concrete lifecycle contracts, not a new permanent cross-domain integration system.

### Account and YouTube
- One canonical server-owned account/session identity.
- Explicit account-to-channel binding.
- Capability and scope checks at the service boundary.
- Typed read/write operations, quota awareness and remote-state verification.
- Clear Studio handoff when an operation is not supported by the available API.

### Project and content identity
- Project owns project identity and planning.
- ContentBuild owns the durable production identity and lifecycle.
- One canonical Video Package per ContentBuild unless an explicitly documented product contract changes this.
- Asset Engine owns production asset semantics and generation lineage.
- Vault owns durable media/file identity and organization.
- Publishing Package records the approved publication intent and exact selected assets/metadata.
- YouTube binding records the external video identity and verified remote state.

### Analytics and Brain evidence
- Canonical analytics stores own normalized metric truth.
- CSV and Sheets imports are source records reconciled into canonical tables, not alternate metric authorities.
- Each metric observation retains unit, scope, window, dimensions, report family and provenance.
- Brain evidence references canonical observations and source records; it does not duplicate them.
- Learning records link to the exact published content, package variant and measured outcome.

### Events and notifications
- Notifications consume canonical events; they do not become a parallel source of truth.
- Significant creator changes record actor, time, target identity and before/after values when available.
- Event history enables outcome inspection but must not imply causal attribution without evidence.

## 7. Verification strategy

For each implementation slice:

1. Add or update unit tests for pure logic, schema validation and state transitions.
2. Add integration tests for persistence, API adapters, permissions and idempotency.
3. Add contract tests for canonical owner boundaries and consumer compatibility.
4. Run existing targeted tests before broad suites; preserve baseline failures separately from regressions.
5. Verify browser workflows with real persisted records and actual connected-service responses where credentials and permissions allow.
6. Verify iPhone/mobile layout, reload persistence, navigation, long-running operations and recovery.
7. Capture screenshots or equivalent reproducible evidence for meaningful UI changes.
8. Record test commands, results, commit/PR, environment and remaining limitations in the owning task or verification receipt.

Minimum critical-path scenarios:
- OAuth connect → reload → navigate → token refresh → reconnect-required on revocation.
- Create Project → ContentBuild → asset slot → generated/imported asset → Vault → selected package.
- Upload → thumbnail/captions/metadata stages → remote video ID → retry without duplicate upload.
- Analytics API ingestion + CSV import + Sheets merge → dedupe → conflict review → canonical table.
- Post-publication checkpoint → video-level outcome → Brain evidence trace → approved recommendation.
- Comment signal → opportunity cluster → Project proposal → creator approval.
- Render failure → inspect diagnostics → retry/resume → verified output lineage.
- Privacy export/deletion and account disconnect with clear user confirmation and final state.

## 8. Execution controls and reporting

- Work in small, owner-aligned implementation slices.
- Preserve the repository's default-branch and review protections; do not bypass required checks.
- Do not bundle unrelated feature domains into a mega-PR.
- Each PR states FTR IDs, task IDs, canonical owner, scope, tests, screenshots and known limitations.
- Update the feature reconciliation record only when evidence changes.
- Update the canonical task record through the existing Task Authority process.
- Close a feature only after R3 verification; R4 operational readiness is required for release-critical capabilities.
- Maintain a blocker list with named dependency, impact, owner and next action.
- Report feature progress as verified sub-feature counts and gates, not subjective percentages.

## 9. Initial execution order

The first execution cycle should be:

1. Finish Wave 0 reconciliation for FTR-001–FTR-009 first, because they establish the core data and lifecycle dependencies.
2. Reconcile FTR-010–FTR-049 in their wave order, reusing existing source lineage and tasks.
3. Certify already-working capabilities and remove them from the implementation queue.
4. Convert only verified gaps into existing Task Authority records.
5. Start Wave 1 account/channel/API blockers and Wave 2 lifecycle/persistence blockers in parallel only where their contracts do not conflict.
6. Complete Wave 3 analytics and evidence foundations before building advanced analytics-facing workbenches.
7. Complete Wave 4 publication and creator operations before calling the creator lifecycle end-to-end ready.
8. Finish Wave 5 production depth and Wave 6 intelligence/automation in dependency order.
9. Run Wave 7 release certification across the entire critical path.

**Do not start by building all 49 UI surfaces.** Start by verifying and completing the canonical contracts and production workflows that make those surfaces useful.

## 10. Current plan status and limitations

- The parent domain inventory defines 49 feature families and their source lineage.
- The repository audit informing the inventory was targeted across domain authorities, product architecture, consolidated Ideas Library, major system plans, task inventories and code families; it was not a line-by-line certification of every repository file.
- This plan defines implementation order, ownership boundaries, acceptance gates and verification strategy.
- Individual feature statuses, exact task IDs, production callers and current test results remain to be populated during Wave 0. They must not be inferred from the existence of a plan or code artifact.
- No application runtime code is changed by this plan.

## 11. Completion criteria

- [ ] Reconciliation matrix completed for all 49 feature families.
- [ ] Canonical owner and source lineage confirmed for every feature.
- [ ] Duplicate/overlapping implementations have a documented survivor and migration disposition.
- [ ] Existing task identities reused and all new gaps routed through Task Authority.
- [ ] P0 account, channel, API, project, ContentBuild, Asset Engine, Vault and analytics foundations verified.
- [ ] Publishing-to-analytics-to-Brain evidence lifecycle verified end to end.
- [ ] Core creator workflows verified on desktop and mobile.
- [ ] Critical failure, retry, permission and recovery paths verified.
- [ ] Release-critical features meet R0–R4 gates.
- [ ] Domain inventory and plan reflect actual verified state.

## Related authorities

- `docs/domains/FEATURES.md`
- `docs/architecture/PRODUCT_ARCHITECTURE.md`
- `docs/governance/TASK_AUTHORITY.md`
- `docs/governance/VERIFICATION.md`
- `docs/domains/BRAIN.md`
- `docs/domains/AI_PLATFORM_AND_MONETIZATION.md`
- `docs/Analytics.md`
- `docs/Projects.md`
- `docs/YouTube.md`
- `docs/Vault.md`
