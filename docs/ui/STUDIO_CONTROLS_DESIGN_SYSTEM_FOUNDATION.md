# Studio Controls Design System Foundation

**Production Date:** 2026-12-28  
**Last Edited:** 2026-12-28  
**Class:** SPECIFICATION  
**Status:** DRAFT — source reconciliation required  
**Concern:** studio-controls-design-system-foundation  
**Owner:** Studio Controls  
**Registry ID:** DOC-SPEC-STUDIO-CONTROLS-DESIGN-SYSTEM-FOUNDATION  
**Last Audited Main SHA:** null  
**Supersedes:** None  
**Related Authorities:** docs/domains/STUDIO_CONTROLS.md; docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md; docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md; docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md; docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md; docs/ui/STUDIO_DESIGN_INTELLIGENCE_AND_PRIMITIVE_REGISTRY.md; docs/ui/studio-work/README.md; docs/governance/DOCUMENTATION.md

> **Draft purpose.** This is the first consolidated design-system specification for the Studio Controls Intelligence work. It follows the agreed order: global defaults → size tiers → family exceptions → tool/unique designs → elements, primitives, components and compositions. It is a subordinate specification under the existing Studio Controls Domain Authority. It does not silently replace or compete with the current domain authority, token source, hierarchy, defaults index, Component Library workbook, or documentation registry.

> **Important audit boundary.** This document records intended contracts, source-backed implementation facts, and unresolved drift separately. A rule stated as a target is not proof that production code already implements it. The inspected repository ref was `fix/studio-controls-regression-recovery-2026-10-31`, which the repository metadata identifies as the default branch at the time of this audit.

---

## 0.1 Full-tree audit update — 2026-12-28

The recursive Git tree for `fix/studio-controls-regression-recovery-2026-10-31` was fetched successfully (tree SHA `16e8dc5500a632bf9f2f3a3991cdac4fbfa0ddd`; 4,514 tracked files; 904 under `docs/`; tree response not truncated). The scoped inventory includes:

- 39 files under `docs/domains/studio-controls/`, including the Creative Designer skill, System DNA, building blocks, creative moves, variant/output protocols, HTML libraries/specimens, integration plan, taxonomy, source audits and preservation registers.
- 87 matching Studio/design/component/primitive/token documents and work records under `docs/ui/`, including the active authoring guide, hierarchy, global defaults/exception index, component-library authority, design reference map, primitive registry and work receipts.
- 51 files matched the Studio skill/DNA/building-block/creative/variant/output naming scan; these include the production Claude skill, Codex pointer, Grok helper, versioned specialist skills, related plans and some component/test references.
- 105 files under `src/studio-ui/`, including primitives, compositions, interaction/motion helpers, tests, public exports and tokens.
- 72 Studio stylesheets/tests under `src/styles/`.
- 53 Studio Hub/Studio-related files under `src/components/`, including the production-backed catalog and taxonomy.

This is a complete tracked-path inventory for the selected Git tree, followed by targeted content inspection of the governing documents, primary skills, token module, generated CSS, shared focus/split styles and core primitive source. It is not a claim that every one of the 4,514 files was opened line-by-line. The next skill-building phase must use the tree inventory and source registries to finish lineage review of lower-priority donors, rather than calling the harvest complete.

### Corrected source findings

1. **Eight-tier target names:** the known target roster is the existing five (Supreme, Standard, Compact, Mini, Micro) plus Medium, Macro and Titanic. The active code has only five; the three additional tier names are not implemented. Their order and numeric values are not defined by the inspected repository.
2. **Letter spacing:** `STUDIO-49` is recorded as done in `docs/ui/studio-work/tasks.json` with the request to set all Studio text tracking to zero. The active token object and every implemented tier use `letterSpacing: 0`. The normative defaults index still says `-0.02em`; the token and completed task record support zero, so update the stale normative references rather than reverting the token.
3. **Black policy:** the Studio domain authority and STUDIO-55 audit record correct the scope: the dashboard/widget no-black rule does not apply to Studio Controls. The global-defaults index and hierarchy retain stale overbroad wording. Preserve intentional black treatments in Studio family contracts and update those normative documents; do not run a global Studio black migration.
4. **Field fills:** `STUDIO_CONTROL_SIZE_BASE` and `STUDIO_GLOBAL_DEFAULTS` encode 50% primary rest fill and 15% primary focus fill. The field stylesheet consumes those values. The current defaults index and hierarchy describe a very light tint at rest and white on focus. This is a real contract/source mismatch; no production correction is made in this document pass.
5. **Focus modes:** current shared focus tokens/CSS implement the secondary-pair outline (65% of border width, zero offset) and synchronized focus text/stroke behavior for relevant families. A repository-wide search did not find a global selectable three-mode focus setting. Outline-only, outer glow-only and outline-plus-glow remain a target architecture decision, not an existing capability.
6. **Split geometry:** `studio-split-foundation.css` owns shell grid/perimeter/divider placement. `studio-split-icon-section.css` declares the reusable icon-section source of truth and a full-height square rail. The token source explicitly registers `splitSwitchRail` at 1.72 × tier height; it is an exception, not a violation of the square icon-rail rule. The icon-section stylesheet contains multiple square-icon-group geometry sections, so its single-owner intent still needs selector/import/cascade verification.
7. **Current size values:** the five token tiers are explicit in `STUDIO_CONTROL_SIZE_BASE`. Mini is 20px / 1.5px stroke / 3px radius / 17.5px font and icon; Micro is 12px / 1px / 2px / 10px, with a 0.65px focus outline. The defaults index contains conflicting Micro outline values in different sections; the token/emitter value is 0.65px. Dropdown chevron/icon metrics and family-specific type bundles are separate contracts, not replacements for the base tier row.
8. **Family exceptions:** the canonical token and defaults index contain named width exceptions (spectrum tag, closeable badge, word toggle, tag editor tags, progress label/value, module title count) and a geometry exception (`splitSwitchRail`). The defaults index also records family anatomy for switches, check/radio controls, square/circle icon buttons, counters, sliders, text fields, dropdowns, tags and upload frames. The final skill must read this registry before proposing any exception.
9. **Authoring-guide drift:** the active `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md` still states Standard type 32px and Compact type 14px, and repeats the no-black/very-light-rest/white-focus rules. The canonical tokens currently define Standard 38px and Compact 24px, while the global-defaults index also defines 38px/24px. The guide needs a controlled update to correct its no-black scope and stale font numbers; do not use those guide values as token values.
10. **Authority and workflow:** `docs/domains/STUDIO_CONTROLS.md` is the bounded domain authority; `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md` is the active authoring procedure; `.claude/skills/viewtube-studio-design/SKILL.md` is the canonical production steward skill; `.codex/skills/viewtube-studio-design/SKILL.md` is a pointer; `docs/ui/studio-work/AGENT_PROMPT.md` and `README.md` govern work receipts and execution. Specialist skills for primitive inventory, token lineage, component relationships and visual verification are existing capabilities to integrate, not duplicate.

