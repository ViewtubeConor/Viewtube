# Brain Home + Chat Redesign — Task Checklist

**Status:** Open — design prototype and implementation not yet delivered  
**Plan:** `plan.md`  
**Base branch:** `fix/studio-controls-regression-recovery-2026-10-31`

## Design exploration
- [ ] Create standalone light-mode HTML design explorer with five genuinely different full-page layouts.
- [ ] Use the Studio Controls visual contract: VT12 semantic pairs, colored borders/text, flat geometry, Inter-heavy uppercase control labels, established size tiers.
- [ ] Include responsive desktop/tablet/mobile behavior.
- [ ] Include compact/collapsible navigation and an independent transcript scroll region.
- [ ] Include full-width User and Brain message metadata dividers.
- [ ] Include fixed bottom composer and accessory row.
- [ ] Mark illustrative metrics/status values as placeholders, never live data.
- [ ] Review all five concepts and select a direction with the user.

## Source audit before production code
- [ ] Re-read current route ownership and current default branch head.
- [ ] Audit current Brain page, conversation persistence, BrainRuntime, context broker/resolver, capability registry, prompt registry, evidence drawer, runtime panel, answer modules, learning/outcome owners.
- [ ] Audit current Studio primitive exports and Confirmed Primitive Library for every control/composition needed.
- [ ] Classify each planned Brain composition as implemented, partial, absent, retired, or backend-blocked.
- [ ] Write a UI-consistency page checklist from current source patterns before implementation.

## Production implementation
- [ ] Replace the existing Brain frontend with the selected new shell; do not embed or link to old Brain pages.
- [ ] Implement compact navigation, responsive drawer, header, and route-level replacement.
- [ ] Implement the conversation renderer and full-width colored role/status modules.
- [ ] Implement pinned composer using canonical Studio field/control primitives.
- [ ] Wire only existing verified Brain service APIs.
- [ ] Implement context/evidence/provenance/receipt presentation from canonical data.
- [ ] Ensure all actions are functional and state labels reflect actual runtime receipts.
- [ ] Add responsive, keyboard, focus, reduced-motion, and screen-reader behavior.

## Verification
- [ ] Focused component and interaction tests.
- [ ] Typecheck and production build.
- [ ] Desktop/tablet/mobile screenshots.
- [ ] Keyboard-only, focus, IME, long transcript, and mobile keyboard checks.
- [ ] Confirm no duplicate scroll owner or permanent narrow navigation column.
- [ ] Confirm no black widget/control text, strokes, or borders.
- [ ] Confirm no local duplicate Studio control implementations.
- [ ] Record branch, commit, changed files, tests, screenshots, and remaining work in a receipt.
