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

## Navigation rule

Canonical current knowledge belongs directly under docs/.

Recovery and historical evidence belong under docs/recovery/.

Runtime implementation belongs under src/.

Do not create a new document for an existing subject. Update or consolidate its canonical owner first.

## Conversation continuity and work reconciliation

- [Conversation Handoffs](governance/CONVERSATION_HANDOFFS.md) — living unfinished-work log, complete user-instruction register, branch/PR reconciliation, feature integration gaps and cross-agent continuity. Update an existing log by opening its link and saying **“Update the unfinished work log.”**

## Sovereign system program

- [ViewTube Sovereign Master System — Master Operating Document](governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md) — **operational front door**: work register, major→micro task view, agent instructions (including ask-for-email), program work log.
- [Task Index Operating Guide](governance/TASK_INDEX_OPERATING_GUIDE.md) — Task Index process, 8 statuses, AI-efficient manager skill, sovereign module `vt-2940+`, logging email rule.
- [Sovereign Master System — Update Implementation Plan](governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md) — Phases A–F.
- [ViewTube Sovereign System — Initial Implementation Plan](governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md) — requirements baseline (`DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN`).

## Documentation operations

| Subject | Canonical document |
|---|---|
| Document System | Document-System.md |
| Document Health / Migration | Document-Health.md |
| Conversation synchronization | recovery/Sync.md |
| Repository document history | recovery/History.md |

**Rule:** substantive knowledge belongs in its canonical subject document; operation history belongs in docs/recovery/History.md.

## UI implementation guide

- [Studio Controls Authoring Guide](Studio-Controls-Authoring-Guide.md)
- [Studio Controls Global Defaults & Exception Index](ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md)

## Current implementation / conversation records

- [Publisher metadata persistence plan](plans/VIEWTUBE_PUBLISHER_METADATA_PROJECT_PACKAGE_PERSISTENCE_PLAN_2026-10-08.md)
- [Publisher/Manager channel-connected controls plan](plans/VIEWTUBE_PUBLISHER_MANAGER_CHANNEL_CONNECTED_CONTROLS_PLAN_2026-10-09.md)
- [Publisher metadata and Render conversation record](recovery/Conversation-Publisher-Metadata-Render-2026-10-09.md)
- [Publisher Render API Startup Blocker](recovery/Publisher-Render-API-Startup-Blocker-2026-10-16.md)
