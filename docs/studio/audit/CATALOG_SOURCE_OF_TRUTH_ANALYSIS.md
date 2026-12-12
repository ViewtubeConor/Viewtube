# Confirmed Catalog and Taxonomy — Initial Source-of-Truth Analysis

**Status:** Initial source inspection; not a final architecture decision  
**Baseline:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Audit branch:** `audit/studio-controls-system-complete-2026-12-11`

## Executive finding

The taxonomy and catalog TSX are complementary, not duplicate implementations that can safely be merged wholesale. The taxonomy holds metadata and classification policy; the TSX holds the rendered specimens and interactive catalog composition.

However, the current arrangement contains several manually synchronized inventories and exception lists. The taxonomy exports catalog metadata, but the catalog component does not appear to use the module inventory or required-export list to generate its specimen UI. The actual rendered modules and Direct Representatives remain authored as JSX. This creates a drift risk and means the two files are not a single executable source of truth.

The best direction to investigate is a normalized, typed catalog manifest that owns stable IDs, family membership, display titles, required exports, coverage disposition, and variant metadata, while dedicated React specimen components remain in TSX modules. Do not move all JSX into the taxonomy file or make a giant data-only file responsible for rendering.

## Verified baseline facts

### Taxonomy structure

`src/components/studio-hub/confirmedCatalogTaxonomy.ts` currently contains:

- 16 family metadata entries.
- 68 module-inventory records when the Direct Representatives record is counted; 67 non-representative module records.
- 99 required-export string entries.
- 29 named non-specimen exception entries.
- Family-order metadata and a title/component-name classifier.
- A list of allowed combined module-title patterns.

These counts are source-text inventory counts from the audited branch and should be rechecked with an AST-based extractor before being used as permanent acceptance criteria.

### Catalog TSX structure

`src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`:

- Imports and renders the specimen components and catalog families.
- Imports family ordering, family metadata, title classification, and combined-title policy from the taxonomy.
- Re-exports `CONFIRMED_CATALOG_MODULE_INVENTORY` and `CONFIRMED_CATALOG_REQUIRED_EXPORTS`.
- Does not import/use those two arrays to generate its specimen JSX; their appearance in this file is in the re-export declaration.
- Does not import or reference `CONFIRMED_CATALOG_NON_SPECIMEN_EXPORTS`.
- Contains the actual Direct Representatives block and many dedicated `Family` specimen definitions.

This means the inventory list is not currently the rendering engine for the catalog. It is metadata consumed by other code/tests and re-exported through the catalog module.

### Coverage tooling

The repository has multiple overlapping checks:

- `scripts/audit/confirmed-catalog-coverage.mjs` reads the taxonomy, barrel, catalog and specimen files; it checks public exports, tagged specimens, required exports, non-specimen exceptions, and module titles.
- `scripts/audit/studio-primitive-registry.mjs` uses the TypeScript compiler API to inspect imports, exports, JSX tags, specimen markers, consumers, and unresolved local imports.
- `scripts/audit/studio-public-export-catalog-matrix.mjs` uses regular expressions to compare public exports and catalog JSX.
- `scripts/audit/studio-public-export-catalog-matrix.test.mjs` tests the regex parser and representative coverage.
- `scripts/audit/studio-controls-system-audit.test.mjs` checks detailed tokens and CSS contracts; despite the name, it is not a complete system-audit runner. The corresponding `studio-controls-system-audit.mjs` file was not present at the checked path.
- Package scripts expose these checks separately, and the full `test:studio-controls` script chains a large number of tests and audits.

The audit should compare these tools for coverage overlap, false positives, false negatives, and unique responsibilities before replacing or combining them.

## Confirmed catalog coverage gaps to investigate

### A. StudioTagEditorBox — public export with no catalog entry

Evidence:

