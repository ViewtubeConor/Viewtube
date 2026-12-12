# VT 12 Color-Role Conflict and Migration Plan

**Status:** Confirmed policy conflict; replacement palette mapping requires design validation  
**Audit branch:** `audit/studio-controls-system-complete-2026-12-11`

## 1. Governing rule

Studio Controls widget text, strokes, and borders must not use black. This applies to:
- Text and labels.
- Input text and text strokes.
- Icon/glyph strokes.
- Borders, outlines, and control perimeters.
- Focus-state text/glyph treatments.

This rule does **not** automatically prohibit black fills. Black-fill variants are a separate design decision and must not be removed merely because the no-black rule applies to text/strokes/borders.

## 2. Confirmed source conflict

The current system encodes black at multiple layers:

### Token layer
`src/studio-ui/tokens.ts` assigns `#000000` to semantic roles including:
- `STUDIO_COLOR_ROLES.border`
- `STUDIO_COLOR_ROLES.activeText`
- `STUDIO_COLOR_ROLES.focusGlyphStroke`
- Focus/default field text and border roles.

### Component defaults
`src/studio-ui/primitives/StudioControls.tsx` defines global stroke defaults and variant contracts that use black strokes and black text.

### CSS layer
Black text/stroke/border declarations appear in shared system and field stylesheets and in component-specific styles, including Tag Editor Box and Labeled Double Side Toggle.

### Test layer
`scripts/audit/studio-controls-system-audit.test.mjs` asserts black focused text and glyph strokes. The test currently preserves the contradictory implementation.

This is a system-level policy conflict, not a single CSS exception.

## 3. Proposed semantic color roles

Use the existing VT 12 palette pair as the source of color. Do not hardcode replacement colors independently in each component.

| Semantic role | Purpose | Proposed mapping |
|---|---|---|
| `controlPrimary` | Primary control fill | Existing `--pair-a` / primary token |
| `controlSecondary` | Secondary control fill | Existing `--pair-b` / secondary token |
| `textOnPrimary` | Text on primary fill | Contrasting secondary-pair role, validated against the active palette |
| `textOnSecondary` | Text on secondary fill | Contrasting primary-pair role, validated against the active palette |
| `textOnTransparent` | Text on transparent surfaces | Explicit palette foreground role |
| `borderOnPrimary` | Border around primary-filled control | Contrasting secondary-pair role |
| `borderOnSecondary` | Border around secondary-filled control | Contrasting primary-pair role |
| `borderOnTransparent` | Border around transparent control | Explicit palette outline role |
| `glyphOnPrimary` | Icon stroke on primary fill | Matching contrast role |
| `glyphOnSecondary` | Icon stroke on secondary fill | Matching contrast role |
| `focusGlyph` | Focus-state icon/glyph stroke | Explicit focus palette role |
| `fieldText` | Editable field text | Explicit field foreground role |

The pair assignment above is a semantic starting point, not an assertion that every arbitrary pair has sufficient contrast. The final mapping must be validated across all supported VT 12 palette combinations.

## 4. Migration sequence

### Phase A — Establish the contract
- Add the semantic role tokens to the canonical token layer.
- Define the allowed role combinations for primary, secondary, transparent, field, and focus surfaces.
- Add a machine-readable list of allowed color tokens for text/stroke/border declarations.
- Add contrast checks for every supported palette pair.

### Phase B — Migrate shared defaults
- Replace black border, active-text, field-text, and focus-glyph roles in `tokens.ts`.
- Replace black stroke/text defaults in `StudioControls.tsx`.
- Preserve intentional black fills unless separately rejected.

### Phase C — Migrate CSS ownership
- Update `studio-control-system.css`, `studio-control-fields.css`, and `studio-text-input.css`.
- Update component-owned stylesheets.
- Remove compensating overrides that exist only to restore black after another token layer changes.
- Preserve responsive and reduced-motion behavior while changing only color declarations.

### Phase D — Update tests and governance
- Replace assertions that require `#000` with semantic-token assertions.
- Add a policy test that fails on literal black in widget `color`, `-webkit-text-fill-color`, `-webkit-text-stroke-color`, `border-color`, `border`, `outline-color`, and SVG `stroke` declarations.
- Allow explicitly documented non-widget exceptions; do not blanket-ignore an entire stylesheet.
- Ensure CSS-in-JS and inline styles are included.

### Phase E — Visual verification
- Render all five size tiers.
- Verify active/inactive, focused/unfocused, hover, disabled, selected, and empty/populated states.
- Verify all 12 palette combinations or the actual supported pair matrix.
- Check contrast and legibility on desktop and mobile.
- Re-run CPL parity after the token changes.

## 5. Guardrails

- Do not globally replace `#000` with `var(--pair-a)` or `var(--pair-b)`.
- Do not change black fills under the no-black text/stroke/border rule without a separate decision.
- Do not preserve black text merely because an existing test asserts it.
- Do not remove a CSS declaration until its component and state ownership are known.
- Keep the semantic token layer authoritative; component styles should consume roles, not redefine them.

## 6. Acceptance criteria

1. No widget text, border, outline, input stroke, or icon stroke resolves to black.
2. No shared token defines black as a widget text/stroke/border role.
3. Tests assert semantic roles and palette behavior, not historical black literals.
4. All supported primary/secondary combinations remain legible.
5. No regression in size tiers, focus behavior, split geometry, or CPL parity.
6. Any exception is documented, scoped, and explicitly approved.