### Corrected source map

- Base tiers and global values: `src/studio-ui/tokens.ts`.
- Generated tier CSS: `scripts/emit-studio-control-vars.mjs` → `src/styles/studio-control-vars.generated.css`.
- Palette adapter: `src/studio-ui/palette.ts`; active palette/theme source must be followed through `src/styles/toolboxPalette` and Toolbox pair providers.
- Shared shell implementation: `StudioSplitShell` / `StudioSplitIconSection` in the Studio primitive layer.
- Split shell geometry: `src/styles/studio-split-foundation.css`.
- Square icon rail/section metrics: `src/styles/studio-split-icon-section.css`.
- Shared focus contract: `src/styles/studio-control-shared-focus-contract.css`, with field-specific focus behavior in `src/styles/studio-control-fields.css`.
- Broad control stylesheet and ordered imports: `src/styles/studio-control-system.css`; inspect actual imports before editing.
- Core token/primitive contracts and registered exceptions: `src/studio-ui/primitives/StudioControls.tsx`.
- Active global rules/exceptions: `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md`.
- Domain scope and workflow: `docs/domains/STUDIO_CONTROLS.md`, `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md`, and `docs/ui/studio-work/`.

## 0. How to read and apply this document

Three kinds of statements appear throughout:

- **Approved contract** — the design rule agents should preserve or implement, subject to the owning domain authority and current user instruction.
- **Implemented source fact** — what the inspected code, tokens, exports, styles or catalog currently contain.
- **Drift / unresolved** — a mismatch, missing value or ownership conflict that must be reported and reconciled; it must not be silently copied as a new rule.

The production source and approved contract answer different questions:

- Production code, tokens, styles, public exports and tests establish what the application currently does.
- The approved design contract establishes what it is intended to do.
- When they disagree, record the mismatch as drift and plan the narrowest correction. Do not describe the implementation as compliant merely because a document says it should be.
- The Confirmed Primitive Library is the application-facing specimen, provenance and coverage surface. It must render real production exports; it is not a second implementation.
- Standalone HTML, screenshots, historical skill assets and design experiments are exploratory or verification evidence. They are not production authority.

### Existing authority and source hierarchy

This specification remains subordinate to `docs/domains/STUDIO_CONTROLS.md`. For implementation decisions, use the existing hierarchy:

1. The user's explicit current instruction for the exact concern.
2. `docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md` for ownership, precedence and change control.
3. Canonical TypeScript tokens in `src/studio-ui/tokens.ts`.
4. Production primitive implementations and public contracts in `src/studio-ui/primitives/` and `src/studio-ui/index.ts`.
5. Production styles in `src/styles/`, including generated token CSS and the shared/family stylesheets.
6. The global defaults and exception index, plus family contracts.
7. Page/tool composition styles, which may arrange controls but may not redefine their anatomy.
8. The Confirmed Primitive Library, which demonstrates production imports and records provenance.
9. Standalone specimens, screenshots, historical plans, old skill snapshots and local overrides as evidence only.

The existing values/tokens/styles hierarchy remains the authority for ownership and precedence. This document organizes the design contract; it does not create another token pipeline, CSS cascade, registry or task ledger.

---

# 1. Global defaults — apply before size or family

Global defaults define the shared visual and behavioral language. A size tier changes dimensions; it does not change the semantic meaning of color, typography, alignment, width, interaction or ownership.

## 1.1 Palette and semantic color pairing

**Approved contract**

- Use the established VT12 twelve-hue palette and its semantic pair system. Do not invent replacement hex values or a parallel palette.
- `--pair-a` is the primary role. `--pair-b` is the secondary role. Components consume the pair supplied by their owning theme/toolbox scope; they do not independently rotate or synthesize a new pair.
- Primary/secondary roles must be applied consistently to faces, labels, icons, rails, borders, strokes, inset strokes, focus indicators and state changes according to the named family contract.
- Pair inversion is an intentional, named design move, not an accidental local recolor.
- A composition may establish separate pair zones when each zone has a clear semantic purpose. Children inherit their zone's pair unless a documented design contract explicitly says otherwise.
- Spectrum-based designs (for example spectrum tags, legends or data series) are explicit semantic exceptions, not permission to introduce arbitrary third accents throughout an ordinary control.
- Editable-field rest/focus fill, text, border, inset and outline behavior is a separately registered family contract. The normative documents and current tokens/CSS disagree on the exact rest/focus fills and foreground treatment; see SCDF-02 and SCDF-03. Do not treat the descriptive field treatment in one document as settled until the source conflict is resolved.
- Preserve the active 12-color palette and the actual `--pair-a` / `--pair-b` semantic pair supplied by the owning Toolbox/theme scope. Primary and secondary are semantic roles, not permission to invent replacement colors.
- The active Studio contracts use black deliberately in some named treatments: selected text/icons in segmented controls, selected square-icon variants, black-fill button variants, bar-toggle filled segments, and other registered designs. Black is therefore not globally prohibited by the implementation or by every Studio family contract.
- Pair inversion, spectrum data colors, monochrome treatments and black anchors are named creative moves. They must remain scoped to the design contract that calls for them; they do not authorize arbitrary local colors.
- Field fill and focus color rules are not yet reconciled. The global-defaults index describes a very light active-pair tint at rest and white fill on focus, while `tokens.ts` and `studio-control-fields.css` still encode 50% primary at rest and 15% primary on focus. Record the conflict; do not change tokens or CSS until the exact Studio field contract is settled.
- **Resolved black-policy scope:** the Studio domain authority and the STUDIO-55 audit record explicitly correct the earlier scope: the dashboard/widget no-black rule does not govern Studio Controls. Black is permitted where a Studio family contract intentionally uses it (for example selected text/glyphs, black indicator skins, black fills or structural dividers). The global-defaults index and hierarchy still contain overbroad wording that includes Studio Controls; reconcile those documents to the domain correction. Do not perform a blanket Studio no-black migration.
- Historical `system-dna.md`, `creative-moves.md`, `output-formats.md` and the creative skill contain useful creative methods and real Studio design vocabulary, including black as a structural color. Preserve those methods and classify each color move against the resolved Studio policy rather than discarding the entire move library.
- Exact field tint percentages, focus foregrounds, and any no-black scope remain unresolved. The three focus treatments described in §1.6 are a target capability, not a claim about current implementation.

