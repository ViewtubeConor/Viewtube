# Studio Controls — 100-Design Improvement Register and Confirmed Inventory Redundancy Audit

**Production Date:** 2026-12-09  
**Last Edited:** 2026-12-09  
**Class:** DOMAIN_WORK_REGISTER  
**Status:** ACTIVE — design register; implementation and visual certification are not implied  
**Owner:** Studio Controls  
**Registry ID:** DOC-REGISTER-STUDIO-CONTROLS-100-DESIGNS  
**Domain Authority:** [`docs/domains/STUDIO_CONTROLS.md`](../STUDIO_CONTROLS.md)  
**Confirmed Inventory Reviewed:** [`docs/ui/STUDIO_CONFIRMED_COMPONENT_INVENTORY.md`](../../ui/STUDIO_CONFIRMED_COMPONENT_INVENTORY.md)  
**Catalog Taxonomy Reviewed:** `src/components/studio-hub/confirmedCatalogTaxonomy.ts`  
**Public Export Source Reviewed:** `src/studio-ui/index.ts`  
**Production Catalog Reviewed:** `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`  
**Base branch reviewed:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Scope:** 100 distinct design improvement, verification, consolidation and routing ideas for the Studio Controls domain.

## 1. Purpose and interpretation

This register turns the Studio Controls design backlog into 100 individually actionable ideas. It is not a claim that 100 new components must be created. Most entries refine, verify or consolidate production-backed controls that already exist. New primitive families are justified only when a genuinely distinct semantic or interaction contract is missing.

The register was prepared by reviewing the Confirmed Component Inventory against the public Studio export surface, active Confirmed Catalog taxonomy and production catalog source. The inventory's six broad groups remain useful as an overview, but they do not fully describe the finer-grained families and specialist exports represented by the active catalog.

**Design principle:** one semantic control family, one canonical implementation, one coherent set of variants, and production-backed CPL representatives. Do not multiply components merely to create more catalogue rows.

## 2. Decision vocabulary

- **Refine:** An existing production design needs visual, interaction, responsive or accessibility improvement.
- **Verify:** The design or behavior exists, but its current source-backed status or runtime behavior needs confirmation.
- **Consolidate:** Multiple exports or specimens share a semantic foundation and should be represented as one family with named variants or compatibility wrappers.
- **Add:** A genuinely missing specimen, state, reference or reusable behavior should be added. This does not automatically authorize a new primitive family.
- **Route/verify:** The design exists in the Studio export/catalog surface, but feature-specific behavior or ownership needs confirmation with its owning domain.

A consolidation decision is not permission to delete exports or source files. Before changing implementation, inspect consumers, public API contracts, tests, unique behavior and branch provenance. Preserve compatibility where required.

## 3. Confirmed inventory redundancy audit

### 3.1 Clear duplicates or compatibility aliases — do not count as separate design families

