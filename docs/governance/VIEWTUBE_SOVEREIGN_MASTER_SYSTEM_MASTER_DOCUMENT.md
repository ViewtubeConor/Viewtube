# ViewTube Sovereign Master System

## Master Operating Document, Work Register, Logs, Indexes, and Agent Instructions

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`  
**Status:** `FOUNDATION / PHASE A APPLIED · TASK INDEX INTEGRATED`  
**Repository target:** `ViewtubeConor/Viewtube`  
**Target branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Prepared:** 2026-12-08  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Related plan ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN`  
**Update plan:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`  
**Task Index guide:** `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`

> Operational front door. Does **not** replace Task Authority, Task Index, Conversation OS, Crown, Documentation, or Verification.

---

## Table of contents

0. How to use · 0.1 How to update this file · 0.2 Agent prompt rules (email)  
1. Mission · 2. Authority map · 3. Major → micro · 4. Task Index integration  
5. Program work log · 6. Related documents

---

# 0. How to use this document

1. Read authority map and **§4 Task Index integration**.  
2. Check **§3 Major → micro** and open the Task Index HTML (`sovereign-master-system` module).  
3. Read the latest **program log** entry.  
4. Mutate task status in the **Task Index** (and Task Authority when certified). Do not invent a parallel task DB.  
5. End session with **template v2** log entry.  
6. If `ai_account_email` is unknown → **ask the user** (§0.2).

## 0.1 How to update this file

| Section | Rule |
|---|---|
| §5 Log entries | Append only |
| §3 Major → micro | Mirror only; refresh after Index/Authority changes |
| Structure / TOC | Steward or doc owner + log entry |

## 0.2 Agent prompt rules — AI account email

Program logs **require** `ai_application`, `ai_account_email`, and `ai_conversation_title`.

**When the account email for the AI application in use is unknown:**

1. Do **not** guess or fabricate an email.  
2. **Ask the user or developer:** *“Which email address should I record in the work log for this AI application/account?”*  
3. Use their answer in `session_context.ai_account_email`.  
4. Until answered, set `ai_account_email: UNKNOWN` and treat the log as **incomplete**.  
5. Do not put account emails in public release notes or unscoped exports.

This rule applies to every agent under this Master System.

---

# 1. Mission and principles

Align agents; shared communication; eliminate redundant/conflicting work; resume without overlap.  
SEARCH → VERIFY → REUSE → UPDATE → EXTEND → COMBINE → CONSOLIDATE → CREATE.  
Evidence before status. UNKNOWN is valid. One authority per concern.

---

# 2. Authority map

| Concern | Canonical home |
|---|---|
| Operating front door + program log | This file |
| Update plan Phases A–F | `VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md` |
| Requirements plan | `VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md` |
| Task Index process / skill | `TASK_INDEX_OPERATING_GUIDE.md` + Task Index HTML |
| Task state policy | `TASK_AUTHORITY.md` |
| Conversation / handoffs | `CONVERSATION_OS.md`, `CONVERSATION_HANDOFFS.md` |
| Documentation | `DOCUMENTATION.md` |
| Crown (read-only task status) | `CROWN.md` |
| Verification | `VERIFICATION.md` |

---

# 3. Major → micro task view (read-only)

> Mirror only. Real status lives in Task Index / Task Authority.

## Major

| ID | Mirror status |
|---|---|
| Phase A Master shape | APPLIED |
| Phase B Task Index foundation | **IN PROGRESS** — donors merged; HTML working copy built |
| WS-01 Task Index + Task Authority | Corpus recovered; Authority bind pending |
| WS-07 Logging | Schema + ask-email rule active |
| Sovereign module `vt-2940+` | Added to merged Index |

## Micro (sovereign block)

| ID | Summary | Mirror |
|---|---|---|
| vt-2940 | Inventory Master System sources | Started |
| vt-2941 | PR #1290 reconcile | Not Started |
| vt-2942 | Land Task Index donors + provenance | Started |
| vt-2943 | Schema VT14/VT15 reconcile | Started |
| vt-2944 | Task Authority bind | Not Started |
| vt-2950 | Canonical logging + session_context | Started |
| vt-2962 | Ask user for log email when unknown | Started |
| vt-2963 | Embed Index process in Master | Started (this change) |
| vt-2945–vt-2961, vt-2964 | Remaining foundation / save-HTML | See Index module |

Full list: Task Index → module **SOVEREIGN MASTER SYSTEM**.

---

# 4. Task Index integration

## 4.1 What it is

Single roadmap UI + hidden AI continuity cache (`AI_BACKEND_REFERENCE`, debug log, embedded skill).  
**Canonical working copy:** VT15 base (1,542 tasks; superset of VT14’s 1,297) + `sovereign-master-system` module (25 tasks, `vt-2940`–`vt-2964`) → **1,567** tasks total.

## 4.2 How agents use it

1. Prefer Task Index evidence before broad repo/chat search (AI-efficient manager skill).  
2. Update status/notes/DEBUG LOG in the Index.  
3. Save self-contained `ViewTube-Task-Index.html` after material changes.  
4. Never mark Finished without verified acceptance criteria.  
5. Details: `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`.

## 4.3 Relationship to this Master

| Master | Task Index |
|---|---|
| Program log, authorities, agent email rule | Per-task ledger, modules, badges |
| Major→micro mirror | Source of micro status |
| Points here for day-start | Points to Master for program log |

---

# 5. Program work log

## 5.1 Required session fields

Date · Time · **AI application** · **AI account email** · **AI conversation title** · Branch · Repo · PRs · Edited files · Completed + in-progress tasks.

Missing AI identity fields ⇒ incomplete. **Unknown email ⇒ ask user (§0.2).**

## 5.2 Log template v2

Session context + action/outcome + Notes (3–5) + Ideas (3–5) + Resources + Suggested tasks (3–5).

## 5.3 Log entries

### LOG-PROGRAM-0001 — Land master operating document
*(see prior entry; email UNKNOWN)*

### LOG-PROGRAM-0002 — Require AI identity fields on logs
*(see prior entry)*

### LOG-PROGRAM-0003 — Phase A shape + update plan
*(see prior entry)*

### LOG-PROGRAM-0004 — Task Index merge + Sovereign module + email-ask rule

- **occurred_at:** `2026-12-09T01:34:00Z` · **date/time:** 2026-12-08 ~20:34 EST  
- **ai_application:** Grok  
- **ai_account_email:** UNKNOWN — **agent must ask user for preferred log email**  
- **ai_conversation_title:** Sovereign documentation / master system continuation  
- **repository / branch:** `ViewtubeConor/Viewtube` · `fix/studio-controls-regression-recovery-2026-10-31`  
- **edited_files:**  
  - `docs/governance/TASK_INDEX_OPERATING_GUIDE.md` (created)  
  - `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
  - workspace `artifacts/task-index/ViewTube-Task-Index.html` (merged working copy)  
  - workspace `artifacts/task-index/PROVENANCE.md`  