## 1.2 Typography

**Approved contract**

- Font family: Inter, with the existing system fallback stack.
- Font weight: 1000 for Studio control labels and emphasis unless a narrowly registered family exception says otherwise.
- Control labels and tags are uppercase by default.
- Single-line baseline line-height is 1.
- Textareas use the multiline line-height contract of 0.85.
- Letter spacing: the active token and implementation currently use 0. The repository's task ledger records STUDIO-49, “Set all Studio text tracking to zero,” as done. However, the normative global-defaults index still specifies `-0.02em`. The zero-tracking decision is source-backed by the task record and token; update the conflicting normative references as part of documentation reconciliation.
- Typography scales with the selected size tier. Do not patch a family with isolated font-size values when the tier already supplies the value.
- Text stroke is part of the tier typography bundle where supported; it must not be silently dropped by a component or catalog specimen.

**Source-backed current state / drift**

- `STUDIO_GLOBAL_DEFAULTS` and all five entries in `STUDIO_CONTROL_SIZE_BASE` currently set `letterSpacing: 0`.
- STUDIO-49 in `docs/ui/studio-work/tasks.json` records the zero-tracking request as done. The normative defaults index still says `-0.02em`, so that document is stale relative to the recorded task and current token until reconciled.
- The current token source defines Inter, weight 1000, uppercase labels and single-line line-height 1.

## 1.3 Geometry, width and spacing

- Full-row / available-width fill is the default for ordinary controls and modules.
- Intrinsic/content width is opt-in and must be registered by name with a reason. It is not a general alternative default.
- A control's internal anatomy may contain fixed-ratio faces, square icon sections or rails while the outer control continues to fill its parent row.
- Split shells are flush internally: internal gap is 0. External separation between complete controls uses the shared spacing rhythm, whose base unit is 4px.
- Avoid solving a geometry problem with simultaneous gap, margin and padding declarations that all represent the same separation.
- No unregistered fixed widths, arbitrary intermediate heights or family-local redefinitions of shared tier geometry.
- Focus and selected states must not cause layout shift.

## 1.4 Alignment and containment

- Buttons, badges, split labels, icon faces and action controls center their display labels within their defined face.
- Split labels center against the complete outer shell's centerline, not the remaining space after a rail is removed. Left, right and double splits must preserve the same label center axis.
- Icon glyphs center on both axes inside their canonical square face or rail.
- Standalone editable text inputs and textareas are left-aligned. This is a family exception, not a reason to left-align ordinary button or badge labels.
- Editable content retains native editing, selection, validation and scrolling behavior.
- Display labels may wrap only where the family contract permits it. Do not ellipsize single-line Studio labels unless a specific family contract explicitly requires a different behavior.

## 1.5 Split rail and shared section geometry

- The canonical split icon/action rail is a 1:1 square at the selected tier. The full-row split shell is not square: its rail is fixed and its label/value region flexes into the remaining width.
- `StudioSplitShell` in the shared primitive layer owns left/right/double shell anatomy; `StudioSplitIconSection` and `studio-split-icon-section.css` own reusable square icon-section geometry and icon metrics; `studio-split-foundation.css` owns shared shell grid/perimeter/divider placement. Verify the current import order and tests before editing.
- A single split has one shared divider; a double split has two. The outer shell owns the perimeter; rails own their divider boundaries. Duplicated adjacent borders are prohibited.
- The canonical 1:1 icon rail is shared by buttons, badges, split text inputs and dropdowns where their anatomy is equivalent. Counters and other non-icon rails may use their own registered geometry while sharing the same shell/section principles.
- Explicit geometry exceptions exist. `STUDIO_CONTROL_GEOMETRY_EXCEPTIONS.splitSwitchRail` permits a 1.72 × tier-height rail for `StudioSplitSwitchRow`; the switch track itself also has a documented 1.72:1 reference geometry. Do not apply the square icon-rail rule to this exception.
- `studio-split-icon-section.css` currently contains more than one square-icon-group geometry section, and the audit trail identifies competing/late group rules as a consolidation concern. The canonical single-source contract is the intended owner; actual selector/import ownership still needs a complete cascade audit.

## 1.6 Focus modes

The agreed target architecture includes three selectable focus treatments; the inspected production implementation does not yet expose one global three-mode selector. The current token contract and shared focus CSS primarily implement a secondary-pair outline (with tier-derived width and zero offset), plus family-specific text/fill transitions. Treat the following as target modes, not implemented options:

**Current family-specific focus evidence:**

