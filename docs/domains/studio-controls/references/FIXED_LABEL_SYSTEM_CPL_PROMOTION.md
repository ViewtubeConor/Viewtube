# Fixed-label system — CPL promotion selection

**Date:** 2026-12-20  
**Status:** Selected design direction / implementation scope  
**Target branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Working branch:** `docs/fixed-label-cpl-promotion-2026-12-20`

## Decision

Promote a small, coherent set of fixed-label treatments from the 25-concept standalone design study. Keep the label's semantic purpose constant: it permanently names or classifies the contents of the component. It is not placeholder text, a value, a tooltip, or an action.

Do not create a second input or textarea family. The canonical `StudioTextInput` and `StudioTextArea` already expose `variant="fixed-label"` alongside their simple and floating-label variants. Preserve those APIs and their existing field geometry, focus behavior, and typography.

For non-field components, prefer one reusable fixed-label wrapper/composition around existing production primitives rather than adding label markup independently to every control. The wrapper must not own or replace the wrapped component's border, focus ring, interaction, sizing, split rails, or internal dividers.

## Five treatments selected for promotion

| Treatment | Visual contract | Best use |
|---|---|---|
| **Edge Tab** | Pair-A filled title tab, black perimeter, attached to the top edge; canonical default | Split-left dropdown, top-split module |
| **Inset Chip** | Compact label block inset within the component's top area; Pair B or neutral surface option | Arrow toggle, text box |
| **Full-width Rule** | Persistent category strip with a bottom rule; label text left-aligned | Slider, double-split module |
| **Vertical Rail** | Narrow fixed side title with vertical writing; Pair B fill and shared black divider | Split accordion |
| **Corner Tag** | Small anchored top-right title, square or lightly rounded; optional borderless variant | Bar toggle and dense controls |

These five are intentionally different in hierarchy and placement. Other concepts from the study remain exploratory rather than becoming production variants immediately.

## Component application matrix

| Existing production component | Fixed-label treatment | Ownership rule |
|---|---|---|
| `StudioSplitLeftDropdown` | Edge Tab | Dropdown owns menu, trigger, rail, and open state; label wrapper only names the menu contents. |
| `StudioArrowToggle` | Inset Chip | Toggle owns its arrow, state, and geometry. |
| `StudioBarToggle` | Corner Tag | Toggle owns track, thumb, state, and tooltip behavior. |
| `StudioSlider` / `StudioDoubleSplitSlider` | Full-width Rule | Slider owns track, thumb, value, and keyboard behavior. |
| `StudioTextInput` | Existing fixed-label variant; Edge Tab canonical | Preserve `StudioTextInput variant="fixed-label"`. |
| `StudioTextArea` | Existing fixed-label variant; Edge Tab canonical | Preserve `StudioTextArea variant="fixed-label"`; retain the multiline minimum surface and textarea-specific type scale. |
| `StudioTextBox` | Inset Chip | Text box retains its display-only semantics and existing border/fill contract. |
| Double-split module | Full-width Rule | Module owns its two content regions and shared divider geometry. |
| `StudioTopSplitModule` | Edge Tab | Module owns the top band and split content; label is a wrapper-level category title. |
| `StudioSplitAccordion` | Vertical Rail | Accordion owns selection, keyboard interaction, animation, and panel sizing. |

## Global defaults and intentional departures

- Retain the five Studio size brackets: Supreme 60px, Standard 44px, Compact 28px, Mini 20px, Micro 12px.
- Host controls continue to own their native size support. Do not imply every wrapped component supports every tier; in particular, the canonical textarea family excludes Micro.
- Default label fill uses Pair A; Pair B is an alternate treatment, not a new color system.
- Default label text is black, uppercase, Inter, weight 1000.
- Default label perimeter/divider is the global black stroke at the host tier. Borderless underline and quiet inset variants are explicit treatment choices, not accidental missing borders.
- No shadows, pseudo-shadow layers, or press/hover transforms.
- Labels remain visible when the control is focused, filled, selected, disabled, or collapsed.
- The label must not obscure the editable value, slider track, toggle thumb, dropdown value, module title, accordion content, or keyboard focus outline.
- A label is not a tooltip. The bar-toggle tooltip remains separate contextual help.
- For split components, the wrapper must not add a second perimeter or duplicate a shared internal divider.

## Required implementation sequence

1. Add a reusable fixed-label wrapper/composition with the five treatments above, using existing Studio tokens and size contract.
2. Add focused tests for treatment rendering, stable label visibility, accessible association, and non-interference with child interaction/geometry.
3. Add production-backed specimens for all ten rows in the Confirmed Primitive Library, using the existing component exports.
4. Keep the Text Fields inventory entries canonical; do not add duplicate input or textarea families.
5. Run the focused label/CPL tests, typecheck, and build. Then visually inspect all ten applications at representative desktop and mobile widths and at each supported host size tier.
6. Update the source-backed Confirmed inventory only after the production specimens and exports exist.

## Acceptance criteria

- Exactly one reusable label wrapper owns the non-field fixed-label presentation.
- Existing input and textarea fixed-label variants remain canonical and do not regress.
- The ten requested host components are represented with real production primitives, not static lookalikes.
- Each specimen clearly distinguishes its label from the control's value/content and from any tooltip.
- Five size brackets and Pair A / Pair B controls are visible in the reference/design surface.
- No duplicate component families, duplicate borders, duplicate split dividers, or new global styling exceptions are introduced without explicit justification.
- Tests, typecheck, build, and browser review results are reported separately; no visual certification is inferred from source presence alone.

## Source-backed starting points

- `src/studio-ui/primitives/StudioTextInput.tsx` — canonical simple, floating-label, and fixed-label input variants.
- `src/studio-ui/primitives/StudioTextArea.tsx` — canonical simple, floating-label, and fixed-label textarea variants.
- `src/studio-ui/primitives/StudioControls.tsx` — dropdown, text box, and shared control primitives.
- `src/studio-ui/primitives/StudioValueToggles.tsx` — arrow and bar toggle family.
- `src/studio-ui/primitives/StudioSplitAccordion.tsx` — split accordion behavior and layout.
- `src/studio-ui/index.ts` — public Studio exports.
- `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx` — active production specimen catalog.
- `src/components/studio-hub/confirmedCatalogTaxonomy.ts` — family and specimen inventory.
