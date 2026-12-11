# CPL parity phases 0-2 groundwork

- Receipt: R-2026-12-10-01
- Status: OPEN
- Tasks: STUDIO-22, STUDIO-37, STUDIO-43, STUDIO-44 (advance only; none closed here)
- Branch: agent/studio-controls-cpl-parity-phase-0-2-2026-12-10
- Base: fix/studio-controls-regression-recovery-2026-10-31 @ 8be5415ffa51ee8c67329babd1f5b71fbd4acad6

## Pre-work
Prompt (verbatim): "Complete phase is 0. 1 and 2. Add all the documentation and plans and tests under the Studio Controls domain."

Target: Phase 0 baseline and probe, Phase 1 decisions register, Phase 2 specimen registry.
Authorities read: docs/domains/STUDIO_CONTROLS.md, docs/ui/studio-work/README.md, src/studio-ui/index.ts, confirmedCatalogTaxonomy.ts, tasks/studio-controls-audit/plan.md, receipts 2026-12-09-cpl-accuracy-and-task-closeout.md.

## Done in this commit
- Plan, divergence audit, decisions register (docs/domains/studio-controls/).
- Probe script scripts/audit/cpl-parity-probe.mjs (written, NOT yet run).
- Static checks scripts/audit/cpl-parity-static.test.mjs (written, NOT yet run).

## Not done
- Phase 0 execution: no build, tsc, tests, probe run or screenshots (no checkout or browser in this session).
- Phase 1: all decisions open.
- Phase 2: `confirmedSpecimenRegistry.ts` and the CPL migration are not written. The 185 KB catalog was not edited remotely because it cannot be built or tested here.

## Next action
Run the probe and the static test locally, attach the matrix and screenshots, then close D1-D7 and start Phase 2 by family.

## Phase 0 execution addendum - measured-tier matching

- Execution commit under review: `dbf2decb219d91db18c86b0a776c244fe6170c0b` (PR #38 head).
- Follow-up branch: `fix/cpl-parity-measured-tier-matching-2026-12-10`.
- Route: `/development`, confirmed track `data-vt-library-track="confirmed"`.
- Pairing key: `data-vt-library-component` + the measured control's computed CSS height. Authored `data-size` / level attributes are no longer used as the tier key.
- Measurement: component-specific semantic target first, explicit control marker second. Wrapper fallbacks are retained as `UNVERIFIED_TARGET`, never counted as parity.
- Collapsed `details` groups are expanded before measuring.
- Static tests: 9 passed, 0 failed (`node --test scripts/audit/cpl-parity-static.test.mjs`).
- Browser probe: passed at 1280px and 390px.

| Viewport | Representatives | Modules | Match | Missing module tier | Module-only tier | Unverified target | Mismatched target | Divergent |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1280px | 110 | 270 | 69 | 20 | 183 | 35 | 2 | 1 |
| 390px | 112 | 275 | 64 | 26 | 190 | 38 | 3 | 1 |

### Interpretation

- `MISSING_IN_REPRESENTATIVES` rows are additional module tiers not demonstrated in Representatives; they are coverage information, not automatic defects.
- `MISSING_IN_MODULES` rows mean no module specimen was found at that exact measured tier. Some are genuine coverage gaps; others are composite/module specimens whose overall height is not a control-size tier. They remain unclassified until target mapping is reviewed.
- `UNVERIFIED_TARGET` rows have no semantic target or explicit control marker and are excluded from parity claims.
- `MISMATCHED_TARGET` rows have different semantic targets at the same component/tier and are excluded from style-drift claims.
- The only like-for-like computed-style divergence remaining at both viewport sizes is `StudioUploadFrame` at the measured 653.6px desktop tier / 171px mobile tier. Its border width, radius, font weight and outline differ. This is a review candidate, not an authorized CSS change.
- No production CSS or primitive implementation was changed. No screenshot certification was performed.

Matrix summary: `docs/ui/studio-work/receipts/2026-12-10-cpl-parity-matrix-summary.json`. The full raw browser matrix was retained in the isolated audit workspace; the checked-in summary preserves status counts, remaining divergences, target mismatches and representative-tier gaps.

### Next

Review the single `StudioUploadFrame` divergence and improve semantic target mappings for the 35/38 unverified specimens. Only after that should remaining missing-tier rows be classified as intentional variants or actual coverage gaps. Phase 2 import-first implementation remains separate.