- **tasks_completed:** Combine VT14∪VT15 (VT15 superset); add sovereign tasks vt-2940–vt-2964; integrate Index process into Master; codify ask-for-email  
- **tasks_in_progress:** Land full HTML on branch if size allows; Task Authority bind (vt-2944); user email for logs  
- **outcome:** success for integration text + merged artifact  

**Notes:**  
1. VT14 had zero unique IDs vs VT15 — combined corpus = VT15 + new module.  
2. Numbering continues existing `vt-*` scheme from vt-2940.  
3. Agents must ask for account email rather than leave permanent UNKNOWN without asking.  
4. Full HTML (~568KB) may need Codespaces/git push if API limits block create_or_update_file.  

**Ideas:**  
1. User replies with log email once.  
2. Push `docs/recovery/task-index/ViewTube-Task-Index.html` from workspace artifact.  
3. Diff-check no task text loss in sovereign module.  
4. Register Task Index guide in registry.json.  
5. Begin vt-2944 Task Authority integration next.

**Resources:**  
- `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`  
- `artifacts/task-index/ViewTube-Task-Index.html`  
- AI-efficient manager skill (VT15 embedded + Pasted Text-7)

**Suggested next tasks:**  
1. User: provide AI account email for logs.  
2. Land merged HTML under `docs/recovery/task-index/`.  
3. vt-2944 Task Authority bind.  
4. vt-2941 PR #1290 reconciliation.  
5. registry.json entries for new governance docs.

---

# 6. Related documents

- Task Index guide: `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`  
- Update plan: `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`  
- Requirements plan: `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md`  
- Task Authority: `docs/governance/TASK_AUTHORITY.md`  
- Resource index: `docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_INDEX.md`  
- Index: `docs/Index.md`  
