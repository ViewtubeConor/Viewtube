# Task Index Operating Guide

**Production Date:** 2026-12-08  
**Last Edited:** 2026-12-08  
**Class:** SPECIFICATION  
**Status:** ACTIVE / READ-RECONCILE-PROPOSE UNTIL WRITER CERTIFIED  
**Concern:** Task Index operation, donor recovery, UI projection and Task Authority binding  
**Owner:** Task Authority + Documentation Governance  
**Registry ID:** DOC-GOV-TASK-INDEX-OPERATING-GUIDE  
**Last Audited Main SHA:** NOT AUDITED — this update is branch-only  
**Related Authorities:** `docs/governance/TASK_AUTHORITY.md`; `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`; `docs/governance/CONVERSATION_OS.md`; `docs/governance/VERIFICATION.md`; `docs/recovery/task-index/PROVENANCE.md`

## 1. Role in the Sovereign Master System

The ViewTube Task Index is the human-facing roadmap/UI projection and compact AI continuity cache. It is not a competing task-state authority and is not, by itself, permission for agents to commit canonical lifecycle changes.

| Concern | Authority |
|---|---|
| Task display, roadmap modules, badges, Quick Wins and self-contained HTML presentation | Task Index HTML (projection/UI) |
| Canonical task identity, lifecycle mutation, acceptance and evidence gates | `docs/governance/TASK_AUTHORITY.md` |
| UI display-state mapping and migration/write boundary | `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md` |
| Day-to-day front door and program journal | Sovereign Master operating document |
| Mission coordination and read-only oversight | Crown |

Until Task Index VNext structured storage and a Task Authority-backed writer are certified, the recovered HTML files are donor/import sources. Agents must READ / RECONCILE / PROPOSE; they must not directly cycle status, allocate canonical IDs, or edit canonical task state through a legacy HTML copy.

## 2. Recovered corpus and unresolved source variants

| Donor | Schema | Parsed ROADMAP rows | Unique IDs | Modules |
|---|---:|---:|---:|---:|
| `ViewTube-Task-Index-Canonical-AI-Efficient-Debug-VT14-2026-08-28(1)(1).html` | 14 | 1,297 | 1,297 | 35 |
| `ViewTube-Task-Index(5).html` | 15 | 1,542 | 1,542 | 35 |
| `sovereign-module-tasks.json` | n/a | 35 | 35 | sovereign-master-system |

VT14 is a strict subset of the recovered VT15 donor: 1,297 shared IDs, 245 VT15-only IDs, zero duplicates in either parsed ROADMAP. VT15 maximum ID is `vt-2939`; the sovereign block runs `vt-2940`–`vt-2974`. The exact union of these two sources is **1,577 unique IDs**. The recovered VT14 donor has three byte-identical copies; the 1,217-row Analytics and 1,297-row Recovery-UI lookalikes are not the canonical donor pair. Exact hashes and the row-level comparison are recorded in `docs/recovery/task-index/PROVENANCE.md`.

A separate historical source claim references `ViewTube-Task-Index5.html` (without parentheses), schema 15, with 1,598 tasks across 35 modules. That exact file has not been recovered. Do not conflate it with the recovered `ViewTube-Task-Index(5).html` donor or collapse the 1,598 claim into the 1,577 arithmetic union.

The reconstructed 1,577-task recovery workspace now exists at `docs/recovery/task-index/ViewTube-Task-Index.html` (36 modules; 1,577 unique IDs). It is a read-only recovery baseline assembled from the verified 1,542-row VT15 donor plus the 35-row sovereign module. It is not a recovered latest browser save, not proof of current task status, and not the canonical mutation path.

The recovered VT15 donor's embedded reference identifies the HTML itself as canonical and names `themotionvisual/ViewTubeBUILD` / `main`; this differs from the repository authorized for current writes. Its embedded snapshot is `{"v":15,"savedAt":null}`; the file uses browser localStorage for working state and an explicit save-file flow to export a self-contained HTML. This Library copy is not proof of the current live browser state.

## 3. Numbering and identity

- Permanent IDs use `vt-<number>`; never renumber or reuse a referenced ID.
- The recovered VT15 donor maximum is `vt-2939`.
- The sovereign module JSON contains `vt-2940` through `vt-2974`.
- These ranges do not overlap.
- Do not allocate or mutate canonical IDs until Task Authority resolves the active storage/writer path and validates the proposal.
- Planning labels and historical aliases may be retained as metadata; they do not replace `vt-*` identity.

## 4. Eight Task Index display states

The Task Index retains eight human-facing display labels. They are projections mapped to Task Authority lifecycle/health/priority values by `TASK_INDEX_TASK_AUTHORITY_BIND.md`.

Not Started · Started · Nearly Finished · Finished · Urgent · Needs Clarification · Deferred · Needs Debugging.

A donor's `initialStatus` field is historical/default data, not verified current task state. A displayed Finished value is not canonical DONE without Task Authority acceptance and evidence gates.

## 5. AI-efficient manager reference

The recovered HTML embeds `AI_BACKEND_REFERENCE`, an agent skill and a state snapshot. Read these only as donor/source context until the current canonical file and live state are resolved. The recovered copy has an empty taskRefs/debugLog and `savedAt:null`; its embedded skill contains legacy statements that the HTML itself is the sole task/status authority. Those statements are superseded by `TASK_AUTHORITY.md`.

Cheapest evidence first, once the canonical source is recovered:
1. current Task Authority record and exact task ID;
2. current Task Index projection and source reference;
3. exact code/test/runtime evidence;
4. relevant task notes, debug logs and session changes;
5. targeted path search;
6. broader repo/history/conversation search only when necessary.

Never store secrets or sensitive personal data in the hidden reference.

## 6. Sovereign module

Module `sovereign-master-system` contains 35 exported records, `vt-2940`–`vt-2974`. The JSON export is preserved at `docs/recovery/task-index/sovereign-module-tasks.json`. Its `initialStatus` values are donor defaults and must not be treated as current verified status.

## 7. Session and mutation procedure

1. Read the Sovereign Master latest journal entry and current Task Authority / bind.
2. Resolve the active canonical Task Index artifact and writer; if unresolved, remain read-only.
3. Search existing task IDs and capability/plan families before proposing a new task.
4. Submit task identity/lifecycle changes through Task Authority with rationale, acceptance criteria and evidence references.
5. Keep Crown and the Master major→micro mirror read-only on canonical task status.
6. Update conversation handoffs and receipts as provenance; do not use them as task ledgers.
7. Save a self-contained HTML projection only through the certified writer/export flow after canonical state has been reconciled.

## 8. Validation after a future authorized projection update

- unique task IDs and no duplicate aliases;
- valid module IDs and complete row relationships;
- all eight display states render/filter/cycle as expected;
- Task Authority lifecycle and health mapping is lossless;
- no donor default status is silently imported as current truth;
- DEBUG LOG and notes remain linked to task IDs;
- save/export contains the reconciled canonical state and can be reopened;
- search/filter/sort/collapse and responsive layouts pass runtime checks;
- no secrets or sensitive personal data in the embedded backend reference.

