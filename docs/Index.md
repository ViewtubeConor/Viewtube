# ViewTube Documentation Index

**Purpose:** one clear entry point for current project knowledge.

## Start here

1. Architecture — system structure and boundaries.
2. Organization — repository structure, document ownership, consolidation and migration rules.
3. Tools — complete creator-tool catalog and navigation.
4. Conversation OS — how ViewTube work is routed, executed and verified.
5. Toolbox — Toolbox/SubToolbox/widget capability surface.
6. UI — UI Reference Library, style, tokens, primitives and size system.

## Product systems

| System | Canonical document |
|---|---|
| Account | Account.md |
| AI / Brain | AI.md |
| Analytics | Analytics.md |
| Context | Context.md |
| Editor | Editor.md |
| Projects | Projects.md |
| Resource Library | Resource-Library.md |
| Studio Hub | Studio-Hub.md |
| Vault | Vault.md |
| YouTube | YouTube.md |

## Engineering / operations

| Subject | Canonical document |
|---|---|
| Deployment | Deployment.md |
| Security | Security.md |
| Testing | Testing.md |
| Quick Wins | Quick-Wins.md |
| Widgets | Widgets.md |
| Settings | Settings.md |

## Recovery

Recovery state lives at the repository root:

- Recovery.md
- Recovery.yaml

Recovery-specific operating material lives in recovery/Index.md.

Task Index recovery/provenance: [task-index/PROVENANCE.md](recovery/task-index/PROVENANCE.md).  
- [Reconstructed Task Index HTML — 1,577 IDs / 36 modules](recovery/task-index/ViewTube-Task-Index.html) — read-only recovery baseline; not live Task Authority state.

## Navigation rule

Canonical current knowledge belongs directly under docs/.

Recovery and historical evidence belong under docs/recovery/.

Runtime implementation belongs under src/.

Do not create a new document for an existing subject. Update or consolidate its canonical owner first.

## Conversation continuity and work reconciliation

- [Conversation Handoffs](governance/CONVERSATION_HANDOFFS.md) — living unfinished-work log, complete user-instruction register, branch/PR reconciliation, feature integration gaps and cross-agent continuity.

## Sovereign system program

- [Master Operating Document](governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md) — front door, **logging journal**, major→micro + Task Index **grids**.
- [Sovereign AI Agent Prompt](governance/SOVEREIGN_AI_AGENT_PROMPT.md) — **copy-ready agent prompt**: session start/end, journal fields, module grid, status rules, email default.
- [Task Index Operating Guide](governance/TASK_INDEX_OPERATING_GUIDE.md) — Task Index process, 8 statuses, AI-efficient manager skill, `vt-2940+`.
- [Task Index ↔ Task Authority Bind](governance/TASK_INDEX_TASK_AUTHORITY_BIND.md) — UI status ↔ lifecycle mapping.
- [Update Implementation Plan](governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md) — Phases A–F.
- [Initial Implementation Plan](governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md) — requirements baseline.

## Registered domain authorities

The canonical domain directory is `registry.json` (entries with class `DOMAIN_AUTHORITY`). Current domain authorities relevant to the Sovereign System mission:

- [Studio Controls](domains/STUDIO_CONTROLS.md) — primitives, tokens, control CSS, catalog, and visual certification.
- [Beta Branch Collection](domains/BETA_BRANCH_COLLECTION.md) — beta branch provenance, feature preservation, and selective integration.
- [Beta Launch Readiness 40-Initiative Reference](references/VIEWTUBE_BETA_LAUNCH_READINESS_MASTER_RESOURCE.md) — preserved branch reference; initial baseline only, not a release authority.

Domains are independent siblings under shared governance. No pairwise cross-domain system is created by default.

## Documentation operations

| Subject | Canonical document |
|---|---|
| Document System | Document-System.md |
| Document Health / Migration | Document-Health.md |
| Conversation synchronization | recovery/Sync.md |
| Repository document history | recovery/History.md |

## UI implementation guide

- [Studio Controls Authoring Guide](ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md)
- [Studio Controls Global Defaults & Exception Index](ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md)
- [Legacy Studio Controls Authoring Guide donor](Studio-Controls-Authoring-Guide.md) — preserved prior art; not the active authoring guide.

## Current implementation / conversation records

- [Publisher metadata persistence plan](plans/VIEWTUBE_PUBLISHER_METADATA_PROJECT_PACKAGE_PERSISTENCE_PLAN_2026-10-08.md)
- [Publisher/Manager channel-connected controls plan](plans/VIEWTUBE_PUBLISHER_MANAGER_CHANNEL_CONNECTED_CONTROLS_PLAN_2026-10-09.md)
- [Publisher metadata and Render conversation record](recovery/Conversation-Publisher-Metadata-Render-2026-10-09.md)
- [Publisher Render API Startup Blocker](recovery/Publisher-Render-API-Startup-Blocker-2026-10-16.md)
