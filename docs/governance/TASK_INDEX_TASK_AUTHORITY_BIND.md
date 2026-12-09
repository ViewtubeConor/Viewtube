# Task Index ↔ Task Authority Bind

**Document ID:** `DOC-GOV-TASK-INDEX-AUTHORITY-BIND`  
**Status:** `ACTIVE / INTERIM`  
**Path:** `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`  
**Related:** `TASK_AUTHORITY.md` · `TASK_INDEX_OPERATING_GUIDE.md` · Sovereign Master  
**Tasks:** vt-2944, vt-2945  
**Log email (program):** `Viewtubeconor@proton.me`

## 1. Roles

| Layer | Role |
|---|---|
| **Task Authority** | Sole governed interface for canonical identity and lifecycle *policy*; mutation protocol; DONE gates |
| **Task Index HTML** | Foundational human UI + AI continuity cache; `vt-*` IDs; 8 visual statuses; badges/notes/debug |
| **Crown** | Read-only with respect to canonical task status |
| **Sovereign Master** | Program log + major→micro mirror (not a second ledger) |

## 2. Identity

- Permanent IDs: `vt-<number>` (Task Index namespace; Task Authority VT namespace).
- Sovereign program tasks: `vt-2940` … (allocated in merged Index).
- Aliases: planning labels (`TASK-01`, `MS-003`) may appear in notes; they do **not** replace `vt-*`.
- Never reuse a referenced ID. Prefer SUPERSEDED / DUPLICATE over delete.

## 3. Status mapping (UI ↔ Authority)

Task Index uses **8 UI states**. Task Authority uses **lifecycle** + **health flags** (not the same axis).

| Task Index UI (approx) | Task Authority lifecycle | Health flags |
|---|---|---|
| Not Started (0) | IDEA / CANDIDATE / ACCEPTED / PLANNED / READY | — |
| Started (1) | IN_PROGRESS | — |
| Nearly Finished (2) | VERIFYING | — |
| Finished (3) | DONE | — (only with evidence) |
| Urgent (4) | (keep lifecycle) | treat as priority P0 + optional AT_RISK; not a lifecycle state |
| Needs Clarification (5) | (keep lifecycle) | NEEDS_CLARIFICATION |
| Deferred (6) | DEFERRED | — |
| Needs Debugging (7) | IN_PROGRESS or VERIFYING | NEEDS_DEBUGGING |

**Rules:**
- UI “Finished” must not be claimed as Authority DONE without acceptance criteria + evidence.
- BLOCKED / NEEDS_DEBUGGING / NEEDS_CLARIFICATION are **health flags**, not lifecycle replacements.
- Quick Win remains a tag/boolean, not a lifecycle state.

## 4. Interim dual-write policy

Until VNext structured storage is certified:

1. Agents update **Task Index HTML** status/notes for day-to-day work.  
2. Consequential DONE / REJECTED / SUPERSEDED claims must satisfy Task Authority acceptance + evidence rules.  
3. Program-level progress is mirrored in Sovereign Master §3 (read-only).  
4. Do not create a third ledger (spreadsheet, ad-hoc markdown task DB, etc.).  
5. Resolve the actual Task Index path before mutation; never guess status from chat memory alone.

## 5. Mutation protocol (summary)

Proposals should include: proposalId, taskId, requested changes, reason, evidence refs, source conversation, confidence, whether creator review is required.

Task Authority validates identity, lifecycle transition, acceptance/evidence, and history append.

## 6. Acceptance / DONE (unchanged from Task Authority)

DONE requires: acceptance criteria satisfied; required verification gates; supporting evidence; no mandatory unresolved blocker; intact identity/owner relationships. Code existence or merge alone is insufficient.

## 7. Next bind steps

1. Keep merged Index HTML as working UI (`artifacts/task-index/` → land under `docs/recovery/task-index/` when size allows).  
2. For each sovereign `vt-2940+` task, ensure acceptance criteria in notes when moving past Started.  
3. Do not implement a second mutation API until inventory of existing runtimes is complete (SEARCH first).  
4. Crown remains read-only on status.  
