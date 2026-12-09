# Task Index ↔ Task Authority Bind

**Production Date:** 2026-09-26  
**Last Edited:** 2026-12-08  
**Class:** SPECIFICATION  
**Status:** ACTIVE / INTERIM — READ, RECONCILE, PROPOSE UNTIL WRITER CERTIFIED  
**Concern:** Task Index display-state mapping and canonical Task Authority mutation boundary  
**Owner:** Task Authority  
**Registry ID:** DOC-GOV-TASK-INDEX-AUTHORITY-BIND  
**Last Audited Main SHA:** NOT AUDITED — this update is branch-only  
**Related Authorities:** `docs/governance/TASK_AUTHORITY.md`; `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`; `docs/governance/CONVERSATION_OS.md`; `docs/governance/VERIFICATION.md`

## 1. Roles

| Layer | Role |
|---|---|
| **Task Authority** | Sole governed interface for canonical task identity and lifecycle mutation; validates proposals, owners, transitions, acceptance, evidence and history |
| **Task Index HTML** | Human-facing roadmap/UI projection and continuity cache; `vt-*` IDs; eight display states; notes/badges/debug presentation |
| **Crown** | Mission/work-order coordination; read-only with respect to canonical task status |
| **Sovereign Master** | Program front door, journal and major→micro mirror; read-only projection of task status |
| **Conversation Handoffs** | Resumability and work provenance; not a task ledger |

## 2. Identity

- Permanent IDs use `vt-<number>`; once referenced, an ID is never reused.
- Imported historical IDs and program labels remain aliases/provenance; they do not replace canonical VT identity.
- Sovereign module export currently contains `vt-2940` through `vt-2974`.
- Do not allocate, renumber, merge or supersede canonical task identities outside Task Authority.
- Search Task Index donors, Product Architecture capabilities, Domain Authority, active Mission/PR and current code before proposing a candidate.

## 3. Status mapping (UI ↔ Authority)

Task Index uses eight human-facing display states. Task Authority owns lifecycle plus separate health flags and priority; these are different axes.

| Task Index UI display | Task Authority lifecycle | Health / priority |
|---|---|---|
| Not Started (0) | IDEA / CANDIDATE / ACCEPTED / PLANNED / READY | — |
| Started (1) | IN_PROGRESS | — |
| Nearly Finished (2) | VERIFYING | — |
| Finished (3) | DONE only after acceptance and evidence | — |
| Urgent (4) | Keep lifecycle | Priority P0; optional AT_RISK |
| Needs Clarification (5) | Keep lifecycle | NEEDS_CLARIFICATION |
| Deferred (6) | DEFERRED | — |
| Needs Debugging (7) | Keep IN_PROGRESS or VERIFYING | NEEDS_DEBUGGING |

Rules:
- UI labels are projections, not canonical lifecycle values.
- BLOCKED / NEEDS_DEBUGGING / NEEDS_CLARIFICATION are health flags, not lifecycle replacements.
- Quick Win is a tag/boolean, not a lifecycle state.
- Donor `initialStatus` values and prior UI badges do not establish current canonical status.
- Task Authority's DONE criteria and evidence assessments govern completion.

## 4. Interim storage and mutation policy — no dual writer

Until Task Index VNext structured storage and a Task Authority-backed writer are fully established and certified:

1. Treat recovered/legacy Task Index HTML files as donor/import sources and read-only projections.
2. Agents, conversations, Crown, CI and reviewers may inspect, reconcile and propose task changes; they must not directly cycle HTML status, create canonical IDs, or edit canonical task state through a legacy HTML copy.
3. Resolve the exact current canonical Task Index artifact, source repository/branch, live saved state and Task Authority-backed writer before any mutation. The reconstructed `docs/recovery/task-index/ViewTube-Task-Index.html` is read-only and does not satisfy this gate.
4. Submit identity/lifecycle changes through Task Authority with proposal ID, task ID or candidate, requested fields, rationale, acceptance criteria, evidence refs, source mission/conversation and creator-review requirement.
5. Task Authority validates identity, owner, lifecycle transition, acceptance/evidence, consequential decision boundary and history append.
6. The Task Index is updated/generated as a projection only through the certified writer/export path after the canonical mutation is accepted.
7. Program-level progress in the Sovereign Master remains a read-only mirror; do not create a third ledger.
8. Never infer current status from conversation memory, donor defaults, branch-only code or unverified screenshots.

This supersedes the earlier interim dual-write instruction that allowed agents to update legacy Task Index HTML status directly. The earlier rule conflicts with the current Task Authority constitution and is no longer active.

## 5. Mutation proposal protocol

Proposals should include:
- `proposalId`;
- `taskId` or candidate identity;
- requested field changes;
- reason and observable acceptance criteria;
- evidence/receipt refs and evidence assessment;
- source conversation / mission / PR;
- confidence;
- whether creator review is required.

Task Authority validates the proposal and appends canonical history when accepted. A conversation handoff or PR is not itself a task mutation.

## 6. Acceptance / DONE

DONE requires:
- acceptance criteria satisfied;
- required task-specific verification gates passed;
- supporting evidence;
- no mandatory unresolved blocker;
- intact canonical owner and identity relationships.

Code existence, a passing build, a merged PR, or discussion alone is insufficient.

## 7. Next bind steps

1. Recover the exact `ViewTube-Task-Index5.html` source cited as 1,598 tasks and compare it with the verified 1,542-row VT15 donor; that exact source remains missing.
2. Recover the latest saved HTML export or current browser state; the reconstructed 1,577-row workspace is a baseline and the Library donor has `savedAt:null`.
3. Resolve the intended canonical repository and writer with the creator; do not write to another repository without authorization.
4. Reconcile the 35 sovereign module records and their provenance against the selected canonical corpus.
5. Certify a single Task Authority-backed writer and projection/export path before any task mutation.
6. Keep Crown read-only on canonical status.

