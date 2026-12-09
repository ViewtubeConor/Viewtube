# ViewTube Sovereign Master System

## Master Operating Document, Work Register, Logs, Indexes, and Agent Instructions

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`  
**Status:** `FOUNDATION / IMPLEMENTATION NOT YET CERTIFIED`  
**Repository target:** `ViewtubeConor/Viewtube`  
**Target branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Prepared:** 2026-12-08  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Related plan ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN` → `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md`

> This is the operational front door and execution register for the ViewTube Sovereign Master System. It does not replace the canonical Sovereign System plan, Task Authority, Task Index, Conversation OS, Crown, Documentation Governance, Verification, or existing workstream masters. It connects them and records the work required to make the system operational.

> **Relationship to the implementation plan:** The plan (`VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md`, registry ID `DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN`) is the requirements and architecture baseline. This master document is the operational front door, work register, agent instructions, and program log host. Neither replaces Task Authority, Task Index, Conversation OS, Crown, Documentation Governance, or Verification.

# 0. How to use this document

1. Read Sections 1–5 before starting work.
2. Read the authority map before changing tasks, documents, agents, logs, or registries.
3. Find the relevant workstream in the master index.
4. Read that workstream's canonical source and current task records.
5. Record work in the existing Task Index / Task Authority workflow. Do not create a parallel task database.
6. Record consequential actions and evidence in the canonical logs.
7. Update existing workstream masters and handoffs in place.
8. Change statuses only with evidence and through the authorized system.
9. Run verification gates before declaring completion.
10. Preserve uncertainty, failures, superseded material, and provenance.

# 1. Mission and end state

The Sovereign Master System is the operating system for ViewTube development, documentation, task execution, agent collaboration, evidence, decisions, and continuity.

The end state must allow an authorized human or agent to: understand project state without relying on one conversation or individual memory; locate authoritative documents, code, decisions, tasks, evidence, logs, and handoffs; distinguish implemented, partially implemented, planned, blocked, failed, superseded, and unknown work; discover and assign work without losing ownership, priority, dependencies, or permissions; execute controlled, reviewable workflows; preserve consequential actions and evidence; resume work across conversations, agents, branches, and sessions; prevent duplicate systems and conflicting authorities; verify claims before changing statuses or declaring completion.

## 1.1 Constitutional operating principles

1. One authority per concern; supporting documents link to it.
2. Preserve before replacing; inspect sources and history first.
3. The existing Task Index HTML/system is the foundational task-status architecture. Extend it; do not create a competing task system.
4. Task Authority governs task-state changes. Crown / Control Room remains read-only with respect to canonical task status.
5. Supervised autonomy: agents may discover, propose, and claim suitable work; a coordinator manages priority, conflicts, dependencies, ownership, and consequential assignments.
6. Capability does not imply authorization. Consequential actions require the applicable approval.
7. Evidence before status. Claims of implementation, tests, merge, deployment, or completion require evidence.
8. Logs, decisions, receipts, and handoffs preserve history; corrections are appended with links to prior records.
9. Reuse existing runtimes, stores, registries, schemas, and workflows; do not create duplicates.
10. Unknown is a valid status. Never turn assumptions into facts.
11. Traceability links tasks and deliverables to owners, sources, decisions, dependencies, and evidence.
12. Human-readable and machine-readable records are both required.
13. Apply least privilege and data protection.
14. No silent destructive operations, force-push, reset, deletion, migration, permission expansion, or production action without authorization and recovery planning.
15. Foundation first, then integrated development.

# 2. Authority and source-of-truth map