- The shared focus contract uses a secondary-pair outline at 65% of the selected border width with zero offset for the families that consume it.
- The closed STUDIO-38 receipt records that arrow, side, bar and double-side toggles should import the counter focus treatment: secondary outline, black active text, and no extra focus fill; the resting fill remains unchanged. This is a family-specific focus rule, not a universal field rule.
- Editable fields have a separate focus contract. Their current tokens/CSS use the primary 15% focus fill and black focused text/stroke, while the normative defaults index describes white fill and palette-driven foreground. That mismatch remains open under SCDF-03.
- Do not apply one family's focus fill or text-color behavior to every other family merely because they share the outline primitive.

1. **Solid outline** — a crisp palette-colored outline with no outer glow.
2. **Outer secondary glow** — an outer secondary-pair glow without changing the control's dimensions or position.
3. **Outline + glow** — the solid outline and outer glow together.

Rules:

- Focus mode is a shared setting inherited by controls unless a registered family exception applies.
- Focus color and any glow must derive from the active semantic pair, not arbitrary local colors.
- Focus must remain visible, must not shift layout, and must respect keyboard-visible focus and reduced-motion preferences.
- The chosen focus mode must be represented by one shared setting/contract; do not hard-code a different focus mode in each consumer.
- Do not assume all three modes are already exposed or consistently implemented in the current code. Inventory the current focus selectors, token fields and consumer behavior before claiming implementation parity.

## 1.7 Interaction, motion and accessibility defaults

- Preserve semantic HTML roles, accessible names, keyboard models, focus order, disabled semantics, validation and controlled/uncontrolled behavior.
- Do not use color alone to communicate status.
- Respect reduced-motion preferences. New motion requires an explicit purpose, named owner, duration/easing contract, and reduced-motion behavior.
- Canonical Studio shells do not move, scale, lift or change footprint during hover or press. Any exception must be named, scoped, approved and tested; the existing Beta Button design is a documented scoped exception, not a new global default.
- Shared interaction behavior belongs to the primitive/family contract, not to each page or specimen.
- Hit targets may be enlarged independently of the visible primitive when needed; do not distort canonical visual geometry to achieve this.

## 1.8 Global default invariants

A proposed change must preserve or explicitly revise:

- semantic pair ownership;
- typography bundle and zero tracking (pending removal of stale -0.02em references);
- full-row default width;
- 1:1 canonical split icon-rail geometry, subject to named geometry exceptions;
- shared icon centering and split-label centering;
- zero internal split gap;
- external 4px spacing rhythm;
- no unregistered shell movement;
- focus visibility without layout shift;
- keyboard, screen-reader and reduced-motion behavior;
- one canonical owner for every shared feature.

---

# 2. Size-tier system — eight-tier target, source-backed values and open gaps

## 2.1 The target contract

The agreed design-system architecture calls for an eight-tier grid. A tier is a coordinated configuration, not merely a height. Each supported tier should define or derive:

- control height;
- outer stroke/border width;
- corner radius;
- label font size and weight;
- text stroke;
- icon size and icon stroke;
- focus outline width and offset;
- split rail width/height;
- inset stroke dimensions;
- internal face padding and any family-owned spacing;
- handle, track and value-rail dimensions where applicable;
- floating-label size and offset;
- line-height and text positioning;
- supported family list and any tier-specific exclusions.

The canonical configuration should contain explicit anchor values for each tier and documented ratios for dependent geometry. Use ratios to keep related dimensions coherent; use explicit values when optical tuning or browser rendering requires a measured anchor. Never derive a value from a ratio when the source specifies an explicit value.

## 2.2 Current repository implementation: five explicit tiers

**Important discrepancy:** the inspected token source, public size type and generated CSS define exactly five implemented tiers: Supreme, Standard, Compact, Mini and Micro. The eight-tier target also includes the additional names **Medium, Macro and Titanic**, which are not present in the inspected token enum, tier object, emitter output or catalog size ladder. Their values and exact placement in the ordered ladder remain unspecified in this repository snapshot. This document names the three target tiers without fabricating dimensions or changing the active five-tier source.

| Current tier | Height | Stroke | Radius | Font size | Weight | Text stroke | Icon size | Icon stroke | Focus outline |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1000 | 1px | 52px | 1.9 | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1000 | 1px | 38px | 1.9 | 1.95px |
| Compact | 28px | 2px | 4px | 24px | 1000 | 0.5px | 24px | 2 | 1.3px |
| Mini | 20px | 1.5px | 3px | 17.5px | 1000 | 0.4px | 17.5px | 1.6 | 0.975px |
| Micro | 12px | 1px | 2px | 10px | 1000 | 0.4px | 10px | 1.5 | 0.65px |
| Medium (target tier) | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined |
| Macro (target tier) | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined |
| Titanic (target tier) | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined |

Source: `STUDIO_CONTROL_SIZE_BASE` in `src/studio-ui/tokens.ts`. The values above are implementation facts from the inspected token object, not a claim that every family supports every tier.

## 2.3 Tier inheritance and ratio rules

- Tier values are centrally owned. Components select a tier; they do not define their own parallel size table.
- Family support is explicit. A family may support a subset of the global tiers; unsupported tiers must be labelled unsupported or untested, never implied.
- The tier establishes the outer geometry and shared typography/icon scale. Family anatomy may add a named, token-backed ratio (for example, a square rail, circular indicator, 2:1 counter value region or slider handle ratio).
- Ratios apply to the element they describe. A square rail is 1:1; this does not make the entire full-row split control square.
- When a composition combines tiers, each child declares its own tier. Parent scaling must not silently override child tiers.
- Mixed-tier compositions must preserve alignment at shared edges and centerlines. Scale the local child anatomy using its own tier tokens, then align it to the composition grid.
- Explicit dimensions and ratio-derived dimensions must be traceable to the same tier configuration. If a family requires optical correction, register the correction as a family exception rather than patching an isolated consumer.
- Size changes must not silently alter semantic pair ownership, text alignment, interaction semantics or the component's data contract.

