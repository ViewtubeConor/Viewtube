# Task Index Operating Guide

**Document ID:** `DOC-GOV-TASK-INDEX-OPERATING-GUIDE`  
**Status:** `ACTIVE`  
**Path:** `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`  
**Related:** Task Authority · Sovereign Master · `TASK_INDEX_TASK_AUTHORITY_BIND.md` · AI-efficient manager skill  
**Branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Preferred program log email:** `Viewtubeconor@proton.me`

## 1. Role in the Sovereign Master System

The **ViewTube Task Index** is the foundational human-facing task ledger and the compact AI continuity cache. It is **not** a second Task Authority.

| Concern | Authority |
|---|---|
| Task UI, roadmap modules, badges, Quick Wins, local save | Task Index HTML |
| Governed task-state mutation / program policy | `docs/governance/TASK_AUTHORITY.md` |
| Status mapping / interim dual-write | `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md` |
| Day-to-day front door, program log | Sovereign Master operating document |
| Oversight dashboards | Crown (read-only on task status) |

## 2. Recovered corpus (2026-12-08)

| Donor | Schema | Tasks |
|---|---|---|
| VT14 Canonical AI-Efficient Debug | VT14 | 1,297 |
| VT15 `ViewTube-Task-Index(5).html` | VT15 | 1,542 (strict superset of VT14 IDs) |

**Merged working copy:** VT15 base + module `sovereign-master-system` (`vt-2940`–`vt-2964`) → **1,567** tasks.  
**Workspace artifact:** `artifacts/task-index/ViewTube-Task-Index.html`  
**Repo provenance:** `docs/recovery/task-index/PROVENANCE.md`

## 3. Numbering

Stable IDs: `vt-<number>` (never renumber). Prior max in donors: `vt-2939`. Sovereign block: **`vt-2940+`**.

## 4. Eight statuses

Not Started · Started · Nearly Finished · Finished · Urgent · Needs Clarification · Deferred · Needs Debugging  

Finished only with verified acceptance criteria. Needs Debugging → DEBUG LOG badge (no interruptive prompt).

Map to Task Authority lifecycle + health flags: **`TASK_INDEX_TASK_AUTHORITY_BIND.md`**.

## 5. AI-efficient manager skill (summary)

Cheapest evidence first: `AI_BACKEND_REFERENCE` → embedded skill → snapshot → session/debug logs → task badges → targeted paths. Broad search last. Never store secrets. Save self-contained HTML after material changes.

## 6. Sovereign module

Module `sovereign-master-system`: foundation tasks + logging/email rules + Index/Master integration (`vt-2940`–`vt-2964`).

## 7. Agent instructions — account email for logs

**Default for this program:** `Viewtubeconor@proton.me`.

If using a **different** AI application/account and email is unclear:

1. Do **not** invent an email.  
2. **Ask the user/developer** which address to record.  
3. Until answered: `UNKNOWN` and log remains incomplete.  
4. Never put account emails in public release notes.

## 8. Session checklist

1. Sovereign Master → latest log.  
2. Task Index → `sovereign-master-system` + relevant modules.  
3. Read notes / DEBUG LOG / AI_BACKEND_REFERENCE first.  
4. Update Index; respect Authority DONE rules.  
5. Log with `Viewtubeconor@proton.me` (or ask if different account).  
6. Save self-contained Task Index HTML after material changes.

## 9. Validation after Index edits

Unique IDs · valid modules · 8 statuses · DEBUG LOG · Save HTML reopen · no secrets in backend reference · search/filter OK.
