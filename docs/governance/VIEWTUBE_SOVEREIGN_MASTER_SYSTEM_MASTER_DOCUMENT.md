# ViewTube Sovereign Master System

## Master Operating Document, Work Register, Logs, Indexes, and Agent Instructions

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`  
**Production Date:** 2026-12-08  
**Last Edited:** 2026-12-08  
**Class:** PROGRAM  
**Status:** ACTIVE / FOUNDATION · TASK INDEX JSON LANDED · DOMAIN GOVERNANCE EXPANSION IN PROGRESS  
**Concern:** sovereign-master-system-operating-authority  
**Owner:** Sovereign Master System  
**Registry ID:** DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER  
**Last Audited Main SHA:** null  
**Repository:** `ViewtubeConor/Viewtube`  
**Branch policy:** use short-lived feature branches; resolve default, production, and intended integration refs for each mission.  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Preferred program log email:** `Viewtubeconor@proton.me`  
**AI agent prompt:** `docs/governance/SOVEREIGN_AI_AGENT_PROMPT.md`  
**Task Index:** `docs/recovery/task-index/` (see §4)  
**Sovereign tasks export:** `docs/recovery/task-index/sovereign-module-tasks.json` (`vt-2940`–`vt-2974`)

> Single day-to-day front door: navigate → tasks → create/finish correctly → log → continue.

---

## Table of contents

0. Use / agents · 1. Mission · 2. Authorities · 2.1 Domain architecture · 3. Grids  
4. Task Index land + integration · **5. Task creation management** · **6. Finishing skill** · **7. Logging instructions** · 8. Journal · 9. Related

---

# 0. How to use

1. Load `SOVEREIGN_AI_AGENT_PROMPT.md`.  
2. Read latest journal (§8).  
3. Open Task Index / sovereign module (`vt-2940`–`vt-2974`).  
4. Create/finish tasks per §5–§6.  
5. Log per §7 with `Viewtubeconor@proton.me`.

**Agent rules:** no second task DB · Crown read-only on status · evidence before Finished · other AI account email → ask user.

---

# 1. Mission

Align agents · shared communication · eliminate redundant/conflicting work · resume without overlap or blind spots.  
SEARCH → VERIFY → REUSE → UPDATE → EXTEND → COMBINE → CONSOLIDATE → CREATE.

---

# 2. Authority map

| Concern | Home |
|---|---|
| This front door | This file |
| Agent prompt | `SOVEREIGN_AI_AGENT_PROMPT.md` |
| Task Index process | `TASK_INDEX_OPERATING_GUIDE.md` |
| Create/finish/log skills | **§5–§7 this file** |
| Status bind | `TASK_INDEX_TASK_AUTHORITY_BIND.md` |
| Task policy | `TASK_AUTHORITY.md` |
| Update plan | `VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md` |
| Domain directory | `docs/registry.json` entries with class `DOMAIN_AUTHORITY` |

---

## 2.1 Domain architecture and scale

The Master Sovereign System is the single top-level governance authority. Registered domain authorities are independent sibling scopes beneath it, not a mesh of pairwise systems.

- Each domain owns one bounded concern, one canonical authority, and its own relevant plans, specifications, skills, workflows, implementation references, and verification evidence.
- Every domain inherits the same Master-level governance: Documentation Governance, Product Completion, Product Architecture, Integrated Application where genuine application-level dependencies exist, Task Authority, Task Index, Conversation OS, Crown, Convergence, and Verification.
- `docs/registry.json` is the canonical domain directory. Register each domain there and link its authority. Do not copy a growing 100+ domain catalogue into this operating document.
- Adding a domain does not require creating links, plans, or integration systems with every other domain.
- Cross-domain coordination is exceptional. Record a demonstrated dependency at the relevant interface, task, or owning plan. Create a formal cross-domain integration section or plan only when an actual shared implementation, dependency, conflict, or operational requirement makes it necessary; scope it narrowly and retire it when the need ends.
- Do not create pairwise integration matrices, permanent domain-to-domain governance layers, or combined systems merely because two domains are being reconciled.

Current registrations:
- [Studio Controls](../domains/STUDIO_CONTROLS.md) — independent UI primitive/token/catalog domain.
- [Beta Branch Collection](../domains/BETA_BRANCH_COLLECTION.md) — independent branch provenance and selective-integration domain.

They are sibling domains. Their specific shared-file overlaps are handled through the relevant owners and file/interface contracts. No combined Studio Controls + Beta subsystem is being created.

---

# 3. Grids (summary)

**Major:** Phase A done · B/C active · steward runbook ready.  
**Micro:** `vt-2940`–`vt-2974` in module `sovereign-master-system`.  
**Modules:** product roadmap modules + **`sovereign-master-system`**. Corpus **1,577** tasks in merged HTML working copy.

---

# 4. Task Index land + integration

| Artifact | Location |
|---|---|
| Sovereign tasks JSON (on branch) | `docs/recovery/task-index/sovereign-module-tasks.json` |
| Provenance | `docs/recovery/task-index/PROVENANCE.md` |
| Full merged HTML (workspace; `docs/*` gitignored) | `artifacts/task-index/ViewTube-Task-Index.html` — land with `git add -f docs/recovery/task-index/ViewTube-Task-Index.html` in Codespaces |

**Integration:** UI status in Index · DONE policy via Task Authority · bind map for 8-status ↔ lifecycle.

---

# 5. Task creation management

**Before creating a task**

1. Search Task Index (semantic + neighboring module tasks).  
2. Prefer note / resource / DEBUG LOG on an existing task when the outcome is not independently judgeable.  
3. Classify: NEW · CONTINUATION · DUPLICATE · SUPERSEDES · EXPANDS · BUG_IN_EXISTING · VERIFICATION_ONLY.  
4. Only then allocate a new **`vt-<n>`** id (never renumber; never reuse).  
5. Wording: **system + required change + success condition**.  
6. Set acceptance criteria before moving past Started / into READY (Authority).  
7. Tag Quick Win only for genuinely small, high-value items.

**Where to create:** Task Index HTML (+ button on module) or controlled import into `sovereign-master-system` for program work.  
**Do not** create parallel markdown/spreadsheet task ledgers.

**Program IDs:** Sovereign block `vt-2940`–`vt-2974` (see JSON export).

---

# 6. Finishing skill

**Task Index “Finished” (UI) and Task Authority “DONE” require:**

1. Acceptance criteria satisfied (observable success, not activity).  
2. Required verification gates for that task.  
3. Evidence that supports the claim (code/test/runtime/doc as appropriate).  
4. No mandatory unresolved blocker.  
5. Identity/owner relationships intact.

**Not sufficient alone:** code exists · build passed · PR merged · discussion claimed done.

**Nearly Finished / VERIFYING:** implementation exists; bounded verification remains.  
**Needs Debugging:** implementation attempted/broken — add DEBUG LOG (`tested → result → next`); do not interrupt with prompts.  
**Deferred / Rejected / Superseded:** explicit; keep history.

Map UI ↔ Authority: `TASK_INDEX_TASK_AUTHORITY_BIND.md`.

---

# 7. Logging instructions (skill)

**When:** end of every work session (and on consequential completions).

**Required session_context**

| Field | Rule |
|---|---|
| date / time / occurred_at | Required |
| ai_application | e.g. Grok |
| ai_account_email | **`Viewtubeconor@proton.me`** unless another account — then **ask user** |
| ai_conversation_title | Exact title or stable id |
| repository / branch | `ViewtubeConor/Viewtube` + branch |
| pull_requests | If any |
| edited_files | Paths |
| tasks_completed / in_progress | Prefer `vt-*` |

**Required narrative:** Notes (3–5) · Ideas (3–5) · Resources · Suggested next tasks (3–5).

**Incomplete** if app, email, or conversation title missing.  
**Privacy:** no emails in public release notes; never log secrets.  
**Append only** in §8; corrections = new entry referencing prior id.

Full agent paste prompt: `SOVEREIGN_AI_AGENT_PROMPT.md`.

---

# 8. Logging journal

### LOG-PROGRAM-0001 … 0007
*(Prior entries stand; email default from 0005.)*

### LOG-PROGRAM-0008 — Land Index tasks; creation/finishing/logging skills on Master

- **occurred_at:** `2026-12-09T01:56:00Z` · **date/time:** 2026-12-08 ~20:56 EST  
- **ai_application:** Grok  
- **ai_account_email:** `Viewtubeconor@proton.me`  
- **ai_conversation_title:** Sovereign documentation / master system continuation  
- **repository / branch:** `ViewtubeConor/Viewtube` · `fix/studio-controls-regression-recovery-2026-10-31`  
- **edited_files:**  
  - `docs/recovery/task-index/sovereign-module-tasks.json`  
  - `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
  - workspace `artifacts/task-index/ViewTube-Task-Index.html` (1,577 tasks; `docs/*` gitignore blocks normal add)  
- **tasks_completed:** vt-2965–2967 skills text on Master; vt-2965–2974 added to Index working copy; JSON landed on branch  
- **tasks_in_progress:** vt-2968 full HTML force-add; vt-2974 verify after land  
- **outcome:** success for skills + JSON; HTML requires `git add -f`  

**Notes:**  
1. Repo `.gitignore` has `docs/*` — recovery HTML needs force-add or API blob upload.  
2. JSON export is the on-branch source of truth for sovereign task texts/ids until HTML is force-landed.  
3. Creation/finishing/logging are now first-class Master sections for all agents.  

**Ideas:**  
1. Codespaces: `git add -f docs/recovery/task-index/ViewTube-Task-Index.html && git commit && git push`.  
2. Exception line in `.gitignore` for `docs/recovery/task-index/*.html`.  
3. Sync handoff template with §7.  

**Resources:**  
- `docs/recovery/task-index/sovereign-module-tasks.json`  
- `artifacts/task-index/ViewTube-Task-Index.html`  
- `SOVEREIGN_AI_AGENT_PROMPT.md`  

**Suggested next tasks:**  
1. Force-land HTML (vt-2968).  
2. gitignore exception for task-index HTML.  
3. vt-2971 registry.json.  
4. vt-2969 handoff session_context.  
5. vt-2974 verification after land.

---

### LOG-PROGRAM-0009 — Sovereign finalization execution and source reconciliation

- **occurred_at:** `2026-12-09T02:00:00Z (approx.)` · **date/time:** `2026-12-08 ~21:00 EST (approx.)`
- **ai_application:** ChatGPT
- **ai_account_email:** `cbrewsterart@gmail.com` (provided by the user for this account in this session; the program's preferred default email above is unchanged)
- **ai_conversation_title:** `VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION` (stable conversation ID)
- **repository / branch:** `ViewtubeConor/Viewtube` · `fix/studio-controls-regression-recovery-2026-10-31`
- **pull_requests:** none created or merged
- **edited_files:**
  - `tasks/conversation-intake/VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION/handoff.md`
  - `tasks/conversation-intake/VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION/worklog.json`
  - `tasks/conversation-intake/VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION/review.md`
  - `tasks/conversation-intake/INDEX.md`
  - `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` (this journal update)
- **tasks_completed:** execution orientation and governing-document inspection; initial handoff/review/worklog package committed and indexed
- **tasks_in_progress:** Task Index donor recovery and row-level reconciliation; Phase B source-of-truth and writer resolution
- **tasks_not_changed:** no canonical task IDs or lifecycle statuses; no Task Authority policy; no production branch or deployment

**Outcome / evidence:**
1. Confirmed the authorized working branch is `fix/studio-controls-regression-recovery-2026-10-31`, with `main` remaining the production branch and untouched.
2. Created and indexed the Sovereign Finalization intake package in commit `81b768de0b30efb1385f8b6d483ca743af4b56cb`.
3. Inspected the master document, update plan, initial implementation plan, Task Authority, Task Index guide/bind, provenance, sovereign module JSON, Conversation OS/Handoffs, Crown, Verification and documentation registry.
4. Confirmed a documented conflict between the 1,567-task figure in the operating guide and the 1,577-task figure in the master/provenance; the sovereign JSON has 35 records, `vt-2940`–`vt-2974`. These figures remain unreconciled at row level.
5. The current branch tree does not contain the referenced merged Task Index HTML at the expected paths. A VT15 donor HTML was located in the user's Library and materialized for inspection, but the VT14 donor and merged workspace artifact have not yet been fully recovered or compared.
6. Searched two other ViewTube repositories to locate the missing artifact; neither current default-branch tree exposed the expected Task Index HTML. Those repositories were inspected only and were not modified.
7. Repository writes are now succeeding through the connected GitHub integration. The branch's current master document is being updated through this journal entry; commit identity is controlled by the connected GitHub integration, while the account email recorded above is the user-supplied ChatGPT account email.

**Notes:**
1. Preserve the distinction between the account email supplied for this ChatGPT session and the Master System's existing preferred program-log email. Do not silently change the program-wide default.
2. The donor HTML in the Library is not itself proof of the canonical Task Index storage path or writer.
3. The 1,567 / 1,577 / 1,598 figures must not be collapsed into a single count without row-level source evidence.
4. Continue on the authorized recovery branch only; do not merge PR #1/#2 or touch production `main`.

**Ideas:**
1. Generate a deterministic donor comparison report containing hashes, row counts, ID sets, duplicate IDs, gaps, module distribution and status-field distributions.
2. Record the canonical Task Index path and writer contract only after the exact live artifact and mutation route are proven.
3. Add a registry drift audit using the existing documentation registry and governance scripts, not a parallel registry.
4. Reuse existing Conversation OS/Handoffs/Crown structures for agent resumption and conflict handling.
5. Keep stewardship automation report-only until Task Authority and approval boundaries are fully verified.

**Resources:**
- `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`
- `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`
- `docs/governance/TASK_AUTHORITY.md`
- `docs/governance/TASK_INDEX_OPERATING_GUIDE.md`
- `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md`
- `docs/recovery/task-index/PROVENANCE.md`
- `docs/recovery/task-index/sovereign-module-tasks.json`
- `tasks/conversation-intake/VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION/`
- Library donor: `ViewTube-Task-Index-Canonical-VT15-Recovery-UI-Tasks-Added.html`

**Suggested next tasks:**
1. Inspect the recovered VT15 donor HTML structure and calculate exact task IDs, duplicates, status values and hash.
2. Recover VT14 donor bytes and compare its ID set against VT15.
3. Locate the merged 1,577-task working copy or prove it is unavailable; reconcile the 25-vs-35 module difference.
4. Resolve and document the canonical Task Index artifact path and writer before any task mutation.
5. Continue Phase C agent identity, session logging, Conversation OS/Handoffs and Crown reconciliation after Phase B evidence is stable.

# 9. Related documents

| Doc | Path |
|---|---|
| Agent prompt | `docs/governance/SOVEREIGN_AI_AGENT_PROMPT.md` |
| Task Index guide | `docs/governance/TASK_INDEX_OPERATING_GUIDE.md` |
| Bind | `docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md` |
| Sovereign tasks JSON | `docs/recovery/task-index/sovereign-module-tasks.json` |
| Update plan | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md` |
| Resource index | `docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_INDEX.md` |
| Studio Controls domain | `docs/domains/STUDIO_CONTROLS.md` |
| Beta Branch Collection domain | `docs/domains/BETA_BRANCH_COLLECTION.md` |