## 2.4 Tier data ownership and future machine-readable configuration

The eventual target is one structured, machine-readable tier/default/exception configuration that the application and documentation can validate against. The current `src/studio-ui/tokens.ts` remains the active implementation source until a separately planned migration proves a replacement safe.

Do not replace or duplicate the working token pipeline in this document-only phase. First reconcile the eight-tier target, current five-tier values, family support matrix and exception registry. Then propose a migration that preserves `tokens.ts`, its emitter, generated CSS and regression tests until the new configuration can be adopted without a second source of truth.

---

# 3. Family-level defaults and registered exceptions

Family exceptions are narrow, named departures from global defaults. An exception overrides only the properties it explicitly names. Every other property continues to inherit global defaults and the selected tier.

## 3.1 Exception rules

1. Every exception has a stable name, owning family/component, exact properties changed, rationale, supported tiers, source location, consumers, tests and catalog representation.
2. Agents must inspect the exception registry before creating or extending an exception.
3. A new exception is justified only when the design's purpose or anatomy cannot be expressed by the shared contract.
4. An exception must not leak to sibling components or become an accidental global default.
5. Remove duplicate local declarations when a canonical owner already provides the behavior.
6. Update the exception index, production source, tests and Confirmed Primitive Library provenance together when a contract changes.
7. Do not register a one-off value merely to legitimize a local workaround. First determine whether the shared owner is wrong.
8. Historical exceptions must be classified as active, superseded, provisional or unresolved. Do not infer active status from their presence in an old stylesheet.

## 3.2 Initial family exception map

| Family / design | Exception or family rule | Inherited properties |
|---|---|---|
| Standalone text input | Text value and placeholder align left; field rest/focus contract applies | Tier geometry, font family/weight, palette pair, width, focus-mode setting unless explicitly excepted |
| Text area | Left-aligned multiline editing; line-height 0.85; multiline size contract | Palette, field focus, tier family, width and shared typography roles |
| Text box / display field | Must declare whether it is editable or display-only; do not borrow input behavior by appearance alone | Tier and palette roles, with only named text-box-specific departures |
| Split text input | Uses shared split shell/rail geometry; editable text remains left-aligned within its field slot | Tier, rail ratio, pair ownership, divider and focus behavior |
| Split button / badge / dropdown / module | Shared 1:1 rails and divider anatomy when structurally equivalent | Global split geometry, tier values, semantic pair and centering rules |
| Closeable badge | Content-driven width and a circular close action are named anatomy exceptions | Tier-based type/stroke/icon sizing unless the badge contract explicitly overrides them |
| Switch geometry / split switch rail | 1.72:1 switch-track reference; `splitSwitchRail` is 1.72 × tier height | Shared palette/state contract; not a square icon-rail exception to generalize |
| Counter / side counter | 2:1 value region plus one or two 1:1 action rails | Tier dimensions and shared chevron/button anatomy |
| Bar toggle | 2.5:1 height-to-width ratio; empty fill mix and full-fill color are token-owned | Tier-matched text height and shared state/focus contract |
| Upload frame | Responsive 16:9 canvas with container-relative inset layers and split upload/thumbnail zones | Shared pair roles and interaction/accessibility behavior |
| Spectrum tag / spectrum icon | Full VT12 spectrum is a semantic data treatment | Shared tier/typography/geometry where applicable |
| Vertical word toggle | Content-driven two-word stack; height is not the ordinary fixed tier height | Typography scale and width behavior where supported |
| Beta Button design module | Scoped shadow/travel treatment is an explicitly documented presentation exception | Canonical button primitives outside the beta scope remain flat |
| Textarea / multiline composition | Uses multiline typography and content-height rules | Palette, field focus, and applicable tier values |

This is an initial map, not a claim that every listed row is fully reconciled. The active exception index and production token/primitive source must be consulted for the exact current values and names.

## 3.3 Exception record template

Every registered exception should be represented with at least:

```yaml
id: stable-family-exception-id
family: canonical-family-name
component: production-export-name
status: proposed | active | superseded | provisional
properties:
  - exact-property-name
reason: why the global contract is insufficient
tiers: [explicit-supported-tiers]
source:
  tokens: path-or-none
  primitive: path
  styles: path
consumers: [known-consumers]
tests: [focused-test-paths]
catalog: production-specimen-reference
verification:
  source: pending
  tests: pending
  rendered: pending
```

---

# 4. Tool designs and unique designs

A tool design is a recognizable Studio tool or product surface. It may combine several reusable components and compositions, but it must not become a second primitive implementation.

## 4.1 Tool design contract

Every tool design must declare:

- tool purpose and user task;
- primary workflow and key states;
- major zones and their semantic pair ownership;
- component/composition tree;
- tier assignment for every child, including mixed-tier sections;
- responsive layout and density mode;
- data and event contracts;
- keyboard and screen-reader behavior;
- loading, empty, error, disabled and success states;
- shared elements/primitives/components reused;
- unique anatomy and why it cannot be expressed as a reusable existing component;
- provenance, source owners and verification status.

A tool may own placement, information hierarchy, panel arrangement, content flow and responsive ordering. It may not redefine a child's global typography, fill, stroke, rail ratio, focus, size tier or interaction behavior through page-local CSS.

## 4.2 Catalog-backed design families

The inspected Confirmed Primitive Library taxonomy currently organizes specimens into these broad families:

1. Text Fields
2. Split & Icon-Rail Text Fields
3. Buttons
4. Icon Buttons
5. Badges
6. Tags & Status
7. Switches / Toggles / Radio / Checkbox
8. Counters
9. Steppers & Sliders
10. Dropdowns
11. Modules & Frames
12. Accordions & Layout
13. Calendar
14. Compositions
15. Overlays & Feedback

The catalog also records direct imported primitive representatives and production export requirements. Treat that taxonomy as a catalog navigation model, not as the full design-system taxonomy: one family can contain multiple primitive types, and a composition may span several families.

## 4.3 Tool-specific anatomy

