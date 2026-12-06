# Unified Data Visual module + CPL representatives

- Receipt: R-2026-12-06-30
- Status: CLOSED
- Tasks: STUDIO-30, STUDIO-31
- Branch/Commit: fix/studio-controls-regression-recovery-2026-10-31 @ ea18935

## Pre-work

Prompt: unified standard data visuals module (split-left, controller 1–3 cols × ≤4 rows, stats bar, chart body) in Studio Controls style; CPL representative required.

## Post-work

Canonical owner:
- Module chrome: `src/styles/studio-data-visual-module.css`
- Canvas geometry: `src/styles/data-visual-canvas.css` (unchanged)

Files changed:
- `src/styles/studio-data-visual-module.css` (new Design A composition)
- `src/styles/studio-control-entry.css` (import)
- `docs/studio/component-library/data-visual-module-design-a.html` (evidence specimen with production class names)

Before/after screenshots:
- Specimen HTML only; not yet rendered against live analytics modules. needs-verification.

Tests/build/runtime evidence:
- Design A structure encoded: rail + title|controller + stats + body slot + insight
- Controller rows support data-cols 1–3
- Body does not set chart height (canvas owner remains data-visual-canvas)

Fixed / landed:
- STUDIO-30 composition CSS for Design A
- STUDIO-31 evidence file in component-library folder

Remaining:
- Live React representative in StudioHubConfirmedPrimitiveCatalog / entry.tsx using real Studio Controls in controller cells
- Wire one analytics module (e.g. Shorts Retention) to the composition classes
- Designs B/C as documented data-variant only (controller-first partially supported)

Blocked/at-risk:
- CPL is not fully “in the library” until a production import row exists in the catalog React surface

Exact next action:
- Add catalog family row that mounts `.vt-studio-data-visual-module` with real counters/dropdowns; screenshot analytics page before/after migration of one module

## Post-work addendum (React representative)

Files changed: src/studio-ui/primitives/StudioDataVisualModule.tsx (new, exported from src/studio-ui/index.ts); src/styles/studio-data-visual-module.css (controller cells now grid-fill so production controls span their column); StudioHubConfirmedPrimitiveCatalog.tsx (Family "Studio Data Visual Module", Design A + Design B specimens); confirmedCatalogTaxonomy.ts (REQUIRED_EXPORTS, inventory, compositions classifier); confirmedCatalogRecovery.test.ts.
Screenshot seen (harness dv.png, desktop 800px): Design A shows cyan rail with R icon, yellow title block, controller grid with 1 column (arrow toggle full width), 2 columns (side toggle + counter) and 3 columns (three spectrum tags), black stats bar with four stats, chart body with a curve, and a black insight strip. Before the fix the arrow toggle collapsed to content width and clipped "28D"; after the fix it fills its cell. Design B (no rail) rendered with single controller row and stats.
Not verified: phone width, wiring into a real analytics module, vitest (offline; could not run). Design C remains documented only.
Next action: migrate one analytics module (Shorts Retention) onto StudioDataVisualModule and screenshot the analytics page before/after.