| Inventory name / relationship | Finding | Required disposition |
|---|---|---|
| `StudioInput` and `StudioTextInput` | The inventory identifies StudioInput as a compatibility alias. | Keep one canonical TextInput design. Retain the alias only for compatibility and label it as such in the CPL. |
| `Studioarea` and `StudioTextArea` | The inventory identifies Studioarea as a compatibility alias. | Keep one canonical TextArea design; no separate design family. |
| `StudioSimpleDropdown` and `StudioDropdown` | The inventory says SimpleDropdown is a compatibility wrapper around the canonical single-select menu, not a separate public menu engine. | One dropdown family; compatibility specimen only if still consumed. |
| `Studiotoggle`, `Studioswitch`, `Studioradio`, `Studiocheck`, `Studioxbox` | Legacy compatibility controls map to canonical choice controls. | Do not design or implement separate lowercase families. Retain only necessary wrappers and compatibility tests. |
| `StudioSplitTextInput` plus left/right/double split exports | These are the same split-field anatomy with different rail layouts. | One Split Text Field family; show left, right and double variants. Preserve public exports where consumers require them. |
| Round and rectangular `StudioSwitch` specimens | Same public switch control with a shape variant. | One StudioSwitch family with shape variants. |
| Horizontal and vertical word toggles | Same word-toggle interaction with orientation/layout differences. | One Word Toggle family with horizontal and vertical variants. |
| Arrow, Side and DoubleSide toggles | Share rail anatomy and focus behavior, while their rail geometry differs. | One directional/value-toggle family with named layout variants; do not duplicate the shell or focus code. |
| Split-left, split-right, double-split and split-two-line buttons | Share the split-shell anatomy; content/action placement differs. | One split-button family with variants. Keep standalone button and two-line button semantics distinct. |
| Split-left, split-right and double-split badges | Share informational badge anatomy and differ by rail placement. | One split-badge family with three variants. Do not confuse informational badges with actionable buttons. |
| `StudioCounter`, `StudioSideCounter`, `StudioLeftCounter` | Same numeric counter behavior with placement/layout differences. | One counter family with base, side and left layouts, unless source inspection proves a distinct interaction contract. |
| `StudioDoubleSplitSlider` and `StudioLeftWordSlider` | Both are slider controls but have different labels/rail compositions. | One slider interaction foundation with distinct named layout variants; do not merge their visual contracts blindly. |
| `StudioInterModule` and `StudioTwoLineInterModule` | The active taxonomy/export surface includes a two-line inter-module variant not called out in the six-group inventory. | One InterModule family with a two-line variant if only the header layout differs. |
| `StudioComponentGrid`, `StudioComponentGridCell`, `StudioComponentGridRow` | Structural parts of one grid layout system. | One Component Grid family; keep three structural exports, not three unrelated design families. |
| `StudioTagEditor` and `StudioTagInputEditor` | Both provide tag-editing composition behavior; the public surface contains both names. | Audit implementation and consumers before deciding which is canonical. Prefer one editor composition with a wrapper or explicitly distinct mode; do not create two competing tag-editor systems. |
| `StudioSpectrumIcon`, `StudioIconBadge`, `StudioMetricIcon` | Related semantic icon presentations. | Catalog as one icon/metric family with distinct roles; do not create three independent icon token systems. |
| `StudioVideoStandIn` and `StudioVideoCatalogDropdown` | The stand-in is the 16:9 thumbnail fallback for the video catalog dropdown. | Keep the stand-in as a dropdown empty/fallback state and a specimen if useful; it is not a separate selector family. |
| `StudioLayoutBuilder` and confirmed-module layout-builder catalog composition | The catalog composition demonstrates the builder and is not a second primitive implementation. | One Layout Builder family; keep catalog chrome/specimen wrappers out of the production primitive API. |
| `StudioToneIconTitleModule` | Public export is an alias of the icon-title module implementation. | Treat as a named tone variant/alias, not a second implementation. |
| `StudioChatActionGroup` | Explicitly retired because the response shell already provides an actions slot. | Do not reintroduce it as a component or design idea. |

### 3.2 Related designs that are not redundant

These designs may share styling or implementation helpers, but their semantics are different enough to retain distinct representatives:

- **Checkbox, XCheckbox, Radio and Switch:** different selection semantics and interaction models. XCheckbox is a glyph variant within the checkbox family, not a reason to remove the checkbox.
- **Single-select Dropdown, MultiDropdown and SplitLeftDropdown:** different selection behavior or trigger anatomy. They should share a menu foundation, not be collapsed into one indistinguishable specimen.
- **TextInput, TextArea, TextBox and NumberInput:** distinct content/entry semantics. Share field tokens and states, not one generic specimen.
- **SideTextCounter and SideTextCounterIcon:** numeric action rail versus icon action rail. Keep distinct until source inspection proves otherwise.
- **Tooltip, Popover, Modal, Drawer, Alert and ToastStack:** separate overlay/feedback semantics even though they are implemented in a shared source module.
- **StudioResponseMetaRow and StudioChatResponseShell:** child metadata row versus full response composition.
- **StudioPublishingCard and StudioDataVisualModule:** different composition purposes; embedded controls remain in their owning primitive families.
- **StudioPanelAccordion and StudioSplitAccordion:** may share disclosure state/accessibility logic, but their header/action anatomy is not automatically interchangeable.
- **StudioResourceSplitButton:** resource-specific content composition; reuse the generic split-button shell rather than deleting the resource composition.
- **StudioBrainStatusBadge and StudioBrainStatusIndicator:** full text badge versus compact indicator. Keep both only if the compact form has a genuinely distinct information-density use case.

