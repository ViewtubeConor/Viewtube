# ViewTube Master System Rebuild Resource Index

**Purpose:** Single navigation index for the master resources used to reconstruct and continue ViewTube.

**Operational front door:** [ViewTube Sovereign Master System — Master Operating Document](VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md) (`DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`)

**Requirements / architecture plan:** [ViewTube Sovereign System — Initial Implementation Plan](VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md) (`DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN`)

## Master systems

| System | Canonical resource | Status | Notes |
|---|---|---|---|
| Sovereign Master (ops) | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` | FOUNDATION | Front door, work register, program log |
| Sovereign plan (reqs) | `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md` | PROPOSED | Requirements, 10 systems, 47 decisions |
| Conversation OS | `docs/governance/CONVERSATION_OS.md` or existing canonical equivalent | TO RECONCILE | Do not create a competing OS |
| Documentation Governance | existing canonical governance resource under `docs/governance/` | TO RECONCILE | Consolidate overlaps |
| Vault / Asset Workbench | `docs/vault/VAULT_ASSET_WORKBENCH_MASTER.md` | PLANNED | Create only if no equivalent exists |
| Quick Wins 100 | existing tracker/plan or `docs/governance/QUICK_WINS_100_MASTER.md` | PLANNED | Recover before recreating |
| Account System | `docs/account/VIEWTUBE_ACCOUNT_SYSTEM_MASTER.md` | PLANNED | Lane 2 architecture work |

## Shared resources

- `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` (operational master)
- `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md` (plan)
- `docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_PLAN.md` (historical donor)
- `docs/governance/MASTER_SYSTEM_REBUILD_DEPENDENCY_MAP.md`

## Required supporting artifacts

- system inventory
- source map
- ownership map
- dependency map
- migration/consolidation matrix
- verification matrix
- handoff/receipt record
- program work log (hosted in master document §16 until WS-07 binds storage)

## Source classes

1. current `main`
2. verified implementation/tests/deployments
3. current project documents
4. explicit user-approved decisions
5. recovery artifacts
6. historical branches/PRs
7. conversation-derived plans
8. external prior art

Lower-ranked material must not silently override higher-ranked evidence.

## Status rule

This index tracks the rebuild program. It does not claim that a listed resource has been implemented merely because a target filename is proposed.
