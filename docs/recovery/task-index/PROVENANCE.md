# Task Index provenance

**Production Date:** 2026-12-08  
**Last Edited:** 2026-12-08  
**Class:** REFERENCE  
**Status:** ACTIVE / RECOVERY BASELINE VERIFIED; CANONICAL WRITER NOT CERTIFIED  
**Concern:** Task Index donor provenance, row-level reconciliation, and recovery workspace lineage  
**Owner:** Task Authority + Documentation Governance  
**Registry ID:** DOC-REF-TASK-INDEX-PROVENANCE  
**Last Audited Main SHA:** NOT AUDITED — this is a branch-only recovery record  
**Supersedes:** None  
**Related Authorities:** docs/governance/TASK_AUTHORITY.md; docs/governance/TASK_INDEX_OPERATING_GUIDE.md; docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md; docs/governance/VERIFICATION.md; docs/registry.json

## Recovered source donors

| Source | Schema | Modules | Parsed tasks | SHA-256 | Disposition |
|---|---:|---:|---:|---|---|
| `ViewTube-Task-Index-Canonical-AI-Efficient-Debug-VT14-2026-08-28(1)(1).html` | VT14 | 35 | 1,297 | `4424a52137edb2284a6f2d5965c576a61c62e0a08edd211b9235c8fb5cc58f33` | Recovered; strict subset of VT15 |
| `ViewTube-Task-Index(5).html` | VT15 | 35 | 1,542 | `8f40d451973bea5679b68b314b6a4d4f9c69fa2bb960a5ea4d397b54c080c47b` | Recovered; canonical donor base for this reconstruction |
| `docs/recovery/task-index/sovereign-module-tasks.json` | JSON export | 1 | 35 | Git blob `bcaea986d46f6a685632c56e8a7c4d549c9678db` | Recovered; IDs `vt-2940`–`vt-2974` |

### Row-level reconciliation

- VT14 has 1,297 unique task IDs; VT15 has 1,542 unique task IDs.
- All 1,297 VT14 IDs are present in VT15; VT15 contributes 245 additional unique IDs; there are zero VT14-only IDs.
- Neither donor contains duplicate task IDs.
- The three recovered VT14 copies are byte-identical (435,298 bytes; SHA-256 above).
- The 35 sovereign-module records have unique IDs `vt-2940`–`vt-2974` and do not overlap VT15.
- The verified union is **1,577 unique task IDs across 36 modules**: 1,542 VT15 + 35 sovereign-module records.

### Non-canonical lookalikes retained as historical sources

Do not confuse the canonical donors above with similarly named files:

- `ViewTube-Task-Index-Canonical-VT14-Analytics-Added.html`: 1,217 parsed tasks.
- `ViewTube-Task-Index-Canonical-VT15-Recovery-UI-Tasks-Added.html`: 1,297 parsed tasks.
- `ViewTube-Task-Index-Canonical-Merged-Latest-2026-08-28.html`: 1,297 parsed tasks; not the 1,577-task merged workspace.

These remain source candidates, not replacements for the verified VT14/VT15 pair.

## Reconstructed HTML workspace

- **Canonical recovery path:** `docs/recovery/task-index/ViewTube-Task-Index.html`
- **Modules:** 36
- **Task IDs:** 1,577 unique
- **File size:** 568,615 bytes
- **Git blob SHA (current):** `2808fbc6e2b7d3bd1d8d0071ded804470e1cbbc1`
- **Creation commit:** `53c4034d87c63b93d1fed682b7868d27415d0935`
- **Last label/provenance edit commit:** `ab7132871020c18d2050c9a4af3ace884a87e684`
- **Construction:** exact VT15 HTML donor + the 35 records from `sovereign-module-tasks.json`, appended as module `sovereign-master-system` / display number `36`.
- **Validation:** 36 modules, 1,577 rows, 1,577 unique IDs, no ID overlap between VT15 and the sovereign module; maximum ID `vt-2974`.

The HTML header now visibly labels the page as a recovery baseline, 1,577 task IDs / 36 modules, local-save-only, with Task Authority owning canonical status. This is a reconstructed recovery baseline and UI projection, not a recovered latest browser save, not proof of current live status, and not the canonical task mutation path. Donor `initialStatus` values remain defaults only. Task Authority remains the sole canonical lifecycle authority.

## Unresolved sources and boundaries

- The historical `ViewTube-Task-Index5.html` filename (without parentheses), claimed to contain 1,598 tasks, was not found in the inspected Library inventory/search. Its count remains unverified; do not combine it with the verified 1,577 union.
- The VT15 donor embeds `savedAt:null` and browser-local working state. It does not prove the current live browser state.
- The VT15 donor's embedded reference names `themotionvisual/ViewTubeBUILD/main`, which differs from the repository authorized for current writes, `ViewtubeConor/viewtube`. This does not establish the current canonical repository/writer.
- The earlier 1,567 figure is superseded by the verified 1,577-row union; the current Task Index Operating Guide and this provenance now agree.
- The path `artifacts/task-index/ViewTube-Task-Index.html` is not the canonical recovery path. Use `docs/recovery/task-index/ViewTube-Task-Index.html`.

## Git and handling

The repository's `docs/*` ignore rule may require a forced add when using a local Git checkout:

```bash
git add -f docs/recovery/task-index/ViewTube-Task-Index.html
```

The current recovery branch committed the file through the GitHub contents API. Do not use the reconstructed HTML to mutate canonical task lifecycle state. Resolve the current canonical repository, live saved state, and Task Authority-backed writer before any status or ID mutation.