A tool-specific design may introduce a new arrangement, workflow or domain-specific visual structure. It should reuse existing building blocks wherever possible. Any genuinely unique feature must be isolated, named and given an owner so it can later be evaluated for promotion into a reusable element or component.

Examples of tool-level work include settings panels, asset workbenches, data visual modules, publishing cards, video catalog dropdowns, script assembly surfaces and multi-section tool modules. The examples are a vocabulary of existing catalog work, not a guarantee that every example is current, certified or supported at every tier.

---

# 5. Design taxonomy and construction system

The system must understand the difference between a reusable detail, a standalone control, a larger reusable assembly and a complete tool/layout. Names must reflect the role a design plays, not merely the file in which it happens to live.

## 5.1 Elements

An **element** is a reusable design feature or piece of anatomy used inside multiple primitives, components, compositions or other designs. It rarely appears as a complete independent control.

Examples:

- split icon/action section;
- square split rail and its divider;
- shared up/down chevron group;
- reset action/icon and its animation contract;
- slider track, progress fill, handle, track background and outer boundary;
- slider value rail and numeric value input section;
- bar-toggle cell;
- icon face, close face and badge close-control geometry;
- spectrum icon/tag treatment;
- floating/fixed label placement;
- shared status indicator or LED;
- shared focus outline/glow layer.

An element contract records its anatomy, semantic purpose, dimensions/ratios, tier scaling, palette roles, state behavior, accessibility requirements, canonical source and consumers. Equivalent elements must share one owner; do not reproduce visually and behaviorally identical features under different family names.

An element may have a production implementation, but its defining characteristic is that it is a reusable internal building block rather than a complete user-facing control.

## 5.2 Primitives

A **primitive** is the smallest complete, independently meaningful interactive or display control exposed for reuse. It has a defined purpose, API/data contract, anatomy, states, supported tiers, accessibility semantics and production source.

Examples include buttons, text inputs, textareas, dropdowns, switches, radios, checkboxes, counters, sliders, badges and icon buttons.

A primitive may consume several elements. It must not recreate an element whose canonical implementation already exists.

## 5.3 Components

A **component** is a reusable, higher-level UI unit assembled from one or more primitives and elements. It has a coherent responsibility and may own coordination/state across its children.

Examples include a tag editor, video catalog dropdown, interactive checklist, settings panel section, upload frame or multi-section module.

A component may own domain-specific behavior and composition logic. It may not fork shared primitive anatomy or duplicate an element's geometry, tokens, state behavior or animation.

## 5.4 Compositions

A **composition** is a complete arrangement or functional design made from multiple primitives, components and elements. It may combine multiple size tiers within one design.

Examples include a counter with a side toggle, split badge with switch, data visual module with controller grid and stats bar, publishing card, multi-section workbench or complete tool panel.

A composition contract must describe:

- the composition tree and named zones;
- each child node's production component/export;
- each child's local tier and supported-tier evidence;
- pair-zone inheritance;
- rail/face and shared-boundary relationships;
- parent-owned layout versus child-owned anatomy;
- alignment axes and shared edge rules;
- state coordination and event/data flow;
- responsive rearrangement and density changes;
- accessibility reading/focus order;
- integrity constraints that must remain true when children are added, removed or resized.

A composition can contain Supreme, Standard, Compact, Mini and Micro children simultaneously. The parent must preserve each child's tier identity while scaling the overall layout. Parent-level scaling is not permission to overwrite child tokens or hard-code new dimensions.

## 5.5 Tool designs

A **tool design** is a complete task-oriented surface that may contain one or more compositions, components, primitives and elements. It owns the workflow and information architecture, not the internal visual contract of its children.

## 5.6 Construction and reuse rules

Before creating anything:

1. Identify the user's task and the required behavior/data contract.
2. Search the public exports, primitive source tree, component catalog, family contracts, elements and compositions.
3. Find the smallest existing building blocks that satisfy the requirement.
4. Confirm API, tier support, pair behavior, states, keyboard semantics, responsive behavior and source ownership.
5. Compose with existing parts before proposing a new implementation.
6. If a gap remains, classify it: missing element, primitive, component, composition pattern or tool-level feature.
7. Define the new contract and dependencies before implementation.
8. Implement at the narrowest canonical owner and update all consumers/provenance.
9. Verify the production component and its composition at the supported tier/state matrix.
10. Record reusable learning so future agents do not rediscover or duplicate the same design.

**Do not create a new implementation merely because it is faster than locating the canonical one.** Similar appearance alone is not enough to merge two controls; behavior, semantics, data contracts, anatomy and ownership must also be equivalent.

---

# 6. Canonical source map and ownership

The following paths were located in the inspected repository. Verify the current branch/path before editing; documents may lag code.

| Concern | Located source | Intended ownership |
|---|---|---|
| Studio domain scope | `docs/domains/STUDIO_CONTROLS.md` | Domain boundary and governing authority |
| Values/token/style precedence | `docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md` | Ownership, precedence, change control |
| Global defaults and exception index | `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md` | Detailed shared defaults and registered exceptions |
| Token definitions | `src/studio-ui/tokens.ts` | Canonical current TypeScript token source |
| Token emitter | `scripts/emit-studio-control-vars.mjs` | Generates CSS variables from tokens |
| Generated token CSS | `src/styles/studio-control-vars.generated.css` | Generated output; never hand-edit |
| Public API | `src/studio-ui/index.ts` | Public export surface |
| Main primitive implementation | `src/studio-ui/primitives/StudioControls.tsx` | Shared primitives, global defaults and exception contracts |
| Dedicated primitive modules | `src/studio-ui/primitives/` | Family-specific primitive implementations |
| Shared styles | `src/styles/studio-control-system.css` and shared control styles | Shared geometry, colors, states and baseline behavior |
| Split styles | `src/styles/studio-control-split.css`, `studio-split-foundation.css`, `studio-split-icon-section.css` where present | Split shell/rail/icon-section ownership; inspect actual imports before editing |
| Family styles | `src/styles/` family stylesheets | Unique family anatomy only |
| Confirmed Primitive Library | `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx` and taxonomy | Production-backed specimens, family navigation and provenance |
| Component Library workbook | `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md` | Catalog and family correction history/workflow |
| Design intelligence registry | `docs/ui/STUDIO_DESIGN_INTELLIGENCE_AND_PRIMITIVE_REGISTRY.md` | Source map, provenance and primitive inventory workflow |
| Agent operating workflow | `docs/ui/studio-work/README.md`, `AGENT_PROMPT.md`, task/idea ledgers and receipts | Work lifecycle and handoffs |
| Creative donor skill | `docs/domains/studio-controls/SKILL.md` and sibling references | Creative methods to harvest and modernize |
| Production steward skill | `.claude/skills/viewtube-studio-design/SKILL.md` | Production design, implementation and fidelity workflow |
| Primitive building-block skill | `docs/plugins/viewtube-studio-design/skills/viewtube-primitive-engine/SKILL.md` | Inventory, reuse and composition compatibility |

