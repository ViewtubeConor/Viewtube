# ViewTube Sovereign Master System — Update Implementation Plan

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-UPDATE-PLAN`  
**Production Date:** 2026-12-08  
**Last Edited:** 2026-12-08  
**Class:** PROGRAM  
**Status:** ACTIVE / PHASE A DONE · PHASE B DATA RECONCILED, WRITER BIND PARTIAL · PHASE C IN PROGRESS · D DOMAIN REGISTRATION IN PROGRESS · E–F NOT CERTIFIED  
**Concern:** sovereign-master-system-implementation-and-certification  
**Owner:** Sovereign Master System  
**Registry ID:** DOC-PROGRAM-SOVEREIGN-SYSTEM-UPDATE-PLAN  
**Last Audited Main SHA:** null  
**Repository:** `ViewtubeConor/Viewtube`  
**Integration baseline at last inspection:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Production target:** `main` (verify before each PR)  
**Working branch:** short-lived branch recorded in each PR  
**Prepared:** 2026-12-08 · **Last progress:** 2026-12-08  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`  
**Log identity:** UNKNOWN by default; do not store account email unless explicitly authorized in the current conversation

> Closes the gap between the handwritten / prompt design (single living junction document) and the federated authority model. The master is the day-to-day front door; Task Authority, Task Index, Conversation OS, Crown, Documentation, and Verification stay sole owners of their concerns.

## 1. Design wish → realization (alignment checklist)

| Your prompt / notebook wish | Realization | Status |
|---|---|---|
| One living main resource (open → navigate → tasks → log → continue) | Master operating document | **Live** |
| Opening description + navigate/update guide | Master §0 / §0.1 | **Live** |
| Organized index of sections | TOC + §3 grids | **Live** |
| Master task list major → micro | §3.1 mirror + Task Index module grid §3.2 | **Live** (mirror read-only) |
| Work log: date, time, AI app, account email, conversation title, branch, repo, PRs, files, tasks | Journal §5 + template v2 | **Live** |
| Log narrative: notes, ideas, resources, suggested tasks | Template v2 required blocks | **Live** |
| “Contains” related docs via index not dump | Authority map + resource index + links | **Live** |
| Task Index as foundational counter | VT15∪sovereign module; operating guide | **Live** (1,577-row recovery baseline landed; canonical writer pending) |
| AI-efficient Index skill / process | TASK_INDEX_OPERATING_GUIDE + agent prompt | **Live** |
| Agents ask for email if unknown | Default `Viewtubeconor@proton.me`; else ask | **Live** |
| Logging agents / stewards keep system alive | Steward runbook (this plan §3) + `.github/workflows/governance-steward.yml` | **In progress** (workflow is read-only; first successful run pending) |
| Harvest donors; quarantine; no duplicate authorities | Phase D + provenance | **Partial** |
| Align agents; team resume; no conflict/overlap | Mission + agent prompt + bind | **In progress** |

## 2. Phases — progress

### Phase A — Master document shape — **DONE**

TOC · how-to-update · log template v2 · major→micro · LOG-0003+

### Phase B — Task foundation — **DATA RECONCILED; AUTHORITY-WRITER BIND PARTIAL**

| Item | Status |
|---|---|
| Recover Task Index donors | VT14 1,297 + VT15 1,542 recovered; 245 VT15-only IDs; strict subset; no duplicate IDs |
| Provenance | `docs/recovery/task-index/PROVENANCE.md` — hashes, row-level comparison, duplicate analysis, and source caveats |
| Authority bind map | `TASK_INDEX_TASK_AUTHORITY_BIND.md` |
| Wire major→micro to `vt-*` | Sovereign block mirrored; verified union 1,577 unique IDs / 36 modules |
| Land full HTML on branch | `docs/recovery/task-index/ViewTube-Task-Index.html`; 568,615 bytes; 36 modules / 1,577 unique IDs; visibly labelled local recovery baseline; reconstructed baseline only |
| Remaining source-of-truth gap | `ViewTube-Task-Index5.html` (1,598 claim) not found; VT15 `savedAt:null`; canonical repo/writer unresolved |

### Phase C — Log system — **IN PROGRESS** (existing Conversation OS, handoff schema, status vocabulary and worklog are the sole continuity system)

| Item | Status |
|---|---|
| session_context fields | Required in Master + agent prompt |
| Default email | `Viewtubeconor@proton.me` |
| Privacy / incomplete rules | Documented |
| Long-term storage bind | Still hosted in Master journal (acceptable interim) |

### Phase D — Consolidation — **IN PROGRESS** (domain registration and source inventory)

