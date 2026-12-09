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

## Task corpus reconciliation — parsed donor evidence

| Source | Schema | Task rows | Unique IDs | Modules | Duplicate IDs |
|---|---:|---:|---:|---:|---:|
| VT14 Library donor | 14 | 1,297 | 1,297 | 35 | 0 |
| VT15 Library donor `ViewTube-Task-Index(5).html` | 15 | 1,542 | 1,542 | 35 | 0 |
| Sovereign JSON export | n/a | 35 | 35 | one sovereign block | 0 |

- VT14 is a strict subset of VT15: 1,297 shared IDs; 245 IDs appear only in VT15.
- VT15 default status distribution: 0=947, 1=415, 2=52, 3=43, 4=85.
- VT15 max ID is vt-2939; sovereign block is vt-2940..vt-2974. The exact union of the recovered VT15 donor plus sovereign JSON is 1,577 unique IDs.
- The 1,567 guide count is stale because it references only vt-2940..vt-2964 (25 rows), while the JSON contains 35 rows through vt-2974.
- A separate historical commit (`0c115971d1871b89bf5abc431f7b71ba2ad825cd`) cites `ViewTube-Task-Index5.html` (no parentheses) as schema 15 with 1,598 tasks across 35 modules. Its exact bytes were not found in the inspected repo tree or Library results. Treat 1,598 as a documented but unverified source claim, not the count of the recovered `ViewTube-Task-Index(5).html`.
- VT14 SHA-256: `4424a52137edb2284a6f2d5965c576a61c62e0a08edd211b9235c8fb5cc58f33`.
- VT15 SHA-256: `8f40d451973bea5679b68b314b6a4d4f9c69fa2bb960a5ea4d397b54c080c47b`.

## Canonical path and persistence conflict

The recovered VT15 file's hidden `AI_BACKEND_REFERENCE` identifies the file itself as canonical, with project repository `themotionvisual/ViewTubeBUILD` and branch `main`. Its embedded snapshot is `{"v":15,"savedAt":null}`; `taskRefs` and `debugLog` are empty. Its implementation writes working state to browser localStorage and generates a saved HTML export through an explicit save-file flow. This Library copy is therefore a donor/default state snapshot, not proof of current live state. The referenced project repository is distinct from the repository the user authorized for this mission; no writes were made to that other repository.

## Work-item disposition

- VT-CWI-SOV-001: RECONCILED — attach inspection evidence to the existing mission/handoff.
- VT-CWI-SOV-002: PARTIAL — VT14/VT15 donor structures parsed; live-state, 1,598-file and canonical writer/repository reconciliation remain blockers.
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

Recover the separate 1,598-source file and latest saved state, then resolve the canonical repository/writer with the user. Do not update task lifecycle, rewrite the index, or create another writer until those facts are established. Continue independent Phase C–E discovery where it does not depend on Task Index mutation. This package remains open and partially reconciled.