The current repository also contains many family stylesheets and dedicated primitive files. The table is a source map, not an exhaustive file inventory. Use the design intelligence registry, actual import graph and repository search to discover the current owner before editing.

---

# 7. Reconciliation register — known conflicts to resolve

These are explicit findings from the first source pass. They must remain visible until the owning sources and tests agree.

| ID | Concern | Conflicting evidence | Required resolution |
|---|---|---|---|
| SCDF-01 | Eight-tier target vs current implementation | The target roster includes Supreme, Standard, Compact, Mini, Micro, Medium, Macro and Titanic; `tokens.ts`, public type and generated CSS implement only the first five. | Confirm the ordered ladder, then define values, ratios, family support and migration tests for Medium, Macro and Titanic. Keep the five verified tiers intact meanwhile. |
| SCDF-02 | Scope of the 2026-12-09 no-black override | The Studio domain authority and STUDIO-55 audit record correct the scope to dashboard/widget CSS only; the global-defaults index and hierarchy still overextend it to Studio Controls. | Update the overbroad normative wording to exclude Studio Controls; preserve black where a Studio family contract intentionally uses it. |
| SCDF-03 | Field rest/focus fill | Defaults index/hierarchy describe very-light rest tint and white focus; tokens and field CSS implement 50% primary rest and 15% primary focus. | Resolve the exact field behavior, then update tokens, emitter, generated CSS, family CSS and tests from the canonical owner. |
| SCDF-04 | Letter spacing | STUDIO-49 records zero tracking as done and tokens use 0; the normative defaults index and some historical references still specify `-0.02em`. | Preserve 0 in the implementation; reconcile normative docs and audit references to the recorded STUDIO-49 decision. |
| SCDF-05 | Micro tier geometry | Token source and opening canonical statement use 1px stroke / 2px radius; a later table in the defaults index says 1.5px / 3px | Correct the contradictory table to match the approved token contract, after confirming rendered evidence. |
| SCDF-06 | Focus modes | Target architecture calls for outline-only, outer-glow-only and outline-plus-glow; current shared tokens/CSS expose a secondary outline contract, not a global three-mode selector. | Decide whether all three modes are required product settings; if so add one shared token/API and test all modes without layout shift. |
| SCDF-07 | Shared split geometry | Canonical square icon rails are owned by StudioSplitIconSection and split-icon-section CSS; StudioSplitSwitchRow has a documented 1.72:1 rail exception; square icon-group CSS has duplicate/late rule history. | Keep 1:1 for equivalent icon rails, preserve named switch exception, and finish cascade/import/consumer audit before consolidation. |
| SCDF-08 | Creative skill substrate | Creative skill/System DNA contain reusable methods and visual conventions, including black structural-color moves that remain valid in named Studio families; some other values are stale or family-specific. | Preserve creative moves, DNA cards, distance ladder, distinctness checks, status labels and specimen workflow. Reconcile only values that conflict with the resolved Studio defaults or family contracts. |
| SCDF-09 | Documentation authority | Several overlapping plans, snapshots, skills and audit reports exist | Preserve unique useful material, map provenance and update existing authorities; do not create parallel ledgers or master authorities. |
| SCDF-10 | Active authoring guide drift | `STUDIO_CONTROLS_AUTHORING_GUIDE.md` still lists 32px Standard / 14px Compact type and repeats color/fill rules that conflict with token source and the domain scope correction. | Reconcile the active guide against the resolved token/defaults contract; keep the historical authoring guide as donor material until no-loss disposition. |

No implementation certification is implied by this register. Each resolution requires source changes and the evidence required by the Studio domain and Verification authorities.

---

# 8. Change and verification contract

Every change to global defaults, tiers, exceptions, elements, primitives, components, compositions or tool designs follows this loop:

1. **Understand** — restate the user task, expected behavior and explicit constraints.
2. **Locate authority** — read the domain authority, hierarchy, defaults/exception index, family contract and current code.
3. **Inventory** — inspect tokens, imports/exports, TSX, styles, tests, catalog specimens and all affected consumers.
4. **Map dependencies** — identify upstream owners, downstream consumers, wrappers, compositions and affected tier/focus/state combinations.
5. **Plan** — state the narrowest owner, intended removals, migration path, risks and acceptance evidence.
6. **Prototype when useful** — use standalone HTML for exploration/comparison only. Label it experimental, approved or production-confirmed. Never import prototype CSS into production as a shortcut.
7. **Implement** — change the canonical owner; regenerate derived CSS; remove duplicate/contradictory overrides where safe; update public exports and consumers.
8. **Test** — run focused tests and audits, typecheck and production build as required by the change.
9. **Render** — inspect the actual production component at desktop/mobile widths and relevant tiers, states, focus modes and mixed-tier compositions. Analyze screenshots; source assertions alone do not certify appearance.
10. **Document** — update the defaults/exception index, family contract, catalog provenance, skill references and work receipt as appropriate.
11. **Report honestly** — distinguish source inspection, tests passed, build passed, rendered verification and unverified areas.