| Item | Status / evidence |
|---|---|
| Scalable domain model | Registered in the Master document: independent sibling domains inherit shared governance; no pairwise integration system by default |
| Canonical domain directory | `docs/registry.json`; the registry is the scalable directory, not a domain-to-domain graph |
| Studio Controls domain | `docs/domains/STUDIO_CONTROLS.md` registered as `DOC-DOMAIN-STUDIO-CONTROLS`; existing authoring guide, global defaults, catalog source, work receipts, and skills remain subordinate |
| Beta Branch Collection domain | `docs/domains/BETA_BRANCH_COLLECTION.md` registered as `DOC-DOMAIN-BETA-BRANCH-COLLECTION`; distinct from the Beta Launch Plan and release authority |
| Beta readiness branch | `docs/beta-launch-readiness-master-resource-2026-11-16` is 121 commits ahead / 792 behind the current default integration branch; includes auth, account, persistence, billing, tests, and Studio file changes |
| PR #1 | Open; 1,652 files / 8,925 commits; GitHub reports `mergeable=false`; PR body reports five remaining full-focus-audit failures and no browser/screenshot verification |
| Studio branch candidate pool | Branch-name search for `studio` returned 562 candidates; not yet a commit-level feature inventory |
| Cross-domain integration | No permanent Studio Controls + Beta system created; only concrete overlapping files are routed to their respective owners |

Phase D remains open until branch-level provenance, unique-feature disposition, no-loss consolidation, and registry/navigation reconciliation are complete.

### Phase E — Steward — **IN PROGRESS** (runbook exists in §3; read-only weekly workflow added; operational proof pending)

Steward **may:** append program logs; refresh major→micro; flag broken links; propose MS/WS updates; open handoff drafts.  
Steward **may not:** mutate Task Authority outside protocol; create parallel task DBs; force-push/reset/delete without approval; claim verified without evidence.

### Phase F — Communication / resume — **IN PROGRESS** (current handoff package being reconciled; multi-agent simulation pending)

## 3. Steward runbook (Phase E — use now)

**Session start**
1. Open Master → latest journal entry.  
2. Open Task Index → `sovereign-master-system`.  
3. Load `SOVEREIGN_AI_AGENT_PROMPT.md` if a new agent/session.  
4. Cheapest evidence first (Index backend reference before broad search).

**Session end**
1. Update Task Index statuses/notes for work done.  
2. Append journal entry (template v2 + `Viewtubeconor@proton.me`).  
3. Refresh §3 micro lines if status changed.  
4. Save Task Index HTML after material Index edits.

**Weekly**
1. Link check: Master → guide → bind → Index → plans.  
2. One consolidation item (donor label or registry entry).  
3. Flag stale UNKNOWN items.

## 4. Best practices (unchanged)

One write path per concern · log at session boundaries · AI identity fields only when authorized · micro names major · digest+link · UNKNOWN legal · steward before automation · evidence before status · quarantine ≠ delete · human owns email policy.

## 5. Acceptance criteria (updated)

- [x] Master alone suffices to log work and find next tasks  
- [x] Closed logs record AI app and conversation title; account email is included only when explicitly supplied and otherwise marked UNKNOWN (never inferred)  
- [x] Closed logs have notes / ideas / resources / suggested tasks  
- [x] Major→micro view exists and is read-only for status  
- [x] Task Index donors recovered and row-level reconciled; 1,577-ID / 36-module recovery baseline landed  
- [ ] Exact 1,598 source and latest live browser state recovered; canonical repository/writer certified  
- [x] No competing task/doc/evidence system introduced  
- [ ] Steward runbook used for two sessions  
- [ ] Read-only weekly governance-steward workflow completes successfully on the current recovery branch  
- [ ] ≥1 donor harvested or explicitly deferred with owner  
- [x] Scalable sibling-domain rule documented in Master and Convergence governance  
- [x] Studio Controls and Beta Branch Collection registered as independent domain authorities  
- [ ] Beta branch and PR #1 feature-preservation inventories completed and independently verified

## 6. Immediate next order

1. Complete commit-level inventory and feature-preservation matrix for the Beta Branch Collection and PR #1; do not merge either wholesale  
2. Certify the Task Authority proposal/receipt-backed status projection writer and browser/runtime behavior; keep lifecycle/status edits READ / RECONCILE / PROPOSE until certified. The historical 1,598-row source remains an unresolved, non-blocking donor claim.  
3. Verify the reconstructed HTML in a browser and record screenshot/interaction evidence  
4. vt-2940 source inventory table (governance sovereign set)  
5. vt-2941 PR #1290 reconciliation when ready  
6. Phase D no-loss harvest matrix and branch dispositions  
7. Steward runbook discipline and Phase C–F certification  

## 7. Risks

| Risk | Mitigation |
|---|---|
| Master becomes wiki dump | Digest + link; steward trims |
| Task mirror drifts | Read-only; end-session refresh |
| Email in git history | Single agreed log email; redaction |
| Scope creep | Finish B/C before new runtimes |
