# ViewTube Master System Rebuild Resource Index

**Last Edited:** 2026-12-08  

**Purpose:** Single navigation index for master resources used to reconstruct and continue ViewTube.

**Operational front door:** [Master Operating Document](VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md)  
**AI agent prompt:** [SOVEREIGN_AI_AGENT_PROMPT.md](SOVEREIGN_AI_AGENT_PROMPT.md)  
**Update plan:** [VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md](VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md)  
**Requirements plan:** [VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md](VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md)

## Sovereign operating set (current)

| Resource | Path | Role | Status |
|---|---|---|---|
| Master operating document | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` | Front door, journal, grids | ACTIVE foundation |
| AI agent prompt | `docs/governance/SOVEREIGN_AI_AGENT_PROMPT.md` | Copy-ready agent instructions | ACTIVE |
| Update implementation plan | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md` | Phases A–F + design-wish checklist | ACTIVE |
| Requirements / architecture plan | `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md` | 10 systems, 47 decisions | PROPOSED |
| Task Index operating guide | `docs/governance/TASK_INDEX_OPERATING_GUIDE.md` | Index process + skill summary | ACTIVE |
| Task Index ↔ Authority bind | `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md` | Display-state mapping + read-only mutation boundary until writer certified | ACTIVE interim |
| Task Authority | `docs/governance/TASK_AUTHORITY.md` | Sole governed mutation policy | ACTIVE |
| Task Index provenance | `docs/recovery/task-index/PROVENANCE.md` | Donor hashes, row-level reconciliation, recovery workspace lineage | ACTIVE |
| Task Index recovery HTML | `docs/recovery/task-index/ViewTube-Task-Index.html` | Reconstructed 1,577-ID / 36-module baseline; not live status | NEEDS_REVIEW |
| Docs index | `docs/Index.md` | Navigation | ACTIVE |

## Registered domain authorities

The scalable domain directory is `docs/registry.json` (filter entries where `class` is `DOMAIN_AUTHORITY`). The Master document links only the domains relevant to the current mission; it does not duplicate the full registry.

| Domain | Canonical authority | Boundary |
|---|---|---|
| Studio Controls | `docs/domains/STUDIO_CONTROLS.md` | Control primitives, tokens, control CSS, catalog, and visual certification |
| Beta Branch Collection | `docs/domains/BETA_BRANCH_COLLECTION.md` | Beta-related branch provenance, feature preservation, and selective integration |

These are independent sibling domains under the Master System. They inherit shared governance directly. Do not create a pairwise integration framework unless a concrete dependency requires one.

## Other master systems

| System | Canonical resource | Status |
|---|---|---|
| Conversation OS | `docs/governance/CONVERSATION_OS.md` | ACTIVE | Existing canonical authority; continue to reuse it, with no competing OS. |
| Documentation Governance | `docs/governance/DOCUMENTATION.md` | ACTIVE |
| Crown | `docs/governance/CROWN.md` | ACTIVE (read-only task status) |
| Verification | `docs/governance/VERIFICATION.md` | ACTIVE |
| Vault / Asset Workbench | `docs/vault/…` | PLANNED if missing |
| Quick Wins 100 | recover before recreate | PLANNED |
| Account System | recover before recreate | PLANNED |

## Shared / donor

- `docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_PLAN.md` (historical donor)  
- `docs/governance/MASTER_SYSTEM_REBUILD_DEPENDENCY_MAP.md`  
- Task Index HTML recovery baseline: `docs/recovery/task-index/ViewTube-Task-Index.html` (1,577 unique IDs; 36 modules; read-only until Task Authority writer is certified)

## Program log

Hosted in Master journal until WS-07 binds storage. Identity fields remain UNKNOWN unless explicitly authorized by the user in the current conversation; never infer or duplicate account emails.

## Source classes (priority order)

1. current `main` · 2. verified implementation · 3. current project documents · 4. explicit user decisions · 5. recovery artifacts · 6. historical branches/PRs · 7. conversation plans · 8. external prior art  

Lower-ranked material must not silently override higher-ranked evidence.

## Status rule

This index does not claim implementation merely because a filename is listed.