### 3.3 Missing or underrepresented items in the six-group inventory

The source-backed catalog taxonomy and public export list contain items that the six-group narrative inventory does not clearly account for. Reconcile these names into the appropriate family or mark them as compatibility/specialist/out-of-domain. This is a catalog completeness issue, not proof that each needs a new family.

- **Text and split fields:** `StudioNumberInput`, `StudioSideTextCounter`, `StudioSideTextCounterIcon`, `StudioSplitLeftTextInput`, `StudioSplitRightTextInput`, `StudioDoubleSplitTextInput`.
- **Toggles, counters and sliders:** `StudioVerticalWordToggle`, `StudioLeftWordSlider`, `StudioDoubleSplitSlider`, `StudioLeftWordCounter`, `StudioDoubleSplitWordCounter`.
- **Buttons and reusable shells:** `StudioResourceSplitButton).
- **Modules and accordions:** `StudioTwoLineInterModule`, `StudioMultiSectionModule`, `StudioPanelAccordion`, `StudioSplitIconSection`, `StudioSpectrumSurface`, `StudioToneIconTitleModule`.
- **Tags, icons and compositions:** `StudioTagInputEditor`, `StudioSpectrumIcon`, `StudioIconBadge`, `StudioMetricIcon`, `StudioDataVisualModule`, `StudioLayoutBuilder`.
- **Video and overlays:** `StudioVideoCatalogDropdown`, `StudioVideoStandIn`, `StudioTooltip`, `StudioPopover`, `StudioModal`, `StudioDrawer`, `StudioAlert`, `StudioToastStack`.
- **Chat, calendar and specialist compositions:** `StudioDailyOracleModule`, `StudioInteractiveChecklist`, `StudioResponseMetaRow`, `StudioChatResponseShell`, `StudioChatComposerDock`, `StudioCalendarMultiDayBar`, `StudioCalendarThumbnailEventChip`.

The exact family placement should be checked against the current public export file and active catalog taxonomy whenever the inventory is next edited. A type-only export is not a rendered representative. A public value export should have a real production-backed specimen under the catalog's coverage rule.

### 3.4 Domain boundary and routing decisions

Some public Studio exports are specialist compositions, not generic controls. Keep only their reusable presentation primitives within Studio Controls; route product-specific behavior to its owning feature domain:

- Calendar event/media components: coordinate behavioral ownership with the Calendar domain; Studio Controls may own shared visual primitives.
- Daily Oracle module: coordinate feature behavior with the Daily Oracle domain.
- Interactive Checklist: coordinate task/workflow semantics with the task or workflow owner.
- Brain status visuals: Studio Controls owns reusable presentation; Brain owns status meaning and operational state.
- Publishing card: Studio Controls owns reusable composition styling; Publishing/Video Package domains own publishing data and workflow.
- Video catalog dropdown: Studio Controls owns the reusable selector presentation; Video/Asset domains own video data and actions.

### 3.5 Retired designs and explicit exclusions

Do not add these back to the 100-design backlog as new families:

- `StudioInlineStepper` and `StudioSplitStepper` — removed; do not revive.
- `StudioVideoModule` and `StudioVideoSelector` — removed; use `StudioVideoCatalogDropdown` and its stand-in state.
- `StudioSelect` and `StudioSearchInput` — retired in favor of canonical dropdown/text-input architecture.
- `StudioChatActionGroup` — retired; the response shell owns its actions slot.
- `StudioComponentGridSpecimen` and `StudioComponentGridSpecimenPair` — catalog-only surfaces retired; use production Grid/Cell/Row primitives.
- `StudioHubCertification` — retired as a full-surface design compilation, not a reusable primitive.

The existing taxonomy label “Steppers & Sliders” must not be interpreted as authorization to reintroduce the removed standalone stepper components. Counter actions and supported slider controls remain valid.

## 4. The 100-design improvement register

The following 100 items are intentionally deduplicated. They are design/refinement/verification ideas, not 100 mandatory new components. Each entry identifies the work needed and the intended disposition.

### A. Shared visual foundations

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-001 | **VT12 semantic color-pair map** | Refine | Build a specimen matrix for every approved semantic pair, showing foreground, fill, border, icon and focus ownership. Derive values from canonical palette/tokens; do not add new colors. |
| SC-002 | **Surface and tint ramp** | Refine | Standardize resting, elevated, selected and disabled surface tints, including the StudioSpectrumSurface treatment. Verify contrast against each active pair. |
| SC-003 | **Border and stroke contract** | Refine | Unify stroke width, color, radius, joins and divider ownership. Remove duplicate borders and unauthorized black strokes from the narrowest owning stylesheet. |
| SC-004 | **Shared focus-ring specimen** | Refine | Show keyboard focus for fields, buttons, toggles, dropdowns and overlays using the approved palette outline without geometry shift. |
| SC-005 | **Input focus-glow specimen** | Refine | Apply the approved white focused fill, bright pair-colored outline, soft outer glow and colored caret to text-entry controls; test clipping and neighboring layouts. |
| SC-006 | **Five-tier size matrix** | Verify | Show Supreme, Standard, Compact, Mini and Micro using documented production measurements. Correct the outstanding Mini typography/icon audit rather than inventing another scale. |
| SC-007 | **Typography and icon scale matrix** | Refine | Compare label, value, helper, badge and icon sizing/weight across supported tiers; preserve centered split labels and optical glyph alignment. |
| SC-008 | **Interaction-state matrix** | Refine | Create one shared state reference for rest, hover, focus, active, selected, disabled, loading, success, warning and error; map each state to components that actually support it. |
| SC-009 | **Semantic status and contrast matrix** | Add | Define palette-safe information, success, warning and danger treatments for status components. Do not create a new badge family just to express a tone. |
| SC-010 | **Split-shell geometry reference** | Refine | Document the shared left/right/double rail anatomy, fixed square rails, flexible label area, zero internal seam and exactly one divider per boundary. |

### B. Text fields and numeric entry

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-011 | **StudioTextInput** | Refine | Audit the canonical text input's resting tint, border, caret, focus fill/glow, placeholder, populated and disabled states. |
| SC-012 | **StudioUsernameInput** | Verify | Confirm whether the username-specific field remains a distinct public production export; if it is only a configured text input, represent it as a TextInput example rather than a new family. |
| SC-013 | **StudioNumberInput** | Add/verify | Add a source-backed specimen if the export is public. Show numeric formatting, bounds, invalid values and keyboard entry; do not invent a second number-field engine. |
| SC-014 | **StudioTextArea** | Refine | Improve multiline padding, line-height, resize behavior, long-content scrolling and the shared field focus contract. |
| SC-015 | **StudioTextBox** | Refine | Clarify read-only/display versus editable semantics and show all supported sizes without duplicating TextInput or TextArea. |
| SC-016 | **Floating-label field behavior** | Refine | Consolidate floating-label behavior across supported field types; preserve the approved raised-label geometry and smooth animation. |
| SC-017 | **Split text-field family** | Consolidate | Represent left, right and double-rail layouts as variants of one split-field family. Keep the umbrella and leaf exports mapped to one anatomy, not four independent design systems. |
| SC-018 | **Side text-counter field** | Refine | Improve editable text plus numeric counter/stepper rail, including value limits and responsive width. Keep its distinct numeric action semantics. |
| SC-019 | **Side text-icon field** | Refine | Improve editable text plus one icon-action rail; document its action contract and distinguish it from the numeric side-counter field. |
| SC-020 | **Field validation and helper messaging** | Add | Create reusable inline helper, invalid, warning and success presentations within existing field primitives; avoid a new field family. |

### C. Dropdowns and option selection

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-021 | **StudioDropdown single-select** | Refine | Make this the canonical single-select menu specimen, covering trigger, value, open menu, option and selected value. |
| SC-022 | **StudioLegendMultiDropdown** | Refine | Improve multi-select option marks, selected-count feedback, grouped selections and clear/apply behavior where supported. |
| SC-023 | **StudioSplitLeftDropdown** | Refine | Refine the fixed left rail and flexible selected-label region while delegating menu behavior to the canonical dropdown engine. |
| SC-024 | **Dropdown trigger and value layout** | Refine | Standardize placeholder, selected value, chevron, icon spacing, truncation and full-row sizing across dropdown variants. |
| SC-025 | **Dropdown portal and stacking** | Verify | Resolve clipping and stacking-context failures so menus render above modules, shells and page content; verify keyboard focus remains coherent. |
| SC-026 | **Dropdown selected-row treatment** | Refine | Replace double outlines with one clear selected treatment and a palette-colored selection indicator; preserve hover distinction. |
| SC-027 | **Dropdown hover and keyboard navigation** | Refine | Verify arrow-key navigation, Enter/Space selection, Escape dismissal, focus return and hover/active visual separation. |
| SC-028 | **Dropdown filtering behavior** | Refine | Improve filtering only within the existing dropdown architecture where supported. Do not reintroduce the retired standalone StudioSearchInput. |
| SC-029 | **Grouped and long option lists** | Add | Add specimens for section headings, dense lists, long labels and empty results using the existing menu engine. |
| SC-030 | **StudioVideoCatalogDropdown and stand-in state** | Refine | Treat the 16:9 stand-in as the dropdown's thumbnail fallback state, not a separate video-selector primitive or duplicate catalog family. |

### D. Choice controls and toggles

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-031 | **StudioChoice semantic contract** | Verify | Confirm whether this is a distinct exported control or a catalog concept. If it aliases radio/checkbox behavior, consolidate its specimen into the appropriate choice family. |
| SC-032 | **StudioSwitch round variant** | Refine | Audit the canonical switch track, handle, travel, checked/unchecked states and proportional geometry. |
| SC-033 | **StudioSwitch rectangular variant** | Refine | Keep the rectangular appearance as a shape variant of StudioSwitch, not a separate switch engine. |
| SC-034 | **StudioCheckbox** | Refine | Standardize square geometry, centered check glyph, keyboard activation and selected/disabled states. |
| SC-035 | **StudioXCheckbox** | Refine | Retain the X-mark as a meaningful checkbox glyph variant with the same semantic and accessibility contract as the checkbox family. |
| SC-036 | **StudioRadio** | Refine | Standardize circular footprint, centered inner dot, group semantics and keyboard selection. |
| SC-037 | **StudioWordToggle horizontal** | Refine | Improve measured text segments and handle boundaries; retain intrinsic-width behavior only where the documented exception applies. |
| SC-038 | **StudioVerticalWordToggle** | Consolidate | Keep vertical orientation as a documented word-toggle variant in the same conceptual family; do not create a parallel toggle system. |
| SC-039 | **Arrow, side and double-side toggle family** | Consolidate | Unify shared rail anatomy and focus behavior while preserving the distinct left, right and double-rail interaction layouts. |
| SC-040 | **StudioBarToggle** | Refine | Improve bar geometry, segment selection and value feedback; document its distinct bar interaction rather than duplicating word-toggle styling. |

### E. Counters and sliders

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-041 | **StudioCounter** | Refine | Standardize the base numeric counter's value typography, increment/decrement affordances and bounds. |
| SC-042 | **StudioSideCounter** | Consolidate | Treat side placement as a counter layout variant sharing the canonical counter behavior and token contract. |
| SC-043 | **StudioLeftCounter** | Consolidate | Treat left placement as a counter layout variant; verify it does not fork numeric behavior or focus styling. |
| SC-044 | **StudioLeftWordCounter** | Refine | Improve text/value cycle readability, state indication and keyboard operation. |
| SC-045 | **StudioDoubleSplitWordCounter** | Refine | Improve the two-rail word/value cycle while preserving its distinct double-split composition. |
| SC-046 | **StudioDoubleSplitSlider** | Refine | Refine track, active fill, thumb, dual rails and numeric readout; verify each supported size. |
| SC-047 | **StudioLeftWordSlider** | Refine | Improve word-based slider labels and numeric right rail while sharing the slider interaction contract. |
| SC-048 | **Slider bounds and precision** | Add | Create min, max, step, precision and out-of-range specimens for slider and numeric controls; keep them as states, not new primitives. |
| SC-049 | **Slider keyboard and touch behavior** | Verify | Test arrow keys, Home/End, pointer dragging, touch targets and screen-reader value announcements. |
| SC-050 | **Counter repeat and boundary behavior** | Verify | Test press/hold repeat, min/max stopping, disabled actions and keyboard activation; do not revive retired inline/split stepper components. |

### F. Buttons and icon actions

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-051 | **StudioButton** | Refine | Audit the canonical button's primary/secondary treatment, dimensions, text alignment, hover, pressed, focus and disabled states. |
| SC-052 | **StudioTwoLineButton** | Refine | Improve two-line hierarchy, line spacing, truncation and vertical centering within the supported button shell. |
| SC-053 | **StudioActionButton** | Refine | Clarify action emphasis, icon/text alignment and busy/disabled behavior without creating another generic button. |
| SC-054 | **Split-button family** | Consolidate | Treat split-left, split-right, double-split and split-two-line forms as variants over the shared split-shell anatomy; preserve distinct action placement. |
| SC-055 | **StudioSquareIconButton** | Refine | Standardize square face geometry, icon inset, skin variants, accessible name and selected treatment. |
| SC-056 | **StudioSquareIconButtonGroup** | Refine | Improve joined-edge geometry, group semantics, roving focus/selection and responsive wrapping; reuse square icon buttons. |
| SC-057 | **StudioCircleIconButton** | Refine | Standardize circular face, icon inset, hit area and selected/disabled states using the same icon-button token system. |
| SC-058 | **StudioPlayPauseButton** | Refine | Verify playing/paused state, accessible action name and icon change without introducing unnecessary motion. |
| SC-059 | **StudioResourceSplitButton** | Consolidate | Keep the resource-specific content composition, but reuse the canonical split-button shell; do not create a second generic split-button family. |
| SC-060 | **Icon glyph and action-label alignment** | Add | Create a shared specimen for icon optical centering, stroke weight, label spacing and accessible names across button shapes. |

### G. Badges, tags and status

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-061 | **Split-badge family** | Consolidate | Treat split-left, split-right and double-split badges as one informational badge family with rail-layout variants, distinct from actionable buttons. |
| SC-062 | **StudioBrainStatusBadge** | Refine | Improve status text, semantic tone and compact fit; keep Brain-specific meaning while reusing shared badge styling. |
| SC-063 | **StudioBrainStatusIndicator** | Refine | Clarify the compact indicator's role relative to the full badge; do not duplicate the full badge when it conveys identical information. |
| SC-064 | **StudioLedBadgeTab** | Refine | Improve LED/tab status and navigation states, including reduced-motion behavior and clear selected state. |
| SC-065 | **StudioSpectrumTag** | Refine | Standardize spectrum color pairing, category label, metadata density and selected treatment. |
| SC-066 | **StudioCloseableBadge** | Refine | Improve close affordance, accessible removal label and compact spacing; keep badge semantics distinct from tag editing. |
| SC-067 | **Tag editor family** | Consolidate | Audit StudioTagEditor and StudioTagInputEditor together. Choose one canonical editing composition and make any retained alternate a thin wrapper or explicitly different workflow. |
| SC-068 | **Spectrum, icon-badge and metric-icon set** | Consolidate | Catalog StudioSpectrumIcon, StudioIconBadge and StudioMetricIcon as one semantic icon family with named roles, not three unrelated icon systems. |
| SC-069 | **Status tone mapping** | Add | Map informational, success, warning and danger tones consistently across badge, alert and toast components. |
| SC-070 | **Tag wrapping, overflow and density** | Add | Add realistic short, long, many-tag and overflow specimens to the existing tag editor/tag family rather than adding another tag primitive. |

### H. Modules, frames and accordion structures

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-071 | **StudioTopSplitModule** | Refine | Standardize header rail variants, divider ownership and content alignment; retain the existing module primitive. |
| SC-072 | **StudioCollapsingSplitModule** | Refine | Verify expanded/collapsed body, stationary icon rail, border continuity and no label leakage. |
| SC-073 | **StudioCollapsingTwoLineModule** | Refine | Improve two-line header hierarchy and collapsed-state truncation without duplicating the split-module engine. |
| SC-074 | **StudioInterModule and two-line variant** | Consolidate | Treat StudioTwoLineInterModule as a documented variant of the inter-module family if its behavior differs only by header layout. |
| SC-075 | **StudioMultiSectionModule** | Refine | Improve section boundaries, headings, collapse behavior and responsive stacking; reuse shared module anatomy. |
| SC-076 | **StudioSplitAccordion** | Refine | Improve split header/action rail and expanded body; retain its distinct split-accordion interaction. |
| SC-077 | **StudioPanelAccordion** | Refine | Standardize panel accordion behavior and determine whether it can share the common accordion state/accessibility layer with StudioSplitAccordion. |
| SC-078 | **StudioUploadFrame** | Refine | Improve 16:9 preview, empty/selected/uploading/error states, filename placement and keyboard file selection. |
| SC-079 | **Split icon section and tone icon-title module** | Consolidate | Audit StudioSplitIconSection and StudioToneIconTitleModule as header/section composition variants; avoid parallel icon-title primitives if only shell geometry differs. |
| SC-080 | **Module width, collapse and mobile geometry** | Add | Create responsive specimens for full-width rows, nested modules, narrow viewports and reduced-motion collapse behavior. |

### I. Reusable compositions and specialist specimens

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-081 | **StudioComponentGrid family** | Consolidate | Treat Grid, Cell and Row as one layout family with three structural exports; demonstrate responsive columns and cell spans. |
| SC-082 | **StudioLayoutBuilder family** | Consolidate | Unify StudioLayoutBuilder and the confirmed-module layout-builder specimen as one composition workflow; keep catalog chrome out of the primitive API. |
| SC-083 | **StudioPublishingCard** | Refine | Improve metadata hierarchy, status, options and action layout while keeping embedded dropdowns/buttons in their own families. |
| SC-084 | **StudioDataVisualModule** | Refine | Improve chart/stat/controller hierarchy and responsive data density; keep the composition distinct from generic grid or module shells. |
| SC-085 | **StudioChatComposerDock** | Refine | Improve message entry, send action, attachment/action slots and mobile keyboard-safe layout. |
| SC-086 | **StudioChatResponseShell** | Refine | Improve response body and action slots; do not restore the retired StudioChatActionGroup because the shell already owns its action slot. |
| SC-087 | **StudioResponseMetaRow** | Refine | Improve compact metadata hierarchy and status alignment; keep it a child composition, not a second response shell. |
| SC-088 | **Calendar primitive family** | Route/verify | Treat event chip, multi-day bar, thumbnail chip and media rail as one specialist calendar family. Confirm the Calendar domain owns behavior; Studio Controls supplies reusable visual primitives only. |
| SC-089 | **StudioDailyOracleModule** | Route/verify | Keep the product-specific module out of the generic primitive backlog unless it is reduced to a genuinely reusable module composition; coordinate ownership with the Daily Oracle feature domain. |
| SC-090 | **StudioInteractiveChecklist** | Route/verify | Confirm whether this is a reusable checklist primitive or a feature workflow composition. Route task/workflow semantics to their owning domain and keep only reusable presentation primitives here. |

### J. Overlays, feedback and accessibility

| ID | Design idea | Action class | Design and action required |
|---|---|---|---|
| SC-091 | **StudioTooltip** | Refine | Verify trigger, placement, collision handling, delay, keyboard/focus access and non-hover alternatives. |
| SC-092 | **StudioPopover** | Refine | Improve anchored content layout, placement collision, outside-click/Escape dismissal and focus management. |
| SC-093 | **StudioModal** | Refine | Create a complete production-backed modal specimen with title, body, actions, backdrop, focus trap and responsive sizing. |
| SC-094 | **StudioDrawer** | Refine | Create a separate drawer specimen with edge placement, scroll containment, close action and mobile sizing. |
| SC-095 | **StudioAlert** | Refine | Create distinct informational, success, warning and danger examples with semantic announcement behavior. |
| SC-096 | **StudioToastStack** | Refine | Improve stacking, dismissal, duration, pause-on-hover/focus and screen-reader announcement behavior. |
| SC-097 | **Overlay stacking and collision rules** | Add | Verify z-index, viewport collision, nested overlay precedence, scroll locking and portal behavior across tooltip/popover/modal/drawer. |
| SC-098 | **Keyboard and focus accessibility audit** | Verify | Test tab order, visible focus, Escape behavior, focus return, accessible names, roles and screen-reader announcements across all interactive families. |
| SC-099 | **Reduced-motion and transition contract** | Verify | Audit animation duration, collapse motion, hover/pressed effects and prefers-reduced-motion behavior; retain no-motion defaults unless explicitly approved. |
| SC-100 | **Mobile, touch and zoom behavior** | Verify | Run narrow-screen, touch-target, orientation and 200% zoom checks. Preserve established title typography and fix layout rather than shrinking text. |

## 5. CPL representative requirements

For each distinct family/variant that remains part of the active Confirmed library:

1. Use the real production export; never substitute a catalog-only visual replica.
2. Give every public value export a representative according to the catalog coverage rule. For variants sharing one export, show the variants under that component's specimen rather than creating fake exports.
3. Label compatibility aliases as compatibility; they do not count as new canonical implementations.
4. Include supported size tiers and actual supported skins only. Do not imply every primitive supports every size or state.
5. Show interaction states that the component actually implements: default, hover, focus, active, selected, disabled, loading, validation or status as applicable.
6. Include source provenance and family placement.
7. Verify desktop and mobile behavior, keyboard access and reduced motion where applicable.
8. Record rendered screenshots and analyze them. A source-level specimen alone is not visual certification.

## 6. Implementation order

1. **Inventory and API reconciliation:** compare public exports, required catalog exports, actual rendered specimens and compatibility wrappers. Resolve the missing/underrepresented inventory items first.
2. **Shared foundations:** VT12 colors, surface tints, borders, focus, sizes, typography and split-shell geometry.
3. **Fields and dropdowns:** correct canonical text fields, split variants, menu behavior and selection states.
4. **Controls and buttons:** consolidate toggle/counter/slider/button foundations and verify each meaningful variant.
5. **Badges and modules:** unify shared shells while preserving informational/action semantics.
6. **Compositions and specialist routing:** confirm ownership for Calendar, Daily Oracle, Checklist, Brain and Publishing dependencies.
7. **Overlays and accessibility:** certify tooltip/popover/modal/drawer/alert/toast behavior and cross-overlay stacking.
8. **CPL completion:** ensure every public value export has a production-backed representative and every retained variant is visibly documented.

Work on a short-lived feature branch and use the existing Studio work protocol. Before implementation, create an OPEN work receipt; after implementation, record exact paths, commit, tests, screenshots, remaining gaps and next action. Do not update task status to done without evidence.

## 7. Acceptance criteria

- [ ] The Confirmed Component Inventory is reconciled against `src/studio-ui/index.ts`, `CONFIRMED_CATALOG_REQUIRED_EXPORTS` and the actual production catalog.
- [ ] Each duplicate/alias relationship has a documented canonical owner and compatibility disposition.
- [ ] No retired component is reintroduced.
- [ ] The 100 entries remain distinct design actions rather than duplicate component names or speculative families.
- [ ] Every retained public value export has a production-backed CPL representative.
- [ ] Every composition is assigned to the correct owning domain.
- [ ] VT12 palette and current no-black widget/control contract are respected.
- [ ] Runtime, keyboard, mobile and reduced-motion checks are completed where relevant.
- [ ] Evidence and work receipts are recorded under the existing Studio Controls work system.

## 8. Source authorities reviewed

- `docs/domains/STUDIO_CONTROLS.md`
- `docs/ui/STUDIO_CONFIRMED_COMPONENT_INVENTORY.md`
- `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md`
- `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md`
- `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md`
- `docs/ui/studio-work/README.md`
- `docs/ui/studio-work/AGENT_PROMPT.md`
- `docs/ui/studio-work/tasks.json`
- `src/studio-ui/index.ts`
- `src/components/studio-hub/confirmedCatalogTaxonomy.ts`
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`

**Audit limitation:** This is a source and taxonomy reconciliation. It does not certify the computed browser appearance or runtime interaction of every component. No source component was deleted or renamed as part of this document.
