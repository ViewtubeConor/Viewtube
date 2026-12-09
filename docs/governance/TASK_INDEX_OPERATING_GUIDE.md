# Task Index Operating Guide

**Production Date:** 2026-12-08  
**Last Edited:** 2026-12-09  
**Class:** SPECIFICATION  
**Status:** ACTIVE / SHARED SOURCE-CONTROLLED WORKSPACE  
**Concern:** Task Index operation, human/agent collaboration, task-state presentation and Task Authority binding  
**Owner:** Task Authority + Documentation Governance  
**Registry ID:** DOC-GOV-TASK-INDEX-OPERATING-GUIDE  
**Related Authorities:** `docs/governance/TASK_AUTHORITY.md`; `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`; `docs/governance/CONVERSATION_OS.md`; `docs/governance/VERIFICATION.md`

## 1. The live Task Index

The operational Task Index is:

`docs/recovery/task-index/ViewTube-Task-Index.html`

It is the shared, source-controlled task workspace and human-facing control surface. It includes the roadmap, stable VT IDs, eight display states, notes, tags, code/resource badges, Quick Wins, Task Review, debug history, session log, hidden continuity reference, and the editable **AI-Efficient Manager Skill**.

The current established corpus contains **1,577 unique tasks across 36 modules**: the recovered VT15 roadmap plus the 35-task Sovereign Master module (`vt-2940`–`vt-2974`). Continue from this corpus. Do not block current work on an unavailable legacy count or alternate source.

## 2. One shared workspace, many contributors

| Contributor | How to work |
|---|---|
| Human maintainer | Edit task content, notes, tags and badges. Propose lifecycle/status changes through Task Authority; update the HTML projection only after the authorized decision/receipt, then save. |
| AI agent | Read the embedded skill and backend reference, fetch the latest canonical HTML, edit non-lifecycle task content by stable VT ID, and prepare lifecycle proposals for Task Authority. Commit the complete file only after validating the change and its authority receipt. |
| Developer | Treat the HTML as the shared task workspace; preserve its schema, task identity, controls, save/import behavior and responsive UI. |
| Automation | Read-only by default: inspect, validate and prepare reviewable proposals. It must not directly mutate canonical lifecycle/status, silently delete tasks, renumber IDs or mark work DONE. |

**Git is the shared persistence and history layer.** Browser localStorage is a per-browser working copy; it is not a shared database and does not synchronize between devices or agents. A human shares browser edits by saving the self-contained HTML and committing it to the canonical path. Agents and developers share updates by committing that same file.

For concurrent work, fetch the latest file before editing and serialize commits or use separate branches/PRs. Reconcile overlapping edits by task ID; preserve unique notes, code, resources and evidence. Never overwrite a newer file with a stale browser export.

## 3. Task Authority and status rules

Task Authority (`docs/governance/TASK_AUTHORITY.md`) governs canonical identity, lifecycle, acceptance, evidence and DONE decisions. The Task Index is the shared operational UI and versioned workspace. Its eight status controls are a display/projection surface; they do not independently authorize lifecycle changes. Record an accepted Task Authority mutation proposal/history receipt before changing the corresponding status projection. Until that receipt-backed writer path is implemented and certified, use READ / RECONCILE / PROPOSE for lifecycle/status fields.

The eight UI states remain:

Not Started · Started · Nearly Finished · Finished · Urgent · Needs Clarification · Deferred · Needs Debugging.

Their mapping is defined in `TASK_INDEX_TASK_AUTHORITY_BIND.md`. UI display states are not interchangeable with Task Authority lifecycle or health flags. Finished/DONE requires observable acceptance criteria, required verification, supporting evidence and no mandatory blocker. A plan, code commit or conversation claim alone is insufficient.

Preserve existing `vt-*` IDs. Search before creating tasks. Do not reuse IDs. Merge tasks only when intended outcome and completion criteria materially overlap; preserve unique information and history.

## 4. In-file management skill

The complete **ViewTube Task Index — Shared Manager Skill** is embedded in the HTML and is directly accessible through the **Edit AI Skill** control. It covers human editing, agent/developer workflows, evidence rules, concurrency, Git persistence, efficient research, session logging, debugging and validation.

The visible help panel at the top of the HTML also provides the quick-start instructions. Keep the in-file skill readable and current; update it when the operating contract changes.

## 5. Standard update procedure

1. Read the in-file skill and hidden `AI_BACKEND_REFERENCE`.
2. Fetch the latest canonical HTML from the default branch.
3. Locate the exact task by stable ID; inspect its notes, badges, debug history and related evidence.
4. Make a focused task or module content update. Search for duplicates before proposing a task.
5. For identity/lifecycle/status changes, submit a Task Authority proposal with rationale, acceptance criteria, evidence and source refs; do not change the HTML status field before the proposal is accepted and receipted.
6. Record meaningful rationale, acceptance criteria, evidence pointers and debug outcomes.
7. Validate unique IDs, module integrity, eight-state display mapping, search/filter, task editing, notes/badges, skill editing, import/export and self-contained save.
8. Save/commit the complete HTML to `docs/recovery/task-index/ViewTube-Task-Index.html` only for approved content/projection changes.
9. Record the commit, affected IDs, Task Authority receipt, tests and remaining work in the relevant work log/handoff.

## 6. Scope and maintenance

Keep the existing Task Index interface and task corpus as the baseline. Improve it incrementally; do not redesign or rebuild it merely to satisfy legacy document differences. Keep Task Authority, Conversation OS and Crown as supporting governance/coordination authorities without creating another task ledger.

**Shared rule:** one HTML task workspace, stable task IDs, Task Authority evidence rules, many human and non-human contributors, and Git history for every shared change.
