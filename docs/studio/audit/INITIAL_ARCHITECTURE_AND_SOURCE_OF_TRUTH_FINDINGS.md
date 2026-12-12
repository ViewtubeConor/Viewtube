# Studio Controls — Initial Architecture and Source-of-Truth Findings

**Audit branch:** `audit/studio-controls-system-complete-2026-12-11`  
**Inspected source branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Status:** Initial static source analysis; not a completed runtime or visual audit.

## Executive findings

The Studio Controls system has a recognizable layered architecture, but its governance data and rendered catalog are maintained through several separate representations. The strongest immediate finding is not that the taxonomy and TSX catalog should be merged into one file. It is that their responsibilities need to be made explicit and their synchronization should be generated or mechanically enforced.

The initial source analysis also found three public component exports that are not currently in either the required specimen list or the documented non-specimen exclusion list:

- `StudioLabeledDoubleSideToggle`
- `StudioBarToggleTooltip`
- `StudioTagEditorBox`

The existing `confirmed-catalog-coverage.mjs` script is designed to detect public exports that are neither tagged in the catalog nor explicitly excluded. Static set reconciliation predicts these three names will be reported as missing coverage. The script has not been executed in this audit environment, so this is a source-derived prediction, not a claimed test result.

## Baseline measurements

| Source | Size | Role |
|---|---:|---|
| `src/studio-ui/index.ts` | 11,266 bytes / 259 lines | Public Studio UI barrel; 129 value exports detected |
| `src/studio-ui/tokens.ts` | 15,276 bytes / 347 lines | Shared token and size definitions |
| `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx` | 245,836 bytes / 2,559 lines | Main catalog composition and rendered specimens |
| `src/components/studio-hub/confirmedCatalogTaxonomy.ts` | 19,737 bytes / 235 lines | Family metadata, inventory, required exports, exclusions, classifiers |
| `src/components/studio-hub/ConfirmedCatalogModules.tsx` | 1,761 bytes / 32 lines | Shared details/accordion wrappers |
| `src/components/studio-hub/ConfirmedCatalogChrome.tsx` | 3,245 bytes / 68 lines | Size selector and catalog-wide controls |
| `src/components/studio-hub/StudioConfirmedModuleLayoutBuilder.tsx` | 5,924 bytes / 90 lines | Catalog layout-builder composition |
| `src/styles/studio-control-entry.css` | 3,026 bytes / 63 lines | Ordered CSS entry point; 25 imported stylesheets |
| `scripts/audit/studio-primitive-registry.mjs` | Existing | TypeScript-compiler-API source registry analysis |
| `scripts/audit/confirmed-catalog-coverage.mjs` | 7,597 bytes | Barrel/specimen/taxonomy coverage check |

Taxonomy counts from the current source:
- 68 declared catalog module inventory titles.
- 99 required specimen exports.
- 29 documented non-specimen exclusions.
- 16 named family metadata entries (plus the special representatives/unsorted family IDs).

Catalog counts from source scanning:
- 101 unique `data-vt-library-component` names in the Direct Representatives block.
- 104 unique library component/module marker names across the catalog source.
- All 99 names in the required export list have a matching marker in the scanned catalog/specimen sources.
- Three public exports are neither required nor excluded (listed above).
- Three additional catalog marker names are variant/state identifiers rather than public barrel exports: `StudioDropdown-disabled`, `StudioChatComposerDock-toolbar`, and `StudioCollapsingSplitModule-compact`. These should be explicitly classified as variant/specimen identifiers in the inventory model.

Counts are static source measurements, not rendered-browser counts.

## Architecture map

```text
Studio consumers / Studio Hub / toolbox surfaces
                    |
                    v
          src/studio-ui/index.ts
             public export barrel
                    |
        +-----------+-------------------+
        |           |                   |
        v           v                   v
 primitives/     compositions/       recipes/
 components      layout/builders     reusable compositions
        |           |
        +-----------+
                    |
                    v
          src/studio-ui/tokens.ts
        shared size/token contracts
                    |
                    v
          src/styles/studio-control-entry.css
           25 ordered stylesheet imports
                    |
                    v
   system/core/split/fields/motion/parity/overrides/
   correction layers/family geometry/component sheets

Confirmed Primitive Library
                    |
                    v
 StudioHubConfirmedPrimitiveCatalog.tsx
       |            |              |
       v            v              v
 taxonomy      catalog chrome   specimen modules
 metadata      size controls    and specimen grids
       |
       v
 confirmed-catalog-coverage.mjs
 static synchronization/coverage checks

Shared composition registry:
StudioLayoutBuilder.tsx
  exports STUDIO_LAYOUT_BUILDER_ENTRIES
           |
           +----> StudioLayoutBuilder
           |
           +----> StudioConfirmedModuleLayoutBuilder
```

