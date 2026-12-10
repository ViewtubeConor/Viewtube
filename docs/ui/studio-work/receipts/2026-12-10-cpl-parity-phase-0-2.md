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