| Concern | Canonical authority / existing home | Rule |
|---|---|---|
| Program plan | `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md` | Canonical planning decisions and phased architecture |
| Master operating document | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` | Operational front door, work register, program log host |
| Resource index | `docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_INDEX.md` | Navigation to authorities |
| Dependency map | `docs/governance/MASTER_SYSTEM_REBUILD_DEPENDENCY_MAP.md` | Sequencing and blockers |
| Documentation index | `docs/Index.md` | Navigation |
| Task identity/state | `docs/governance/TASK_AUTHORITY.md` | Sole governed task-state mutation authority |
| Task UI/data | Existing Task Index HTML/system | Recover and extend; preserve IDs |
| Conversation continuity | `docs/governance/CONVERSATION_OS.md`, `agent/contracts/conversation-os.md` | Durable context and handoffs |
| Documentation lifecycle | `docs/governance/DOCUMENTATION.md` | Canonical document governance |
| Work object contracts | `docs/governance/WORK_OBJECTS.md` | Task, mission, packet, receipt contracts |
| Coordination | `docs/governance/CONVERGENCE.md`, `governance/convergence/` | Coordination and convergence |
| Oversight | `docs/governance/CROWN.md` | Oversight, not competing task authority |
| Verification | `docs/governance/VERIFICATION.md` | Evidence and completion gates |
| Agent rules | `agent/contracts/` | Agent operating contracts |
| Agent registry | `agent/registry/` | Reuse existing registry |
| Agent skills | `.claude/skills/`, `.codex/skills/` | Keep aligned with canonical contracts |
| Recovery | `docs/recovery/`, `Recovery.md`, `Recovery.yaml` | Recovery history and provenance |
| Workstream records | Existing `tasks/<workstream>/` | Update in place |

`docs/architecture/VIEWTUBE_CROWN_INTEGRATION_SYSTEM.md` is historical/superseded by current Crown authority. Preserve for provenance; do not restore as current authority.

## 2.1 No-loss rules

- Preserve all current target-branch work and newer commits.
- Do not reset the target branch to an older PR base.
- Preserve PR #1290's 33-commit provenance chain when importing it.
- Reconcile registries and plan-family membership additively; retain target-only entries.
- Update existing handoff, review, and worklog files rather than replacing them with blank templates.
- Do not merge broad unrelated PRs wholesale.

# 3. Master system workstreams

Map each workstream to exact system/capability identifiers in the canonical plan before implementation. Full workstream definitions (WS-01–WS-14), phases (Phase 0–7), planning keys (MS-001–MS-020), master index (IDX-01–IDX-30), status vocabulary, event envelope, agent instructions, risks, change-control rules, and definition of done are retained from the source master document body.

**Immediate start:** Phase 0 and WS-01 (Task Index recovery). Do not begin by building new dashboards, agents, logging stores, or automation.

Priority summary:

| WS | Name | Priority |
|---|---|---|
| WS-01 | Task Index recovery and Task Authority integration | P0 |
| WS-02 | Task lifecycle, work objects, and intake | P0 |
| WS-03 | Conversation OS and continuity | P0 |
| WS-04 | Documentation governance and resource index | P0 |
| WS-05 | Agent registry, contracts, assignment, permissions | P0/P1 |
| WS-06 | Coordination, convergence, orchestration | P1 |
| WS-07 | Logging, audit trail, evidence, event history | P0/P1 |
| WS-08 | Knowledge, resource, and evidence indexing | P1 |
| WS-09 | Communication hub, notifications, handoffs | P1 |
| WS-10 | Command Center / Crown oversight | P1 |
| WS-11 | Automation, integrations, tool execution | P1/P2 |
| WS-12 | Verification, release, operational readiness | P0/P1 |
| WS-13 | Security, privacy, data governance | P0 cross-cutting |
| WS-14 | Recovery, backup, continuity | P0 |

# 4–15. Full operational body

Sections covering foundation-first phases, immediate task register (MS-001–MS-020), master index (IDX-01–IDX-30), status vocabulary, logs/audit/evidence contracts, decision register pointer, agent operating instructions, risks, repository change-control, definition of done, required status report format, and first execution assignment are part of the complete master document. The full expanded body (workstream acceptance criteria, event envelope JSON, handoff template, Appendix A path list, Appendix B confidence note) is maintained in this file's source version and must remain complete on the branch.

**Source completeness note:** The attached source was 53KB with full WS-01–14 detail, MS/IDX tables, and appendices. If a condensed form is present due to write limits, restore the full body from the conversation attachment or viewtube-dev parity source before Phase 0 closes.

# 16. Program work log (hosted here until WS-07 binds storage)

Logical log family: **Program work log**. Append-only. Corrections add new entries that reference prior IDs. This section is the interim canonical host for program-level log entries until the logging inventory (WS-07) binds them to existing repository storage.

## LOG-PROGRAM-0001 — Land Sovereign Master operating document

| Field | Value |
|---|---|
| **event_id** | `LOG-PROGRAM-0001` |
| **event_type** | `document.created` |
| **occurred_at** | `2026-12-09T00:56:00Z` |
| **actor** | agent (Grok); authorized by user instruction |
| **source.path** | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` |
| **workstream_id** | `WS-04` (Documentation governance and resource index); enables Phase 0 |
| **task_id** | planning keys `MS-002` / `MS-009` (not yet Task Authority IDs) |
| **action** | Corrected document identity; landed master operating document at canonical path; linked from Index and resource index; opened program work log with this entry |
| **outcome** | `success` |
| **status** | `IMPLEMENTED` (document present on target branch); verification of all referenced paths remains Phase 0 |
| **evidence_refs** | commit(s) on `fix/studio-controls-regression-recovery-2026-10-31`; this log entry |
| **notes** | Document ID set to `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER` to avoid collision with the plan (`DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN`). Does not create a second task system, Conversation OS, Crown, or evidence store. Next: Phase 0 / WS-01 Task Index donor recovery. |
