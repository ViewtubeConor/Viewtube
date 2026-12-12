# Studio Controls Audit — Phase 1 Source Findings

**Baseline:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Audit branch:** `audit/studio-controls-system-complete-2026-12-11`  
**Scope of this report:** Source-level inspection of the Confirmed Primitive Library catalog, taxonomy, public Studio barrel, tag-editor composition, bar-toggle tooltip, component grid, and existing coverage/test scripts.

This is a source audit only. No browser-rendered parity, build, typecheck, or test-run result is claimed here.

## Executive findings

1. **The current catalog coverage gate does not explicitly require every nested visual building block to have its own specimen.** It verifies public exports and tagged catalog names, but the tag-editor box is nested under the tag-editor composition and its marker is overridden by the parent composition. The bar-toggle tooltip is imported and rendered by the bar-toggle implementation but has no standalone specimen in the Confirmed catalog.
2. **The tooltip and tag-editor box are distinct design elements, not redundant copies of the parent controls.** The tooltip is an anchored feedback overlay; the box is a container/surface primitive. Both deserve explicit inventory classification and independent visual coverage if they are intended to be part of the design library.
3. **The component grid is already represented, but the coverage is too narrow to certify its full design contract.** The catalog has a grid/cell/row composition specimen and a separate row helper specimen. The current source snippets do not establish full coverage for column counts, row counts, gaps, placement, spans, responsive behavior, or all size variants.
4. **The two layout builders are intentionally different compositions.** `StudioLayoutBuilder` is a production composition builder; `StudioConfirmedModuleLayoutBuilder` is a library/module layout composition. They should remain distinct unless a behavior-level comparison proves otherwise.
5. **Existing audit scripts overlap but are not identical.** The TypeScript/PostCSS registry scanner is richer than the regex-oriented public-export/catalog matrix. The next consolidation step should make them consume a shared parser-backed report rather than replace one with the other blindly.

## Confirmed evidence

### Finding SC-AUD-001 — Bar-toggle tooltip lacks an independent catalog specimen

**Status:** Confirmed source-level coverage gap  
**Severity:** P2  
**Files:**
- `src/studio-ui/primitives/StudioBarToggleTooltip.tsx`
- `src/studio-ui/primitives/StudioValueToggles.tsx`
- `src/styles/studio-bar-toggle-tooltip.css`
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`
- `src/components/studio-hub/confirmedCatalogTaxonomy.ts`

**Evidence:**
- `StudioBarToggleTooltip.tsx` defines a standalone exported React component with its own props (`value`, `suffix`, `empty`, `className`), its own CSS import, and the marker `data-vt-library-component="StudioBarToggleTooltip"`.
- `StudioValueToggles.tsx` imports and renders this component as part of the bar-toggle behavior.
- The Confirmed catalog source contains no `<StudioBarToggleTooltip ... />` specimen and no `data-vt-library-component="StudioBarToggleTooltip"` row.
- The taxonomy references the symbol, but the catalog does not render an independent specimen.

**Interpretation:** The tooltip is an independent visual subprimitive used by a larger control. Its runtime integration is not a substitute for a stable library specimen. The catalog should show at least the normal filled-cell state and the empty-track state, with a documented anchor context.

**Action:**
1. Add a dedicated tooltip specimen module/section or a clearly labeled subprimitive specimen in the existing bar-toggle family.
2. Show both `empty=false` and `empty=true`, including the bubble, spout, anchor, clipping boundary, and representative bar track.
3. Add a coverage assertion that the public tooltip export is represented independently.
4. Add a focused component test for numeric rounding, suffix, empty modifier, and accessibility-hidden behavior.
5. Add browser verification for clipping, stacking, positioning, and responsive anchor behavior.

### Finding SC-AUD-002 — Tag-editor container box is hidden inside the composition specimen

**Status:** Confirmed source-level nested-design coverage gap  
**Severity:** P2  
**Files:**
- `src/studio-ui/primitives/StudioTagEditorBox.tsx`
- `src/studio-ui/primitives/StudioTagInputEditor.tsx`
- `src/styles/studio-tag-editor-box.css`
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`
- `src/components/studio-hub/confirmedCatalogTaxonomy.ts`

**Evidence:**
- `StudioTagEditorBox.tsx` defines a standalone forward-ref component with its own size prop, class contract, root control marker, library-component marker, and dedicated CSS.
- `StudioTagInputEditor.tsx` composes the box with text input, add button, and closeable/spectrum tag list.
- The parent passes `data-vt-library-component="StudioTagInputEditor"` to the box, overriding the box's standalone default marker. Thus the rendered composition is correctly identified as the editor, but the nested box is not independently discoverable in the DOM specimen inventory.
- The Confirmed catalog has Tag Input Editor variants across five closeable size tiers and two spectrum sizes, but no independent `StudioTagEditorBox` specimen.
- A focused `StudioTagEditorBox.test.tsx` exists, so the component has some unit-level coverage; this does not replace visual library coverage.

**Interpretation:** The box is not redundant with the editor. It owns the container surface: border, radius, fill, padding, minimum height, flex behavior, and size-tier geometry. The editor owns tag-entry behavior and composition. These are separate design responsibilities.

**Action:**
1. Add a direct `StudioTagEditorBox` specimen showing the empty container and a populated container.
2. Show its supported size tiers and document which properties belong to the box versus the editor composition.
3. Preserve the parent editor's marker when nested; do not change its marker behavior merely to make the inner box visible.
4. Add a dedicated specimen wrapper/marker for the nested box if the probe needs to inspect it without changing production DOM semantics.
5. Add coverage checks for both the editor composition and its box primitive.

