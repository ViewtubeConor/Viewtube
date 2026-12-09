# ViewTube Sovereign Master System — Update Implementation Plan

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-UPDATE-PLAN`  
**Status:** `ACTIVE / PHASE A IN PROGRESS`  
**Repository:** `ViewtubeConor/Viewtube`  
**Target branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Prepared:** 2026-12-08  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`  
**Related:** Master `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`; requirements plan `DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN`

> Closes the gap between the handwritten / prompt design (single living junction document) and the federated authority model. The master remains the day-to-day front door; Task Authority, Task Index, Conversation OS, Crown, Documentation, and Verification stay sole owners of their concerns.

## 1. Design stance

| Design wish | Realization |
|---|---|
| One main living resource | Master operating document = only day-to-day entry |
| “Contains” plans, skills, handoffs | Indexes + status + digests + links; bodies at canonical paths |
| Master task list major → micro | Read-only mirror; mutations only via Task Authority / Task Index |
| Work log with AI app, account email, conversation title | Required session_context + narrative blocks (template v2) |
| Logging agents keep system alive | Steward role: append logs, refresh mirrors, flag drift — no direct task-status writes |
| Eliminate redundancy | Harvest → reconcile → quarantine |

## 2. Phases

### Phase A — Master document shape (execute first)

1. Self-navigation / how-to-update-this-file guide  
2. Full section TOC  
3. Log template v2: session_context + Notes (3–5) + Ideas (3–5) + Resources + Suggested tasks (3–5)  
4. Major → micro read-only task view (WS/MS mirror)  
5. LOG-PROGRAM-0003; backfill narrative on 0001/0002  

**Exit:** New contributor can log work and find next tasks from the master alone.

### Phase B — Task foundation

1. Recover Task Index HTML/data + Phase E/VNext (provenance, hashes, counts)  
2. Map lifecycle to Task Authority  
3. Wire major→micro mirror to real IDs  

**Exit:** One task identity path; no second task store.

### Phase C — Log system completeness

1. Bind long-term log storage  
2. Formal event envelope with required session_context  
3. Privacy/redaction rules for account email  
4. Incomplete-entry rule enforced in steward checklist  

**Exit:** Sample task traced intake → completion with full context + narrative.

### Phase D — Consolidation

1. Inventory canonical / supporting / donor / superseded  
2. Donor harvest matrix  
3. Handoff merge by category; align with session_context  
4. Selective path reconciliation only (no wholesale PR merges)  

**Exit:** No duplicate authorities; donors labeled; registry validates.

### Phase E — Steward / logging agents

Steward **may:** append program logs; refresh major→micro mirror; flag broken links; propose MS/WS updates; open handoff drafts.  
Steward **may not:** change Task Authority status directly; create parallel task DBs; force-push/reset/delete without approval; claim verified without evidence.

Deliverable: steward runbook (session start/end + weekly pass).

### Phase F — Communication and resume

1. session_context required on every handoff  
2. Resume pack = latest log + open micro tasks + canonical links  
3. Command Center remains read-only for task truth (later)  

## 3. Best practices

1. One write path per concern  
2. Log at session boundaries  
3. Always fill AI identity fields or mark incomplete  
4. Every micro task names its major  
5. Digest + link; do not dump full specs into the master  
6. UNKNOWN is legal  
7. Steward before builder automation  
8. Evidence before status  
9. Quarantine ≠ delete  
10. Human owns the log account-email policy  

## 4. Day-to-day use

**Start:** Open master → latest log → major/micro view → claim via Task Authority when IDs exist.  
**During:** No new tracking files; update canonical owners.  
**End:** One template-v2 log entry; refresh micro lines; leave 3–5 suggested tasks.  
**Weekly:** Steward pass (links, quarantine, mirror, one consolidation item).

## 5. Acceptance criteria

- [ ] Master alone suffices to log work and find next tasks  
- [ ] Closed logs have AI app, account email, conversation title (or explicit UNKNOWN + reason)  
- [ ] Closed logs have notes / ideas / resources / suggested tasks  
- [ ] Major→micro view exists and is read-only for status  
- [ ] Task Index recovered or formally UNKNOWN with search record  
- [ ] No competing task/doc/evidence system  
- [ ] Steward runbook used for two sessions  
- [ ] ≥1 donor harvested or explicitly deferred with owner  

## 6. Immediate execution order

1. Land this plan (done in same change set as Phase A start)  
2. Execute Phase A on the master document  
3. Link this plan from `docs/Index.md` and the resource index  
4. Proceed to Phase B only after Phase A exit gate  

## 7. Risks

| Risk | Mitigation |
|---|---|
| Master becomes a wiki dump | Digest + link rule; steward trims |
| Task mirror drifts | Read-only label; steward refresh |
| Email in git history | Single agreed log email; redaction policy |
| Scope creep before foundation | A → B → C before E automation |
