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
- Resting editable fields use a very light tint of the active pair, with a more saturated palette-colored border and caret. Focused editable fields use a white fill, a bright palette-colored outline, an outer secondary-pair glow and a palette-colored caret. Focus must not shift layout.
- Widget/control text, glyphs, borders, strokes and focus outlines are palette-driven. Black widget text, glyphs, borders or strokes are not the default contract. A named black-filled treatment, if retained, must be explicitly scoped and must not be confused with permission for black text or outlines.

**Source-backed current state / drift**

- The current user-confirmed visual override recorded in the global-defaults index and domain docs requires VT12 semantic colors for widget/control text, glyphs, borders, strokes and focus outlines, and prohibits black widget text/strokes/borders.
- The inspected `src/studio-ui/tokens.ts` still contains black border and focus-text values, black active text and historical 50%/15% field fills. Those declarations are implementation drift against the newer approved contract; they are not a reason to restore the older black treatment.
- Older `system-dna.md`, `creative-moves.md`, `output-formats.md` and parts of the legacy creative skill describe black borders/glyphs and 50%/15% fills. Preserve their useful creative methods, but do not reuse those outdated visual rules as current Studio DNA.
- Exact field tint percentages and the three focus-mode implementations must be reconciled against the current token and CSS owners before they are treated as fully implemented.

## 1.2 Typography

**Approved contract**

- Font family: Inter, with the existing system fallback stack.
- Font weight: 1000 for Studio control labels and emphasis unless a narrowly registered family exception says otherwise.
- Control labels and tags are uppercase by default.
- Single-line baseline line-height is 1.
- Textareas use the multiline line-height contract of 0.85.
- Letter spacing is 0 (zero tracking), following the user's more recent instruction and the current token value. Older `-0.02em` statements in historical skill/reference material are superseded for this contract.
- Typography scales with the selected size tier. Do not patch a family with isolated font-size values when the tier already supplies the value.
- Text stroke is part of the tier typography bundle where supported; it must not be silently dropped by a component or catalog specimen.

**Source-backed current state / drift**

- `STUDIO_GLOBAL_DEFAULTS` and every entry in `STUDIO_CONTROL_SIZE_BASE` currently set `letterSpacing: 0`.
- The older System DNA and creative skill say `-0.02em`; treat that as stale.
- The current token source defines a default text weight of 1000 and uppercase labels.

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

- Every standard split icon/action rail is a square whose width equals its height at the selected tier: 1:1 geometry.
- The label/value region flexes into the remaining width.
- Left, right and double split variants use the same canonical rail geometry, icon sizing, centering, divider ownership and outer-shell rules.
- A single split has exactly one shared divider; a double split has exactly two. Adjacent duplicated borders are prohibited.
- Rails are secondary-pair surfaces by default. Rail icon color and selected-state treatment follow the approved semantic pair contract.
- Buttons, badges, counters, dropdown triggers, split inputs, modules and other families must consume the same split-section implementation when their anatomy is genuinely equivalent. A wrapper or family-specific API may configure the shared implementation; it must not fork its geometry.
- The current source map identifies `StudioSplitShell` / `StudioSplitIconSection` and dedicated split foundation/icon-section styles as shared owners. Before changing any rail, inspect the active owner and all consumers; do not add a second competing geometry rule.

## 1.6 Focus modes

The design system supports three selectable focus treatments:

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
- typography bundle and zero tracking;
- full-row default width;
- 1:1 split-rail geometry;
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

**Important discrepancy:** the inspected token source defines exactly five tiers. The catalog taxonomy and multiple current documents also enumerate five. No sixth, seventh or eighth tier names or values were found in the inspected source searches. Therefore this first draft records the five source-backed tiers and reserves the remaining three as unresolved target slots. It does not fabricate values.

| Current tier | Height | Stroke | Radius | Font size | Weight | Text stroke | Icon size | Icon stroke | Focus outline |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Supreme | 60px | 3px | 6px | 52px | 1000 | 1px | 52px | 1.9 | 1.95px |
| Standard | 44px | 3px | 6px | 38px | 1000 | 1px | 38px | 1.9 | 1.95px |
| Compact | 28px | 2px | 4px | 24px | 1000 | 0.5px | 24px | 2 | 1.3px |
| Mini | 20px | 1.5px | 3px | 17.5px | 1000 | 0.4px | 17.5px | 1.6 | 0.975px |
| Micro | 12px | 1px | 2px | 10px | 1000 | 0.4px | 10px | 1.5 | 0.65px |
| Target slot 6 | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined |
| Target slot 7 | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined |
| Target slot 8 | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined | Not defined |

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
| SCDF-01 | Eight-tier target vs current implementation | User-approved architecture target is eight tiers; `tokens.ts`, catalog taxonomy and current docs define five | Identify the three missing tier names and values before adding them. Keep the five verified tiers intact meanwhile. |
| SCDF-02 | Palette-driven text/stroke/border contract | Current domain/defaults docs prohibit black widget text/strokes/borders; `tokens.ts` still declares black values | Reconcile tokens, emitter, generated CSS, primitives, shared/family styles and tests to the approved VT12 contract. |
| SCDF-03 | Field rest/focus fill | Newer contract says very-light tint at rest and white fill on focus; token source and older DNA describe 50%/15% pair mixes | Establish exact current fill tokens and update all consumers from one owner. |
| SCDF-04 | Letter spacing | User-requested zero tracking and `tokens.ts` use 0; older skill/System DNA say `-0.02em` | Keep 0 as the intended contract; update stale references during the no-loss skill/document reconciliation. |
| SCDF-05 | Micro tier geometry | Token source and opening canonical statement use 1px stroke / 2px radius; a later table in the defaults index says 1.5px / 3px | Correct the contradictory table to match the approved token contract, after confirming rendered evidence. |
| SCDF-06 | Focus modes | Three shared modes are part of the agreed target; current code needs a consumer/token/selector inventory | Define one shared mode setting and test outline-only, glow-only and outline-plus-glow without layout shift. |
| SCDF-07 | Shared split geometry | Shared split shell/icon-section owners exist, but multiple family sheets and legacy overrides have carried geometry | Trace all imports/selectors/consumers; keep one geometry owner and migrate wrappers instead of adding overrides. |
| SCDF-08 | Creative skill substrate | Creative skill and move files still encode older black-stroke, black-glyph and 50%/15% substrate rules | Preserve the move library, DNA-card method, distance ladder, distinctness checks, status labels and specimen workflow; rewrite visual rules against this foundation. |
| SCDF-09 | Documentation authority | Several overlapping plans, snapshots, skills and audit reports exist | Preserve unique useful material, map provenance and update existing authorities; do not create parallel ledgers or master authorities. |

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
| `docs/domains/studio-controls/SKILL.md` | Creative dial S0/S1/S2, brief/DNA/reuse/move/generate/differentiate/render/recommend loop, distance ladder, composition mode, honesty labels | Black-stroke/black-glyph substrate and stale palette/fill claims |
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

**Current status:** first draft assembled from the inspected repository references. The document is not yet approved, the known source conflicts are not yet corrected, and no runtime or visual verification is claimed.
