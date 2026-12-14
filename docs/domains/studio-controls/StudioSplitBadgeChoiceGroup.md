# StudioSplitBadgeChoiceGroup

**Status:** Implemented on feature branch; runtime verification pending.  
**Canonical owner:** Studio Controls.  
**First consumer:** Vault Asset Library media-type filter.

## Purpose

A reusable, mutually exclusive choice group whose individual options use the split-left badge visual anatomy. It is intended for compact categorical navigation/filter choices where each option needs both an icon and a text label.

## Contract

- Each option is a native button with its own left icon rail and text face.
- The group uses controlled `value` and `onValueChange` props.
- Exactly one option is exposed as pressed when the controlled value matches an option.
- Each option can be disabled independently; the entire group can also be disabled.
- Options remain in one horizontal row while they fit, then wrap naturally to subsequent rows without horizontal clipping.
- The component does not own or implement the consumer's filter state.

## Color contract

All colors inherit the existing Studio primary/secondary pair. No per-consumer hard-coded palette is allowed.

- Selected label and icon: black.
- Unselected label: 50% white mixed with the global primary/accent color.
- Unselected icon: 50% white mixed with the global secondary color.
- The left rail uses the global secondary color.
- Borders and internal divider use the canonical black Studio stroke.

## Sizing and accessibility

The initial default is compact sizing, suitable for the Vault top subtoolbox. The group has an accessible name and each option is a native button with `aria-pressed`. Keyboard focus remains visible. Reduced-motion preferences are respected.

## Verification gates

Before merge, run the focused Studio Controls tests, TypeScript check, production build, and browser review at desktop and narrow mobile widths. Confirm wrap behavior, no clipping/overlap, selected/unselected color states, keyboard operation, and Vault filter state changes.