- Publicly exported from `src/studio-ui/index.ts`.
- Implemented in `src/studio-ui/primitives/StudioTagEditorBox.tsx`.
- Has its own CSS in `src/styles/studio-tag-editor-box.css`.
- Adds `data-vt-library-component="StudioTagEditorBox"` to its rendered root.
- Does not appear in `CONFIRMED_CATALOG_REQUIRED_EXPORTS`.
- The Confirmed Primitive Catalog TSX does not import or reference it.
- The current base revision imports and renders `StudioTagEditorBox` as the outer container of `StudioTagInputEditor`; the latter passes a `data-vt-library-component="StudioTagInputEditor"` prop to the box, but the box's own hard-coded `data-vt-library-component="StudioTagEditorBox"` is applied after the spread props and overrides that marker. The active catalog separately wraps Tag Input Editor specimens in an outer `StudioTagInputEditor` marker, so catalog coverage exists for the composition even though its own runtime root marker is owned by the box.

**Initial classification:** Confirmed public-export/catalog coverage gap for the standalone container specimen, unless a deliberate nested-only disposition is approved and documented. It is now used as the outer building block of `StudioTagInputEditor`, but that composite specimen does not replace an independent view of the container's own size tiers, empty/populated layouts, and container-specific styling. Also investigate the marker override: the box currently overwrites the Tag Input Editor marker passed through its props.

### B. StudioBarToggleTooltip — public export and nested visual design

Evidence:

- Publicly exported from `src/studio-ui/index.ts`.
- Implemented in `src/studio-ui/primitives/StudioBarToggleTooltip.tsx`.
- Has its own CSS in `src/styles/studio-bar-toggle-tooltip.css`.
- Imported by `src/studio-ui/primitives/StudioValueToggles.tsx`.
- Rendered inside `StudioBarToggle` for the active bar cell, or in the empty-track state.
- Not listed in `CONFIRMED_CATALOG_REQUIRED_EXPORTS`.
- Not imported directly or given its own library specimen marker in the catalog TSX.
- The Bar Toggle catalog specimens exercise the parent component, but the tooltip's visibility is conditional on the control's interaction/state.

**Initial classification:** Nested standalone visual design with indirect parent coverage but no explicit independent specimen/variant coverage. Decide whether it needs its own specimen row, a documented nested-design record under Bar Toggle, or both. Do not treat its mere presence in the parent's implementation as proof that its visual states are verified.

## Architecture recommendation to validate

1. Keep rendered specimen implementations in React/TSX.
2. Introduce one typed catalog manifest with stable IDs, family IDs, titles, component references, required variants, and specimen coverage policy.
3. Derive the family navigation and module inventory from that manifest where feasible.
4. Derive required-export coverage and explicit non-specimen dispositions from the same manifest or a tightly coupled policy object.
5. Keep component implementation and CSS ownership in their source modules.
6. Generate Markdown/HTML audit views from the manifest rather than maintaining a second static design list.
7. Add AST-based checks that compare actual exports, JSX component references, library markers, manifest records, and non-specimen exceptions.
8. Preserve direct primitive representatives as a deliberate separate view, but generate its grouping/coverage metadata from the canonical manifest.

## Decisions deliberately deferred

- Whether `StudioTagEditorBox` should be added to the catalog as a separate family item or as a nested design in the Tag Editor family.
- Whether `StudioBarToggleTooltip` needs a separate always-visible specimen, an interactive parent specimen, or both.
- Whether `CONFIRMED_CATALOG_MODULE_INVENTORY` should be the canonical module manifest or be replaced by a richer typed schema.
- Whether the public export list should include internal helpers and compatibility aliases in a separate disposition model.
- Whether the existing regex matrix should be retained as a lightweight smoke check or retired after AST-based coverage reaches parity.

## Required next steps

1. Parse the full public barrel and all re-export chains, including aliases and type-only exports.
2. Build an AST-based inventory of all source-defined components, hooks, tokens, stylesheets, and specimen markers.
3. Map all consumers of `StudioTagEditorBox` and `StudioBarToggleTooltip`.
4. Compare every taxonomy record with actual catalog JSX, specimen markers, and generated library output.
5. Reconcile all existing audit scripts/tests and identify one shared evidence model.
6. Produce an architecture decision record before any catalog consolidation.
