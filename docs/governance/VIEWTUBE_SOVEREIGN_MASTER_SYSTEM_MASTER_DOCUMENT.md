# ViewTube Sovereign Master System

## Master Operating Document, Work Register, Logs, Indexes, and Agent Instructions

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`  
**Status:** `FOUNDATION / PHASE B IN PROGRESS`  
**Repository target:** `ViewtubeConor/Viewtube`  
**Target branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Prepared:** 2026-12-08  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Preferred program log email:** `Viewtubeconor@proton.me`  
**Task Index guide:** `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`  
**Task Index ↔ Authority bind:** `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`

> Operational front door. Does **not** replace Task Authority, Task Index, Conversation OS, Crown, Documentation, or Verification.

---

# 0. How to use this document

1. Authority map + Task Index integration (§4).  
2. Major → micro (§3) + Task Index module `sovereign-master-system`.  
3. Latest program log.  
4. Mutate status in Task Index; follow Task Authority for DONE/evidence.  
5. End session with template v2 log using **`Viewtubeconor@proton.me`** unless the user specifies another account for that session.  
6. If email still unknown in a *different* AI app/account → ask the user (§0.2).

## 0.2 Agent prompt rules — AI account email

**Default for this program:** `Viewtubeconor@proton.me`.

If working under a **different** AI application/account and email is unclear: ask the user; do not invent; until answered use UNKNOWN and mark log incomplete. Never put emails in public release notes.

---

# 1. Mission

Align agents; shared communication; eliminate redundant/conflicting work; resume without blind spots.  
SEARCH → VERIFY → REUSE → UPDATE → EXTEND → COMBINE → CONSOLIDATE → CREATE.  
Evidence before status. One authority per concern.

---

# 2. Authority map

| Concern | Home |
|---|---|
| Front door + program log | This file |
| Update plan | `VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md` |
| Requirements plan | `VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md` |
| Task Index process | `TASK_INDEX_OPERATING_GUIDE.md` + HTML |
| Index ↔ Authority bind | `TASK_INDEX_TASK_AUTHORITY_BIND.md` |
| Task state policy | `TASK_AUTHORITY.md` |
| Conversation | `CONVERSATION_OS.md`, `CONVERSATION_HANDOFFS.md` |
| Documentation | `DOCUMENTATION.md` |
| Crown | `CROWN.md` (read-only status) |
| Verification | `VERIFICATION.md` |

---

# 3. Major → micro (read-only mirror)

| ID | Mirror status |
|---|---|
| Phase A | APPLIED |
| Phase B Task Index + Authority bind | **IN PROGRESS** — corpus merged; bind map landed |
| Phase C Logging | Schema + default email set |
| WS-01 | Bind doc active; VNext storage still future |
| WS-07 | session_context required; email default set |

| ID | Summary | Mirror |
|---|---|---|
| vt-2942 / 2943 | Index recover/merge | Started → nearly (artifact + provenance) |
| vt-2944 | Task Authority bind | **Started** (bind map committed) |
| vt-2950 | Logging architecture | Started |
| vt-2962 | Ask-for-email rule | **Finished** (default email recorded) |
| vt-2963 | Master embeds Index process | Started |
| vt-2941 | PR #1290 | Not Started |
| vt-2940 | Source inventory | Started |

---

# 4. Task Index integration

- **Corpus:** VT15 (1,542) ⊃ VT14 (1,297) + sovereign module (25) = **1,567** tasks.  
- **IDs:** `vt-*`; sovereign block `vt-2940`–`vt-2964`.  
- **Bind:** UI 8-status maps to Authority lifecycle + health flags — see bind doc.  
- **Interim:** day-to-day updates in Task Index HTML; DONE requires Authority evidence rules.  
- **Guide:** `TASK_INDEX_OPERATING_GUIDE.md`.

---

# 5. Program work log

## Required fields

Date · Time · AI app · **AI account email** · conversation title · branch · repo · PRs · files · tasks.  
**Default email:** `Viewtubeconor@proton.me`

## LOG-PROGRAM-0005 — Email set; Authority bind; continue phases

- **occurred_at:** `2026-12-09T01:41:00Z` · **date/time:** 2026-12-08 ~20:41 EST  
- **ai_application:** Grok  
- **ai_account_email:** `Viewtubeconor@proton.me`  
- **ai_conversation_title:** Sovereign documentation / master system continuation  
- **repository / branch:** `ViewtubeConor/Viewtube` · `fix/studio-controls-regression-recovery-2026-10-31`  
- **edited_files:**  
  - `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md` (created)  
  - `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
- **tasks_completed:** Record preferred log email; land Index↔Authority bind map; mark vt-2962 finished at program level  
- **tasks_in_progress:** vt-2944 bind adoption; vt-2940 inventory; vt-2941 PR #1290; Phase C storage bind; land full HTML on branch  
- **outcome:** success  

**Notes:**  
1. User supplied `Viewtubeconor@proton.me` as program log email.  
2. Task Authority lifecycle vs Index UI statuses are mapped; dual-write interim policy is explicit.  
3. Crown remains read-only on task status.  
4. Full HTML still workspace artifact pending size-friendly land.  

**Ideas:**  
1. Codespaces commit of `ViewTube-Task-Index.html` under `docs/recovery/task-index/`.  
2. Expand Conversation OS handoff template with session_context (Phase F lite).  
3. registry.json entries for new DOC-GOV-* files.  
4. Start vt-2941 with github PR #1290 file list only.  
5. Steward checklist weekly after two more sessions.  

**Resources:**  
- `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`  
- `docs/governance/TASK_AUTHORITY.md`  
- `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`  

**Suggested next tasks:**  
1. vt-2940 — finish source inventory table on branch.  
2. vt-2941 — PR #1290 reconciliation report.  
3. Land merged Task Index HTML via git/Codespaces.  
4. registry.json for MASTER / UPDATE-PLAN / TASK-INDEX-GUIDE / BIND.  
5. Phase C — decide long-term log storage path (remain in Master §5 vs recovery worklog).

### Prior log email correction

LOG-0001–0004 used UNKNOWN for email; preferred address is now **`Viewtubeconor@proton.me`**. No history rewrite — this entry supersedes the UNKNOWN default going forward.

---

# 6. Related documents

- Bind: `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`  
- Task Index guide: `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`  
- Task Authority: `docs/governance/TASK_AUTHORITY.md`  
- Update plan: `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`  
- Requirements plan: `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md`  
- Provenance: `docs/recovery/task-index/PROVENANCE.md`  