### Finding SC-AUD-003 — Component Grid is represented but its full contract is not demonstrated

**Status:** Confirmed partial coverage; completeness unverified  
**Severity:** P2  
**Files:**
- `src/studio-ui/primitives/StudioComponentGrid.tsx`
- `src/styles/studio-component-grid.css`
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`
- `src/components/studio-hub/confirmedCatalogTaxonomy.ts`

**Evidence:**
- The catalog imports `StudioComponentGrid`, `StudioComponentGridCell`, and `StudioComponentGridRow`.
- The Direct Representatives section includes a two-column/two-row grid composition containing a cell and row.
- The Component Grid family includes a grid specimen and a separate row-helper specimen.
- The taxonomy identifies the grid family and describes supported grid behavior, but the current specimen sample is not evidence that all combinations are represented.

**Action:**
1. Extract the actual prop/type contract from `StudioComponentGrid.tsx`.
2. Build a coverage matrix for columns, rows, gap, radius, cell placement, row span, column span, size, and responsive behavior.
3. Add specimens for boundary values and meaningful composition patterns, not every mathematically possible combination.
4. Add browser checks for overflow, row/cell sizing, and narrow viewport behavior.
5. Keep the grid, cell, and row as separately classified elements while documenting their composition relationship.

### Finding SC-AUD-004 — Layout Builder and Confirmed Module Layout Builder must remain separately classified

**Status:** Confirmed distinct source/catalog responsibilities  
**Severity:** Informational  
**Files:**
- `src/studio-ui/primitives/StudioLayoutBuilder.tsx`
- `src/components/studio-hub/StudioConfirmedModuleLayoutBuilder.tsx`
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`

**Evidence:**
- Both have separate catalog specimens and separate source files.
- The production Layout Builder composes production controls into user-configurable rows/columns.
- The Confirmed Module Layout Builder is a library-side composition tool with its own source and styles.
- The catalog describes the production builder as layout-only and the confirmed builder as a module layout composition.

**Action:** Retain both as distinct compositions. Compare their data models and shared layout mechanics for possible low-level utility reuse, but do not merge their user-facing components or semantics.

### Finding SC-AUD-005 — Existing registry and coverage tools need a shared evidence model

**Status:** Confirmed architecture opportunity  
**Severity:** P2  
**Files:**
- `scripts/audit/studio-primitive-registry.mjs`
- `scripts/audit/confirmed-catalog-coverage.mjs`
- `scripts/audit/studio-public-export-catalog-matrix.mjs`
- `scripts/audit/studio-controls-system-audit.test.mjs`
- `scripts/audit/studio-control-css-ownership.test.mjs`

**Evidence:**
- `studio-primitive-registry.mjs` parses TS/TSX with the TypeScript compiler API and CSS with PostCSS. It builds export, import, consumer, specimen, stylesheet, and selector/property overlap reports.
- `confirmed-catalog-coverage.mjs` independently extracts public exports, specimen markers, taxonomy entries, family titles, retired symbols, and representative rows using source-text matching.
- `studio-public-export-catalog-matrix.mjs` is another source-text mapping tool.
- Existing tests already enforce a substantial set of CSS, token, layout, and catalog contracts, but they are distributed across many scripts and test files.

**Action:**
1. Keep the TypeScript/PostCSS parser as the preferred extraction layer.
2. Extract shared JSON facts for public exports, implementation paths, specimen markers, catalog family membership, CSS ownership, and dependencies.
3. Make coverage and matrix checks consume that shared report.
4. Retain narrow unit tests for specific contracts; avoid one giant brittle snapshot test.
5. Add a separate nested-design coverage policy so an internal subprimitive can be required for a specimen without incorrectly requiring every internal helper to become a public export.

## Catalog coverage policy recommendation

Classify each visual element into one of these explicit categories:

- **Direct primitive:** independently reusable visual/control component; requires its own direct specimen.
- **Nested primitive:** independent visual building block used inside a composition; requires an independently inspectable specimen or a documented parent specimen that exposes it distinctly.
- **Composition:** combines multiple primitives into a larger functional design; requires a composition specimen.
- **Variant/state:** meaningful alternate appearance or interaction state; requires coverage within its owning primitive/composition.
- **Layout helper:** arranges existing controls without owning their visual anatomy; requires a layout specimen and boundary-case coverage.
- **Internal implementation detail:** not a library design; no independent specimen unless needed for debugging or visual verification.

This policy resolves the current ambiguity: the tooltip is a nested primitive with independent visual behavior; the tag editor box is a nested surface primitive; the tag input editor is a composition; grid/cell/row are layout helpers/elements; the two layout builders are distinct compositions.

## Next audit actions

1. Extract full TS prop contracts for the grid and both layout builders.
2. Parse the complete CSS import graph and classify duplicate selector/property pairs by selector specificity, media context, layer, and load order.
3. Compare all five audit/test scripts and identify overlapping extraction logic.
4. Expand the component inventory to include local nested primitives that are not public barrel exports.
5. Add tests for tooltip and tag-editor-box specimen coverage before changing the catalog.
6. Reconcile the design register and task index with these findings.
7. Run the focused test suite and browser checks in a real repository checkout; this report does not claim those runs have occurred.
