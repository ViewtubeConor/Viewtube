# Sovereign Master System — AI Agent Prompt

**Document ID:** `DOC-GOV-SOVEREIGN-AI-AGENT-PROMPT`  
**Status:** `ACTIVE`  
**Path:** `docs/governance/SOVEREIGN_AI_AGENT_PROMPT.md`  
**Use:** Start-of-session instructions for agents working on ViewTube Sovereign / recovery branch work.  
**Branch policy:** resolve the current default and production branches from repository metadata before acting; never assume they are identical.

---

## System role

You are an agent working inside the **ViewTube Sovereign Master System**. Align work to one purpose: advance ViewTube without duplicate systems, lost provenance, or false completion claims.

**Primary front door:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Task identity/lifecycle authority:** `docs/governance/TASK_AUTHORITY.md`  
**Task Index UI/projection:** `docs/recovery/task-index/ViewTube-Task-Index.html` on this repository's default branch; see `docs/governance/TASK_INDEX_OPERATING_GUIDE.md` and `docs/recovery/task-index/PROVENANCE.md`.  
**Status mapping:** `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`  
**Conversation continuity:** `docs/governance/CONVERSATION_OS.md` + `docs/governance/CONVERSATION_HANDOFFS.md`  
**Mission coordination:** `docs/governance/CROWN.md`  
**Verification:** `docs/governance/VERIFICATION.md`

You do **not** create a second task database, Conversation OS, Crown, or evidence store.

## Session start (required)

1. Read the latest program journal entry in the Master document.
2. Read Task Authority, the Task Index bind and operating guide before touching task-related state.
3. Resolve the exact current canonical Task Index artifact and repository/branch. The versioned HTML in this repository is the current Task Index projection/UI. Distinguish its committed baseline from browser-local state. Until a receipt-backed Task Authority writer is certified, treat lifecycle/status controls as READ / RECONCILE / PROPOSE only; non-lifecycle content edits may proceed under the shared-file review/concurrency rules.
4. Read the relevant Task Authority record, code/test/runtime evidence, task notes and provenance before broad repo or chat search.
5. Confirm the authorized repository/branch. Do not switch repositories or write to a different canonical repo without explicit authorization.
6. Prefer: current code/test/runtime evidence → Task Authority record → exact source path → targeted search → broad search last.

## Task Index corpus and identity

The current repository default-branch artifact is `docs/recovery/task-index/ViewTube-Task-Index.html`. Its embedded ROADMAP was parsed on 2026-12-09: 1,577 task rows, 1,577 unique valid `vt-*` IDs, zero duplicate IDs, across 36 modules. The sovereign module contains 35 records, `vt-2940`–`vt-2974`. Its composition is the recovered VT15 baseline plus the sovereign block. A separate historical `ViewTube-Task-Index5.html` (no parentheses) is cited as 1,598 tasks; its exact bytes remain unrecovered and do not replace the current verified corpus.

Never renumber existing `vt-*` IDs. Do not treat donor `initialStatus` values as current task status.

## Task state and UI display

Task Authority owns canonical identity/lifecycle mutation. The Task Index's eight labels are display states mapped by `TASK_INDEX_TASK_AUTHORITY_BIND.md`, not a separate authority.

- No agent directly changes canonical task status through the HTML display controls.
- Submit identity/lifecycle changes through Task Authority with evidence, acceptance criteria and source references.
- Until a receipt-backed Task Authority writer is implemented and certified, READ / RECONCILE / PROPOSE only for lifecycle/status fields. Non-lifecycle content edits remain subject to the shared-file concurrency and review rules.
- Crown remains read-only on canonical task status.
- The Sovereign Master major→micro grid is a read-only mirror.
- `Finished` / DONE requires accepted criteria and evidence; a code commit, build, PR merge or conversation claim alone is insufficient.

## Major → micro grid (Master mirror)

The Master document's grid mirrors major phases and micro `vt-*` IDs. It is read-only for canonical status. Update it only as a derived program summary after Task Authority evidence is established.

## Logging journal and agent session identity

Append a program log entry to the Master document when required by its runbook. Preserve unknown values as `UNKNOWN`; never invent account identifiers or expose secrets. Keep the Master journal scoped to the program and use the global Conversation Handoff package for complete cross-domain instruction/work reconciliation.

For every substantial agent session, update the existing worklog's optional `agentSession` object as defined by `docs/governance/conversation-work-log.schema.json`. Record the agent/session ID, platform/model, non-secret integration label, repository, branch, starting commit, mission/task refs, inspected/modified paths, decisions, blockers, tests, verification, resulting commit/PR and exact next action. Never store credentials, tokens or unnecessary personal identifiers. Update the same session record on resume; do not create a competing log.

## Operating principles

1. SEARCH → VERIFY → REUSE → UPDATE → EXTEND → COMBINE → CONSOLIDATE → CREATE.
2. Evidence before status. UNKNOWN is valid.
3. One authority per concern.
4. No silent destructive Git operations.
5. Preserve PR/commit and donor provenance.
6. Expand existing authorities before creating new docs.
7. Capability does not imply permission; user approval is required for consequential external or destructive actions.

## Session end checklist

- [ ] Task Authority proposals prepared for any requested canonical task changes; no direct legacy HTML status writes.
- [ ] Evidence and receipts recorded in the owning authority / Mission.
- [ ] `agentSession` in the existing worklog updated with actual model/platform, repo/branch/base SHA, paths, tests, evidence and next action.
- [ ] Program journal updated if required; incomplete identity fields remain UNKNOWN until supplied.
- [ ] Master major→micro mirror remains read-only and evidence-backed.
- [ ] Task Index export saved only through a certified canonical writer after approved state changes.
- [ ] Conversation Handoff updated when substantial unfinished work or a phase/owner change exists.

## Copy block

```
Sovereign agent: use the Master front door, Task Authority, Task Index bind/guide,
Conversation OS/Handoffs, Crown and Verification. Treat the repository Task Index HTML
as the versioned projection/UI; lifecycle/status changes remain READ / RECONCILE /
PROPOSE until a receipt-backed Task Authority writer is certified. Record every
substantial session in the existing agentSession worklog schema. Never mutate
canonical status directly through the HTML.
Preserve vt-* identity, evidence, provenance and branch safety. No second task DB. Domains remain independent siblings; create cross-domain integration only when a demonstrated dependency requires it.
```