A new or changed design must carry a status:

- **CONFIRMED-PARTS** — assembled only from production-confirmed parts; composition still needs its own relevant verification.
- **EXTENDED** — extends a production primitive with a new variant, prop or behavior that requires review and tests.
- **PROVISIONAL** — new primitive, new interaction convention or unapproved anatomy. It must not be presented as existing production behavior.

A catalog specimen must import the real production export, identify its source path and list only genuine non-default settings. Catalog CSS arranges the specimen; it does not own production geometry or appearance.

---

# 9. Future machine-readable contract and skill architecture

The long-term target is for the system to be usable by all agents and tools without relying on conversational memory:

- One canonical, structured source for global defaults, tier values, ratios, family exceptions and ownership metadata.
- Human-readable specifications generated from or validated against that source.
- An element registry with anatomy contracts, canonical owner, consumers, tier behavior and tests.
- A primitive/component registry grounded in public exports and actual source paths.
- A composition model that records tree structure, local tiers, pair zones, shared boundaries, state flow and responsive behavior.
- A dependency graph and change-impact report so an edit to a shared element identifies every affected primitive, component, composition, tool, test and specimen.
- A design intake process for external HTML, websites, repositories and donated assets that preserves required functionality while adapting the visual system to Studio contracts.
- A creative move library and output protocol retained from Studio Creative Designer, but rewritten to use current Studio DNA.
- A production steward workflow for repository audits, implementation, consolidation and visual fidelity.
- An optional tool/plugin layer for repository inspection, source mapping, audits, specimen generation, visual comparison and controlled edits. The skill/reference system remains portable across agents; no tool may bypass repository permissions or user approval.

Do not migrate the live token authority in this first document pass. The current token source and emitter remain in place until a separately tested migration is approved.

---

## 10. Prior-art harvest map

The first audit located these useful sources. Preserve their unique contributions and reconcile conflicts rather than wholesale copying or deleting them.

| Source | Preserve / harvest | Do not carry forward without reconciliation |
|---|---|---|
| `docs/domains/studio-controls/SKILL.md`, `studio-creative-designer.skill`, `system-dna.md`, `creative-moves.md` | Creative dial S0/S1/S2, brief/DNA/reuse/move/generate/differentiate/render/recommend loop, distance ladder, composition mode, honesty labels; pair inversion, black anchors, spectrum/data treatments, tier moves and composition recipes | Reconcile each move against its owning family contract and the field-fill/focus decisions; preserve valid black structural-color moves and do not treat every historical value as current authority |
| `docs/domains/studio-controls/system-dna.md` | Palette/pair concepts, tier bundles, rail/face vocabulary, family-number organization, CSS ownership concepts | Snapshot-only claims and superseded black/field/letter-spacing rules |
| `docs/domains/studio-controls/creative-moves.md` | Move IDs/categories, move chains, recipes, creative range and watch-outs | Any move whose color/stroke/geometry assumptions violate current contracts |
| `docs/domains/studio-controls/variant-protocol.md` | DNA card, close/mid/far ladder, distinctness axes, accessibility and breakage tests | Old focus and substrate assumptions |
| `docs/domains/studio-controls/output-formats.md` | Variant schema, specimen metadata, honest tier support, output/handoff formats | Hand-copied tier/palette CSS and outdated lint rules |
| `docs/plugins/viewtube-studio-design/skills/viewtube-primitive-engine/SKILL.md` | Inventory workflow, composition tree, compatibility checks and gap definition | Any duplicate registry or authority |
| `docs/ui/STUDIO_DESIGN_INTELLIGENCE_AND_PRIMITIVE_REGISTRY.md` | Source map, provenance, catalog-as-registry, non-certification warnings | Snapshot claims not rechecked against current source |
| `docs/ui/studio-work/README.md` and `AGENT_PROMPT.md` | Sovereign order, receipts, no-duplicate-plan discipline, narrow ownership, verification gates | Nothing should bypass this existing work/governance system |
| `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md` | Family contracts, catalog inventory, task/idea/workflow lineage and preservation rules | Historical statements already superseded by current approved visual contracts |

This table is an initial harvest map, not a completed no-loss consolidation. The remaining reference assets, scripts, specimen builder, linter, archived plans and historical documents require a file-by-file lineage pass before the new skill system is declared complete.

---

## 11. Acceptance criteria for approving this foundation

- [ ] The eight-tier target is reconciled with the five currently implemented tiers; three missing tiers are named and specified or the target is explicitly revised.
- [ ] The global color contract, including field fills and focus modes, is consistent across the user-approved rule, tokens, emitter, generated CSS, primitives, styles and tests.
- [ ] Typography and tracking are unambiguous; zero tracking is reflected in active references.
- [ ] Split rails, icon sections and dividers have one canonical owner and shared 1:1 geometry.
- [ ] Family exceptions are complete, named, scoped and source-backed.
- [ ] Element, primitive, component, composition and tool-design definitions are accepted and used consistently.
- [ ] Mixed-tier composition rules are testable and represented in specimens.
- [ ] The Confirmed Primitive Library taxonomy and production import/provenance requirements align with this taxonomy.
- [ ] The creative skill and its references have been harvested without carrying forward stale substrate rules.
- [ ] The document's role in the existing documentation registry and authority graph is explicit.
- [ ] No parallel token source, CSS system, primitive registry, task ledger or governance workflow is introduced.

**Current status:** first draft updated after a complete tracked-tree inventory and targeted source audit. The eight-tier target roster is named but only five tiers are implemented. Letter-spacing zero is supported by the completed STUDIO-49 task and current tokens; stale `-0.02em` documentation remains to reconcile. The Studio no-black scope is corrected by the domain authority/STUDIO-55 record, but stale overbroad wording remains in the hierarchy/defaults index. Field rest/focus fill remains unresolved. No production code was changed, and no tests, build, browser or visual verification are claimed.