### Layer responsibilities

1. **Public API:** `src/studio-ui/index.ts` is the public export surface. It re-exports components from the primitives, compositions, recipes, and token modules.
2. **Primitive implementation:** `src/studio-ui/primitives/` contains the control implementations and their behavior.
3. **Compositions:** composition and recipe modules combine primitives into larger reusable UI patterns.
4. **Tokens and global contracts:** `src/studio-ui/tokens.ts` defines shared size and design tokens. Some global defaults and exception registries are also defined in the large `StudioControls.tsx` module; ownership boundaries need review.
5. **Styling:** `studio-control-entry.css` establishes the cascade order. A few component-owned stylesheets are imported directly by their components rather than through this entry point.
6. **Catalog metadata:** `confirmedCatalogTaxonomy.ts` defines family metadata, inventory titles, required exports, non-specimen exclusions, and classifier logic.
7. **Catalog rendering:** `StudioHubConfirmedPrimitiveCatalog.tsx` contains the actual catalog composition and rendered specimens. It imports the family metadata/order/classifier but does not consume `CONFIRMED_CATALOG_MODULE_INVENTORY` as runtime rendering data.
8. **Catalog chrome:** `ConfirmedCatalogChrome.tsx` owns the size selector, size-matrix toggle, and expand/collapse controls.
9. **Catalog wrappers:** `ConfirmedCatalogModules.tsx` provides the shared `ConfirmedFamilyModule`, `ConfirmedPrimitiveModule`, and `ConfirmedDefaultsModule` details wrappers.
10. **Coverage tooling:** `confirmed-catalog-coverage.mjs` compares the barrel, tagged specimen names, exclusions, inventory titles, and rendered titles using source-text matching. `studio-primitive-registry.mjs` uses the TypeScript compiler API for richer source analysis.

## Confirmed findings and required follow-up

### F-001 — Three public exports are not classified for catalog coverage

**Severity:** P1 catalog governance gap  
**Status:** Confirmed by static source reconciliation

The public barrel exports the following components at `src/studio-ui/index.ts:138–142`:

- `StudioLabeledDoubleSideToggle`
- `StudioBarToggleTooltip`
- `StudioTagEditorBox`

The taxonomy's required list begins at line 122 and its explicit non-specimen exclusions begin at line 152. None of the three names appears in either list. The catalog coverage script treats every public value export as requiring a specimen or a documented exclusion.

Recommended disposition:
- **StudioLabeledDoubleSideToggle:** Add a direct specimen. It has its own distinct labelled center segment and a component-level library marker. Do not treat it as interchangeable with the ordinary double-side toggle.
- **StudioBarToggleTooltip:** Decide whether to give it a standalone specimen showing both populated and empty-track forms, or explicitly classify it as a nested-only design with a dedicated parent specimen that exposes the tooltip states. It is a public component used by `StudioBarToggle`.
- **StudioTagEditorBox:** Add an independent container specimen, while retaining its nested representation inside `StudioTagInputEditor`. It has its own implementation, CSS, and library marker and is used as the container in the tag-input composition.

### F-002 — Taxonomy inventory and catalog rendering are separate manually maintained representations

**Severity:** P1 drift risk  
**Status:** Confirmed architecture observation

`CONFIRMED_CATALOG_MODULE_INVENTORY` in `confirmedCatalogTaxonomy.ts` declares 68 module titles. The catalog TSX separately contains the rendered JSX family/module structure. The TSX imports family metadata, family order, classification helpers, and combined-title validation, but does not use the module inventory as its runtime source for rendering.

The existing coverage script compares inventory titles to titles found in the catalog source. This is useful enforcement, but it is still a synchronization check between two separately authored lists. It does not make the inventory the single source of truth.

**Recommendation:** Keep taxonomy metadata and specimen rendering in separate files, but introduce a typed catalog manifest that owns stable module IDs, family IDs, titles, required component coverage, specimen source IDs, and variant/state coverage. Render family headings and validation from that manifest. Keep JSX specimen bodies in dedicated component files or catalog specimen modules. Avoid combining all content into one 250KB TSX file.

### F-003 — Existing audit tools overlap and are not fully unified

**Severity:** P2 maintainability risk  
**Status:** Confirmed tooling observation

Existing checks include:
- `scripts/audit/studio-primitive-registry.mjs` — TypeScript compiler API source/import/export/JSX specimen analysis.
- `scripts/audit/confirmed-catalog-coverage.mjs` — public barrel, specimen markers, exclusions, and module-title synchronization.
- `scripts/audit/studio-public-export-catalog-matrix.mjs` — separate public export/catalog matrix.
- `scripts/audit/studio-controls-system-audit.test.mjs` — a 425-line Node test suite of static token/CSS/control contracts.

