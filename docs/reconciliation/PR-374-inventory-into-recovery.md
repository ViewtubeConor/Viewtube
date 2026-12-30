# PR #374 Reconciliation Map — main → recovery

**Date:** 2026-12-30  
**Reconcile branch:** `reconcile/main-studio-hub-inventory-into-recovery-2026-12-30`  
**Source PR:** https://github.com/ViewtubeConor/Viewtube/pull/374  
**Head (main):** `8dbe1654a6cd25fb64d0e3506137fe8c9e4da62b`  
**Base (recovery):** `9ed3403877c1bba738d5495117d963226e4443bf`  
**Strategy:** Recovery remains the integration mainline. Cherry-pick / port high-value additive work from main. Prefer recovery on all StudioControls primitives, tokens, CSS ownership, and long-running compositions.

## Divergence
- main is ~65 commits ahead of the merge-base
- recovery is ~1059 commits ahead of the merge-base
- Direct merge of PR #374 is dirty and not rebaseable

## File decisions (27 files from PR)

| Path | Decision | Rationale |
|------|----------|-----------|
| `docs/design-labs/beta-button-position-easing-lab.html` | **TAKE MAIN** (new) | Useful motion lab; no recovery counterpart |
| `scripts/audit/beta-button-position-easing-lab.test.mjs` | **TAKE MAIN** (new) | Pairs with the lab |
| `scripts/audit/studio-hub-component-import-inventory.mjs` | **TAKE MAIN** (upgrade) | Main is ~5× larger / more complete analyzer; recovery had an earlier stub |
| `scripts/audit/studio-hub-component-import-inventory.test.mjs` | **TAKE MAIN** (upgrade) | Expanded test suite matching the richer analyzer |
| `scripts/audit/studio-hub-primitive-usage-report.mjs` | **TAKE MAIN** (new) | New governance tooling |
| `scripts/audit/studio-hub-primitive-usage-report.test.mjs` | **TAKE MAIN** (new) | — |
| `src/studio-ui/primitives/StudioScriptAssemblyModule.tsx` | **KEEP RECOVERY** | Identical content already present |
| `src/studio-ui/primitives/StudioScriptAssemblyModule.test.tsx` | **KEEP RECOVERY** | Recovery version present; review later if main has unique assertions |
| `src/styles/studio-script-assembly-module.css` | **KEEP RECOVERY** | Recovery is longer / more complete token integration |
| `src/components/studio-hub/StudioScriptAssemblyModuleCatalogSpecimen.tsx` | **KEEP RECOVERY** | Identical |
| `src/studio-ui/index.ts` | **KEEP RECOVERY** | Recovery has more exports; confirm ScriptAssemblyModule is exported |
| `src/components/studio-hub/confirmedCatalogTaxonomy.ts` | **KEEP RECOVERY** | Recovery larger; confirm taxonomy entry exists |
| `src/features/script-architect/scriptProjectHandoff.ts` | **MERGE LATER** | Both sides evolved; surgical port of any unique main helpers after review |
| `src/features/script-architect/scriptProjectHandoff.test.ts` | **TAKE MAIN** (new) | No recovery counterpart |
| `.github/workflows/release-gates.yml` | **PORT STEPS** | Add the four Studio Hub inventory / primitive-usage steps; keep recovery gate structure |
| `package.json` | **ADD SCRIPTS** | Add the five missing audit/test scripts from main |
| Remaining ScriptArchitect / AppRoutes / engine / CSS entry files | **REVIEW LATER** | Small wiring; port only if still meaningful under recovery architecture |

## Phase status
- [x] Phase 0 — Branch created + this inventory
- [ ] Phase 1 — Port additive tooling + labs + upgraded inventory analyzer
- [ ] Phase 2 — CI + package.json scripts
- [ ] Phase 3 — Script Architect handoff careful merge
- [ ] Phase 4 — Remaining small wiring
- [ ] Phase 5 — Validation
- [ ] Phase 6 — Open reconcile PR → recovery

## Notes
- Do not merge original PR #374 into recovery.
- After this reconcile lands, close #374 with a pointer to the new PR.
