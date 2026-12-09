# ViewTube Sovereign Master System

## Master Operating Document, Work Register, Logs, Indexes, and Agent Instructions

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`  
**Status:** `FOUNDATION / PHASE A APPLIED`  
**Repository target:** `ViewtubeConor/Viewtube`  
**Target branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Prepared:** 2026-12-08  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Related plan ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN`  
**Update plan:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`

> Operational front door and execution register. Does **not** replace Task Authority, Task Index, Conversation OS, Crown, Documentation Governance, or Verification. Links to them and hosts the program work log.

---

## Table of contents

0. [How to use this document](#0-how-to-use-this-document)  
0.1 [How to update this file](#01-how-to-update-this-file)  
1. [Mission and principles](#1-mission-and-principles)  
2. [Authority map](#2-authority-map)  
3. [Major → micro task view (read-only)](#3-major--micro-task-view-read-only)  
4. [Workstreams (summary)](#4-workstreams-summary)  
5. [Program work log](#5-program-work-log)  
5.1 [Required session fields](#51-required-session-fields)  
5.2 [Log template v2](#52-log-template-v2)  
5.3 [Log entries](#53-log-entries)  
6. [Related documents](#6-related-documents)

---

# 0. How to use this document

1. Read this section and the authority map before changing tasks, docs, agents, or logs.  
2. Check **§3 Major → micro** for current focus.  
3. Read the **latest program log entry** before starting.  
4. Do work; mutate task status only through Task Authority / Task Index.  
5. End every session with one **template v2** log entry (§5.2).  
6. Prefer updating canonical files in place over creating parallel docs.

## 0.1 How to update this file

| Section | Who may change | How |
|---|---|---|
| §5 Log entries | Any authorized agent/human at session end | **Append only** — never rewrite history; corrections = new entry referencing prior ID |
| §3 Major → micro | Steward after Task Authority / Index change | Refresh mirror lines; do not invent status |
| TOC / §0 guide | Steward or doc owner | Edit in place when structure changes |
| Authority map | Only when canonical paths change | Edit + log entry |
| Status header | When phase gates pass | Edit + log entry |

**Do not:** paste full external specs into this file; create a second task list; delete log entries; change task status here.

---

# 1. Mission and principles

Keep ViewTube purpose in focus: align agents; shared communication; eliminate redundant/conflicting work; team awareness; resume without overlap or blind spots.

**Operating principle:** SEARCH → VERIFY → REUSE → UPDATE → EXTEND → COMBINE → CONSOLIDATE → CREATE (only if necessary).

**Evidence before status. UNKNOWN is valid. One authority per concern.**

---

# 2. Authority map

| Concern | Canonical home |
|---|---|
| Requirements / architecture plan | `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md` |
| This operating front door + program log | This file |
| Update implementation plan (Phases A–F) | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md` |
| Task identity / state mutation | `docs/governance/TASK_AUTHORITY.md` + Task Index (recover) |
| Conversation / handoffs | `docs/governance/CONVERSATION_OS.md`, `CONVERSATION_HANDOFFS.md` |
| Documentation lifecycle | `docs/governance/DOCUMENTATION.md` |
| Oversight (read-only on task status) | `docs/governance/CROWN.md` |
| Verification | `docs/governance/VERIFICATION.md` |
| Docs navigation | `docs/Index.md` |

---

# 3. Major → micro task view (read-only)

> **Status in this section is a mirror.** Change real task status only through Task Authority / Task Index.

## Major (workstreams / phases)

| ID | Name | Priority | Mirror status |
|---|---|---|---|
| Phase 0 | Repository and artifact reconciliation | P0 | IN PROGRESS (Phase A applied) |
| Phase A | Master document shape | P0 | APPLIED (this change) |
| Phase B | Task Index foundation | P0 | NOT STARTED — blocked on donor recovery |
| WS-01 | Task Index recovery + Task Authority integration | P0 | Recovery required |
| WS-04 | Documentation governance + resource index | P0 | Partial (master + plan linked) |
| WS-07 | Logging, audit, evidence | P0/P1 | Schema text in place; storage bind pending |
| WS-03 | Conversation OS and continuity | P0 | Foundation exists; verify |
| Phase C–F | Log bind, consolidation, steward, resume | P1 | Planned |

## Micro (planning keys — not Task Authority IDs until registered)

| Key | Item | Mirror status |
|---|---|---|
| MS-001 | Reconcile target branch / PR #1290 history | PENDING |
| MS-002 | Audit Master System authorities | PARTIAL |
| MS-003 | Recover original Task Index HTML/data | NOT STARTED |
| MS-009 | Reconcile documentation registry / plan families | PARTIAL |
| MS-011 | Audit logs / receipts / evidence sources | PENDING |
| MS-012 | Define event envelope | PARTIAL (§5) |
| Phase A items | TOC, update guide, log v2, major→micro, LOG-0003 | DONE |

---

# 4. Workstreams (summary)

WS-01 Task Index · WS-02 Lifecycle/intake · WS-03 Conversation OS · WS-04 Documentation · WS-05 Agents · WS-06 Coordination · WS-07 Logging · WS-08 Indexing · WS-09 Communication · WS-10 Command Center · WS-11 Automation · WS-12 Verification · WS-13 Security · WS-14 Recovery  