The package exposes `audit:confirmed-catalog` and `audit:studio-primitive-registry`, plus multiple test commands. The `studio-controls-system-audit.test.mjs` filename is a test suite; no corresponding `studio-controls-system-audit.mjs` runner was found at the inspected path.

**Recommendation:** Build one shared parser-backed audit data layer and have focused checks consume it. Keep focused tests for individual contracts. Add a single documented aggregate audit command only after its output and failure semantics are defined. Avoid keeping two source parsers that can disagree.

### F-004 — CSS cascade is extensive and override-heavy; this is a review target, not yet a defect finding

**Severity:** P2 investigation priority  
**Status:** Confirmed static count; semantic conflicts not yet established

The active entry file imports 25 stylesheets. A raw token scan across those imported files counted approximately 651 `!important` declarations. Largest concentrations include:
- `studio-control-system.css`: 313
- `studio-control-recovery-overrides.css`: 131
- `studio-control-corrections-10-31.css`: 79
- `studio-control-fields.css`: 26
- `studio-control-requested-refinements-2026-12-09.css`: 23
- `studio-text-input.css`: 16
- `studio-beta-button-design.css`: 10
- `studio-split-icon-section.css`: 8

Repeated selector blocks also appear within some files, including:
- `studio-control-fields.css`: repeated textarea selectors.
- `studio-text-input.css`: a repeated focused-textarea selector.
- `studio-data-visual-module.css`: repeated module/header/title/controller-row selectors.
- `studio-control-requested-refinements-2026-12-09.css`: repeated menu and video-filter selectors.

A raw `!important` count is not proof of bad CSS. Some rules may be deliberate compatibility or state protections. The next pass must compare declarations, selector specificity, source order, active DOM matches, and computed styles before recommending removals.

### F-005 — The CSS entry point has a long chronological correction tail

**Severity:** P2 architectural review  
**Status:** Confirmed source observation

The 25-layer entry sequence includes base system/core/family layers followed by `distill`, `recovery-overrides`, `corrections-10-31`, `requested-refinements-2026-12-09`, and several final geometry/alignment sheets. Comments explicitly state that certain sheets must remain last to win the cascade.

This is understandable during recovery, but it creates a risk that fixes depend on import order rather than clear property ownership. The audit should map each selector/property to its canonical owner and identify whether chronological correction files can be folded into family-owned styles after regression tests exist.

### F-006 — Some style ownership is component-local rather than centralized

**Severity:** P2 ownership question  
**Status:** Confirmed source observation

Examples:
- `StudioBarToggleTooltip.tsx` imports `studio-bar-toggle-tooltip.css`.
- `StudioTagEditorBox.tsx` imports `studio-tag-editor-box.css`.
- `StudioLabeledDoubleSideToggle.tsx` imports `studio-labeled-double-side-toggle.css`.
- `StudioValueToggles.tsx` imports the main `studio-control-entry.css` and `studio-control-value-toggles.css`.

This may be appropriate for isolated components, but it means the full effective stylesheet graph is larger than the single entry file. The audit must distinguish global control styles, component-owned styles, catalog-only styles, and composition-only styles.

### F-007 — A shared composition registry is already working as a positive pattern

**Severity:** Informational / reuse opportunity  
**Status:** Confirmed source observation

`StudioLayoutBuilder.tsx` exports `STUDIO_LAYOUT_BUILDER_ENTRIES`. Both the production `StudioLayoutBuilder` and `StudioConfirmedModuleLayoutBuilder.tsx` consume this registry. The module builder constructs its component options and lookup map from the same entries.

This is a useful model for catalog governance: share data definitions where the semantics are truly identical, while keeping separate renderers and presentation components.

### F-008 — Global defaults and exception ownership are split across modules

**Severity:** P2 ownership question  
**Status:** Confirmed source observation

`STUDIO_COMPONENT_GLOBAL_DEFAULTS` and `STUDIO_CONTROL_GLOBAL_RULE_EXCEPTIONS` are declared in `StudioControls.tsx`, while the base token/size contracts are in `tokens.ts`. This mixes global policy/configuration with a large component implementation module.

**Recommendation:** Evaluate moving policy data into a dedicated, typed governance/tokens module. Do not move it blindly: trace imports, test contracts, circular-dependency risk, and whether these registries describe runtime tokens or documentation-only rules.

### F-009 — Component Grid and Layout Builder must remain distinct concepts

**Severity:** Informational  
**Status:** Confirmed source observation

