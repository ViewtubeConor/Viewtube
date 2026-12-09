# Sovereign Finalization — Intake Reconciliation Review

**Conversation:** VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION  
**Mission:** VT-WORK-SOVEREIGN-FINALIZATION-2026-12  
**Status:** PARTIALLY_RECONCILED  
**Branch at review:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Inspected HEAD:** `11cc6fd6eb460ec1c09c7061ea5f9fddeecf14a1`

## Authority and prior-art findings

| Concern | Existing owner | Current finding | Disposition |
|---|---|---|---|
| Task identity/lifecycle | `docs/governance/TASK_AUTHORITY.md` | Sole governed mutation authority; explicitly blocks mutation until canonical index path is resolved | Preserve; resolve storage before mutation |
| Task Index UI/projection | Operating Guide + interim bind | UI/projection and continuity cache, not a second authority | Reconcile existing docs after source recovery |
| Conversation continuity | Conversation OS + Conversation Handoffs | Both exist and are registered | Extend existing systems only |
| Mission coordination | Crown + Royal Exchange | Crown coordinates, Task Authority owns status | Preserve role boundary |
| Documentation registry | `docs/registry.json` | 72 entries; Conversation OS/Handoffs found; Task Index/sovereign entry not found by targeted search | Full registry audit required |
| Stewardship automation | Existing governance scripts/workflows | Not yet inventoried | Search before proposing or creating |
| Task corpus | VT14/VT15 donors + sovereign JSON | Working copy described, but merged HTML absent from current branch tree | Recover bytes and reconcile row-by-row |

## Task corpus reconciliation

- VT14: 1,297 tasks, documented as a subset of VT15.
- VT15: 1,542 tasks, documented as merge base.
- Sovereign JSON: 35 records, IDs vt-2940 through vt-2974.
- Arithmetic projection: 1,542 + 35 = 1,577.
- Operating Guide instead documents 25 sovereign tasks through vt-2964 and 1,567 total.
- Therefore 1,567 vs 1,577 is a confirmed documentation conflict, not a resolved canonical count.
- 1,598 remains UNKNOWN absent a recovered exact source.
- No HTML merged working copy exists in the inspected branch tree; provenance says it exists in a workspace path.
- No task state or identity mutation is safe until the canonical path/writer is resolved.

## Work-item disposition

- VT-CWI-SOV-001: RECONCILED — attach inspection evidence to the existing mission/handoff.
- VT-CWI-SOV-002: PARTIAL — continue source recovery and row-level schema reconciliation; update existing Task Index authorities, do not create another.
- VT-CWI-SOV-003: PENDING — extend Conversation OS/Handoffs and Crown after full contract/runtime inspection.
- VT-CWI-SOV-004: PENDING — reconcile existing registry/resource index and provenance.
- VT-CWI-SOV-005: PENDING — inventory current scripts/workflows; use report-only safety design.
- VT-CWI-SOV-006: PENDING — run three agent simulations and security/recovery checks.

## Five evidence-based improvement proposals

1. **Canonical Task Index artifact/path resolver** — first resolve whether the merged HTML is the intended current UI or a donor-only artifact; record exact path, hash and writer contract in existing Task Authority/bind. Do not implement a second writer.
2. **Deterministic corpus reconciliation report** — calculate ID set differences, duplicate IDs, missing ranges, module totals, status distributions and content hashes from recovered source bytes.
3. **Registry drift check** — validate registry paths, duplicate IDs, supersession targets, required metadata and active-document discoverability using existing document-system tooling.
4. **Report-only governance steward** — reuse existing scripts/workflows to report stale plans, broken references, missing evidence, duplicate task IDs and unresolved handoffs; never mutate lifecycle or delete/archive automatically.
5. **Agent handoff simulation suite** — formalize onboarding, interrupted-work and conflicting-writer scenarios as repeatable verification cases under Crown/Conversation Handoffs.

These are proposals only; route accepted items through the existing Ideas Registry and improvement recommendations after duplicate checks.

## Evidence gaps / next action

Recover the exact VT14 and VT15 HTML bytes plus the merged workspace artifact. Compute row-level counts and IDs, compare VT14 as a subset of VT15, and reconcile the 25-vs-35 module mismatch. Then resolve the canonical Task Index path/writer before any status mutation. This package remains open and partially reconciled.
