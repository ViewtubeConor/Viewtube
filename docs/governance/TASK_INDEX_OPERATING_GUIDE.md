# Task Index Operating Guide

**Document ID:** `DOC-GOV-TASK-INDEX-OPERATING-GUIDE`  
**Status:** `ACTIVE`  
**Path:** `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`  
**Related:** Task Authority · Sovereign Master · AI-efficient manager skill  
**Branch:** `fix/studio-controls-regression-recovery-2026-10-31`

## 1. Role in the Sovereign Master System

The **ViewTube Task Index** is the foundational human-facing task ledger and the compact AI continuity cache. It is **not** a second Task Authority.

| Concern | Authority |
|---|---|
| Task UI, roadmap modules, badges, Quick Wins, local save | Task Index HTML |
| Governed task-state mutation / program policy | `docs/governance/TASK_AUTHORITY.md` |
| Day-to-day front door, program log | Sovereign Master operating document |
| Oversight dashboards | Crown (read-only on task status) |

## 2. Recovered corpus (2026-12-08)

| Donor | Schema | Tasks |
|---|---|---|
| VT14 Canonical AI-Efficient Debug | VT14 | 1,297 |
| VT15 `ViewTube-Task-Index(5).html` | VT15 | 1,542 (strict superset of VT14 IDs) |

**Merged working copy:** VT15 base + module `sovereign-master-system` (new tasks `vt-2940` …).  
**Artifact path (this workspace):** `artifacts/task-index/ViewTube-Task-Index.html`  
**Provenance:** `artifacts/task-index/PROVENANCE.md`  
**Repo landing:** prefer `docs/recovery/task-index/ViewTube-Task-Index.html` via Codespaces if API size limits block the ~568KB HTML.

## 3. Numbering

- Stable IDs: `vt-<number>` (never renumber existing tasks).
- Prior max in donors: `vt-2939`.
- Sovereign program block starts at **`vt-2940`**.
- User-added tasks may use `user-…` ids inside the HTML only.

## 4. Eight statuses

1. Not Started · 2. Started · 3. Nearly Finished · 4. Finished · 5. Urgent · 6. Needs Clarification · 7. Deferred · 8. Needs Debugging  

**Finished** only when acceptance criteria are verified (not merely because code exists).  
**Needs Debugging:** add/reuse DEBUG LOG badge; do not interrupt with prompts; format: tested/changed → result → next step.

## 5. AI-efficient manager skill (summary)

Full skill text lives embedded in VT15 HTML and in conversation attachment `Pasted Text-7.txt`.

**Start cheapest evidence first:** `AI_BACKEND_REFERENCE` → embedded skill → snapshot → session log → debug log → task badges → then targeted repo paths. Broad search last.

**Never store secrets** in the hidden reference.

**Save Changes** writes self-contained `ViewTube-Task-Index.html` (preferred handoff artifact).

## 6. Sovereign module tasks (added)

Module ID: `sovereign-master-system`  
Includes the 20 foundation tasks (inventory, PR #1290, Task Index recover/bind, lifecycle, Conversation OS, docs governance, agents, work objects, logging, evidence, index, security, assignment, communication, Crown, recovery, automation, E2E) plus Phase A maintenance, Update Plan currency, **ask-for-email logging rule**, master/skill integration, and save-HTML discipline. IDs `vt-2940`–`vt-2964`.

## 7. Agent instructions — account email for logs

Program logs require `ai_account_email` (session_context).

**If the account email for the current AI application is unknown or marked UNKNOWN:**

1. **Do not invent** an email address.  
2. **Ask the user/developer** which email address to include in the log for this AI application/account.  
3. Record the answer in the log entry and (if appropriate) in agent session notes for this conversation.  
4. Until answered, leave `ai_account_email: UNKNOWN` and treat the log entry as **incomplete** for closeout.  
5. Never place the email in public release notes or unscoped exports.

This instruction is mandatory for all agents working under the Sovereign Master System.

## 8. Session checklist (agents)

1. Open Sovereign Master → latest program log.  
2. Open Task Index (merged HTML) → module `sovereign-master-system` + relevant product modules.  
3. Read task notes / DEBUG LOG / AI_BACKEND_REFERENCE before broad search.  
4. Work; update task status in the Index; bind to Task Authority when that path is certified.  
5. If logging and email unknown → **ask the user**.  
6. Append program log (template v2).  
7. Save self-contained Task Index HTML after material changes.

## 9. Validation after Index edits

Unique task IDs · valid module IDs · all 8 statuses cycle · DEBUG LOG behavior · Save HTML reopen · no secrets in AI_BACKEND_REFERENCE · search/filter still work.