`StudioComponentGrid`, `StudioComponentGridCell`, and `StudioComponentGridRow` are a layout primitive with configurable columns, rows, cell placement, and spans. `StudioLayoutBuilder` is an interactive composition tool that lets a user assemble a layout from production controls. `StudioConfirmedModuleLayoutBuilder` is a separate catalog composition that shares the layout-builder entries registry. These should not be collapsed into one family solely because all involve layout.

### F-010 — Potential visual-rule contradiction needs explicit reconciliation

**Severity:** P1 decision required if the rule remains active  
**Status:** Candidate conflict; verify current governing policy and exceptions

The current source contains component-specific black styling:
- `StudioTagEditorBox` documents a black stroke and its stylesheet declares a black border.
- `StudioBarToggleTooltip` documents black text.
- `StudioLabeledDoubleSideToggle` documents black text in its secondary center label.
- `StudioControls.tsx` documents global defaults and exceptions; `studio-control-system.css` also declares black focused field text and glyph stroke.

These treatments must be compared against the current VT 12 design rules and any explicit component exceptions. Do not assume every black declaration is invalid, and do not silently retain a component-level exception that contradicts the governing design contract.


### F-011 — Tag Input Editor attempts to set a marker that its container component overwrites

**Severity:** P2 specimen identity / audit reliability  
**Status:** Confirmed source-level prop-spread conflict; runtime DOM verification pending

`StudioTagInputEditor.tsx` passes `data-vt-library-component="StudioTagInputEditor"` to `StudioTagEditorBox` (line 82). `StudioTagEditorBox.tsx` spreads the remaining HTML attributes first and then writes its own fixed `data-vt-library-component="StudioTagEditorBox"` attribute (line 21). React therefore receives both props with the same key and the container's explicit value wins.

The result is that the component-level attempt to identify the composed `StudioTagInputEditor` as a library specimen is overridden by the building block's own marker. The catalog currently has a separate representative wrapper, but the component's own marker contract is misleading and a source scanner that reads JSX attributes without resolving component prop precedence may report coverage that does not match the rendered DOM.

**Recommendation:** Preserve both identities without competing for one attribute. For example, keep `StudioTagEditorBox` on the outer container and put a `StudioTagInputEditor` marker on an inner composition-owned wrapper, or introduce a documented multi-identity marker contract and teach the audit tooling to parse it. Add a DOM-level test that asserts both identities are discoverable after render.


## Next audit actions

1. Add the three unclassified public exports to the catalog coverage decision process and build appropriate specimens or documented nested-only exclusions.
2. Build a stable manifest schema and reconcile it with the 68 module inventory titles, 99 required exports, 29 exclusions, and 101 direct representative names.
3. Inspect every component-owned stylesheet in addition to the 25 entry imports.
4. Build a selector/property ownership report; identify repeated selectors across files and compute specificity/source-order conflicts.
5. Trace the 651 `!important` declarations to live elements and classify each as necessary, redundant, compensating, or conflicting.
6. Reconcile the registry, coverage, matrix, and system-contract test tooling into a single evidence model.
7. Inspect the actual catalog in desktop/mobile browser renders before modifying specimens or cascade order.

## Source references

- [Public Studio barrel](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/studio-ui/index.ts)
- [Confirmed catalog taxonomy](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/components/studio-hub/confirmedCatalogTaxonomy.ts)
- [Confirmed primitive catalog](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx)
- [Confirmed catalog modules](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/components/studio-hub/ConfirmedCatalogModules.tsx)
- [Confirmed catalog chrome](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/components/studio-hub/ConfirmedCatalogChrome.tsx)
- [Confirmed catalog coverage audit](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/scripts/audit/confirmed-catalog-coverage.mjs)
- [Studio primitive registry audit](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/scripts/audit/studio-primitive-registry.mjs)
- [Studio layout builder](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/studio-ui/primitives/StudioLayoutBuilder.tsx)
- [Confirmed module layout builder](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/components/studio-hub/StudioConfirmedModuleLayoutBuilder.tsx)
- [Studio control CSS entry](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/styles/studio-control-entry.css)
- [Tag editor box](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/studio-ui/primitives/StudioTagEditorBox.tsx)
- [Bar toggle tooltip](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/studio-ui/primitives/StudioBarToggleTooltip.tsx)
- [Labeled double-side toggle](https://github.com/ViewtubeConor/Viewtube/blob/fix/studio-controls-regression-recovery-2026-10-31/src/studio-ui/primitives/StudioLabeledDoubleSideToggle.tsx)

---
**Verification limitation:** Repository source was inspected through GitHub file reads. No local checkout, package installation, test execution, browser session, computed-style inspection, or runtime profiling was available during this pass. Findings above are limited accordingly.