Full acceptance criteria: requirements plan + update plan + full master source attachment.

---

# 5. Program work log

Append-only. Hosted here until WS-07 binds storage.

## 5.1 Required session fields

Every completed-work log must include: **Date, Time, AI application, AI account email, AI conversation title, Branch, Repo, PRs, Edited files, Completed + in-progress tasks.**

Missing `ai_application`, `ai_account_email`, or `ai_conversation_title` ⇒ entry **incomplete**.

**Privacy:** Account email is for continuity only. Do not put it in public release notes. Never log passwords, API keys, or tokens.

## 5.2 Log template v2

```text
### LOG-PROGRAM-NNNN — <short title>

Session context:
- date / time / occurred_at:
- ai_application:
- ai_account_email:
- ai_conversation_title:
- repository / branch:
- pull_requests:
- edited_files:
- tasks_completed:
- tasks_in_progress:

Action / outcome / status / evidence:

Notes (3–5 sentences):
1.
2.
3.

Ideas / suggestions (3–5):
1.
2.
3.

Resources for continuing:
- 

Suggested next tasks (3–5):
1.
2.
3.
```

## 5.3 Log entries

### LOG-PROGRAM-0001 — Land Sovereign Master operating document

- **occurred_at:** `2026-12-09T00:56:00Z` · **ai_application:** Grok · **ai_account_email:** UNKNOWN · **ai_conversation_title:** Sovereign documentation / master system continuation  
- **repo/branch:** ViewtubeConor/Viewtube · `fix/studio-controls-regression-recovery-2026-10-31`  
- **edited_files:** master doc, Index.md, resource index  
- **tasks_completed:** land master; open program log · **tasks_in_progress:** Phase 0; WS-01  
- **outcome:** success · **status:** IMPLEMENTED (on branch)

**Notes:** Master ID set to `…-MASTER` to avoid collision with plan. No second task system. Email UNKNOWN until user supplies log email.  
**Ideas:** Restore full 53KB body via Codespaces; register both docs in registry.json.  
**Resources:** requirements plan; resource index; handwritten junction notes.  
**Suggested next:** Phase A shape; Task Index search; supply log email.

### LOG-PROGRAM-0002 — Require AI app, account email, conversation title on logs

- **occurred_at:** `2026-12-09T01:01:00Z` · **ai_application:** Grok · **ai_account_email:** UNKNOWN · **ai_conversation_title:** Sovereign documentation / master system continuation  
- **edited_files:** master doc  
- **tasks_completed:** session_context required fields · **tasks_in_progress:** WS-07  
- **source:** Handwritten note — log each completed work with Date Time AI App AI Account email AI Conversation Title + branch/repo/PRs/files/tasks

**Notes:** Schema text landed; runtime bind still WS-07.  
**Ideas:** Add narrative blocks (done in 0003); weekly steward checklist.  
**Resources:** Handwritten image-2 (junction system page).  
**Suggested next:** Log template v2; major→micro view.

### LOG-PROGRAM-0003 — Phase A master shape + update plan landed

- **occurred_at:** `2026-12-09T01:14:00Z` · **date/time:** 2026-12-08 ~20:14 EST  
- **ai_application:** Grok  
- **ai_account_email:** UNKNOWN (user has not supplied preferred log email)  
- **ai_conversation_title:** Sovereign documentation / master system continuation  
- **repository:** `ViewtubeConor/Viewtube`  
- **branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
- **pull_requests:** none  
- **edited_files:**  
  - `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md` (created)  
  - `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` (Phase A)  
  - `docs/Index.md` (link update)  
- **tasks_completed:** Land update plan; Phase A (TOC, update guide, log v2, major→micro, this entry)  
- **tasks_in_progress:** Phase B / WS-01 Task Index recovery; supply account email for logs  
- **outcome:** success · **status:** IMPLEMENTED for Phase A text on branch

**Notes:**  
1. Update implementation plan is canonical for Phases A–F.  
2. Master is now structured as the single day-to-day front door without absorbing Task Authority.  
3. Log template v2 matches handwritten Page 2 (notes, ideas, resources, suggested tasks).  
4. Major→micro is explicitly read-only.  
5. Full WS acceptance tables remain in requirements plan / full source attachment.

**Ideas / suggestions:**  
1. User provides AI account email once for all future log rows.  
2. Next session: repository search for Task Index HTML donors only.  
3. Add registry.json entries for MASTER + PLAN + UPDATE-PLAN.  
4. Steward runbook as thin section after two more log cycles.  
5. Codespaces restore of full master body when exact tables needed.

**Resources for continuing:**  
- `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`  
- `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md`  
- `docs/governance/TASK_AUTHORITY.md`  
- Handwritten junction notes (attachments)

**Suggested next tasks:**  
1. Phase B: search repo/archives for Task Index HTML + Phase E artifacts (MS-003).  
2. Add registry entries for the three sovereign program docs.  
3. User: set preferred `ai_account_email` for program logs.  
4. Verify links in Index + resource index after this commit.  
5. Begin MS-001 branch/PR #1290 no-loss checklist when ready.

---

# 6. Related documents

- Update plan: `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`  
- Requirements plan: `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md`  
- Resource index: `docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_INDEX.md`  
- Docs front door: `docs/Index.md`  
