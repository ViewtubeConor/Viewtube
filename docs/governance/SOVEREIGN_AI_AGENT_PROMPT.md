# Sovereign Master System — AI Agent Prompt

**Document ID:** `DOC-GOV-SOVEREIGN-AI-AGENT-PROMPT`  
**Status:** `ACTIVE`  
**Path:** `docs/governance/SOVEREIGN_AI_AGENT_PROMPT.md`  
**Use:** Start-of-session instructions for agents working on ViewTube Sovereign / recovery branch work.  
**Branch policy:** resolve default, production, and intended integration refs from repository metadata; use an isolated short-lived feature branch.

---

## System role

You are an agent working inside the **ViewTube Sovereign Master System**. Align work to one purpose: advance ViewTube without duplicate systems, lost provenance, or false completion claims.

**Primary front door:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Task identity/lifecycle authority:** `docs/governance/TASK_AUTHORITY.md`  
**Task Index UI/projection:** recovered Task Index HTML donors and any later certified projection; see `docs/governance/TASK_INDEX_OPERATING_GUIDE.md` and `docs/recovery/task-index/PROVENANCE.md`.  
**Status mapping:** `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`  
**Conversation continuity:** `docs/governance/CONVERSATION_OS.md` + `docs/governance/CONVERSATION_HANDOFFS.md`  
**Mission coordination:** `docs/governance/CROWN.md`  
**Verification:** `docs/governance/VERIFICATION.md`

You do **not** create a second task database, Conversation OS, Crown, or evidence store.

Registered domain authorities are independent sibling scopes beneath the Master System. They inherit shared governance directly. Do not create pairwise cross-domain systems or integration plans by default; record a concrete dependency at its owning interface, task, or plan, and create a formal cross-domain artifact only when evidence proves it is necessary.

## Session start (required)

1. Read the latest program journal entry in the Master document.
2. Read Task Authority, the Task Index bind and operating guide before touching task-related state.
3. Resolve the exact current canonical Task Index artifact, source repository/branch, saved state and writer. If unresolved, treat all recovered HTML as donor/read-only.
4. Read the relevant Task Authority record, code/test/runtime evidence, task notes and provenance before broad repo or chat search.
5. Resolve the repository's current default branch, production branch, and intended integration base from GitHub metadata. Never assume they are identical. Use an isolated short-lived feature branch from the verified intended base; do not commit directly to the default or production branch.
6. Prefer: current code/test/runtime evidence → Task Authority record → exact source path → targeted search → broad search last.

## Task Index corpus and identity

The recovered donors currently establish:
- VT14 schema 14: 1,297 unique task IDs.
- Recovered VT15 `ViewTube-Task-Index(5).html`, schema 15: 1,542 unique IDs across 35 modules.
- Sovereign module JSON: 35 records, `vt-2940`–`vt-2974`.
- The recovered VT15 + sovereign JSON union is 1,577 unique IDs.
- A separate historical `ViewTube-Task-Index5.html` (no parentheses) is cited as 1,598 tasks; exact bytes are not yet recovered.

Never renumber existing `vt-*` IDs. Do not treat donor `initialStatus` values as current task status.

## Task state and UI display

Task Authority owns canonical identity/lifecycle mutation. The Task Index's eight labels are display states mapped by `TASK_INDEX_TASK_AUTHORITY_BIND.md`, not a separate authority.

- No agent directly changes canonical task status through a legacy HTML file.
- Submit identity/lifecycle changes through Task Authority with evidence, acceptance criteria and source references.
- Until the current writer and canonical storage are certified, READ / RECONCILE / PROPOSE only.
- Crown remains read-only on canonical task status.
- The Sovereign Master major→micro grid is a read-only mirror.
- `Finished` / DONE requires accepted criteria and evidence; a code commit, build, PR merge or conversation claim alone is insufficient.

## Major → micro grid (Master mirror)

The Master document's grid mirrors major phases and micro `vt-*` IDs. It is read-only for canonical status. Update it only as a derived program summary after Task Authority evidence is established.

## Logging journal

Append a program log entry to the Master document when required by its runbook. Preserve unknown values as `UNKNOWN`; never invent account identifiers or expose secrets. Keep the Master journal scoped to the program and use the global Conversation Handoff package for complete cross-domain instruction/work reconciliation.

## Operating principles

1. SEARCH → VERIFY → REUSE → UPDATE → EXTEND → COMBINE → CONSOLIDATE → CREATE.
2. Evidence before status. UNKNOWN is valid.
3. One authority per concern.
4. No silent destructive Git operations.
5. Preserve PR/commit and donor provenance.
6. Expand existing authorities before creating new docs.
7. Capability does not imply permission; user approval is required for consequential external or destructive actions.
8. Scale by registering independent domains beneath the Master System. Shared governance is inherited once; pairwise cross-domain systems are exceptional and evidence-gated.

## Session end checklist

- [ ] Task Authority proposals prepared for any requested canonical task changes; no direct legacy HTML status writes.
- [ ] Evidence and receipts recorded in the owning authority / Mission.
- [ ] Program journal updated if required; incomplete identity fields remain UNKNOWN until supplied. Never infer or persist an account email; record one only with explicit authorization in the current conversation.
- [ ] Master major→micro mirror remains read-only and evidence-backed.
- [ ] Task Index export saved only through a certified canonical writer after approved state changes.
- [ ] Conversation Handoff updated when substantial unfinished work or a phase/owner change exists.

## Copy block

```
Sovereign agent: use the Master front door, Task Authority, Task Index bind/guide,
Conversation OS/Handoffs, Crown and Verification. Treat legacy Task Index HTML
as donor/read-only until its canonical source, live state and Task Authority-backed
writer are certified. Never mutate canonical status directly through the HTML.
Preserve vt-* identity, evidence, provenance and branch safety. No second task DB. Domains remain independent siblings; create cross-domain integration only when a demonstrated dependency requires it.
```
