# Phase 2 execution receipt: Word Toggle family import-first slice

**Date:** 2026-12-10
**Branch:** `feat/cpl-phase2-word-toggle-import-first-2026-12-10`
**Parent:** PR #45 head `a3c5340d07890c7653e49b75e173568cab3af517`
**Route:** `/development` → Confirmed Primitive Library
**Scope:** `StudioWordToggle` and `StudioVerticalWordToggle` only

## Changes

- Added `confirmedSpecimenRegistry.ts` as the canonical source for both toggle primitives: five size tiers, four skins/variants, initial state, representative props, non-default settings and provenance.
- Added `confirmedToggleSpecimens.tsx`, a shared rendering layer that imports the real exported primitives and applies the registry defaults.
- Changed both Representatives rows and the Word Toggle / Vertical Word Toggle family modules to use the same specimen exports. The catalog no longer hand-writes either toggle primitive's JSX in those two surfaces.
- Added component markers to each family specimen and a semantic `data-variant` so the parity probe can pair individual skins/variants without measuring a containing row.
- Left the primitive implementations and CSS untouched. No visual redesign or token changes are part of this slice.

## Coverage and browser verification

Each family now has one representative plus 20 module specimens (five tiers × four skins/variants), with all specimens registered for the parity probe.

| Family | Representative tier | Measured representative height | Module specimens | Matching module tier | Style divergences |
|---|---|---:|---:|---:|---:|
| Word Toggle | Standard / solid | 44px | 20 | 4 skins at 44px | 0 |
| Vertical Word Toggle | Compact / primary-secondary | 62.97px | 20 | 4 variants at ~63px | 0 |

Browser smoke test completed at 1280px and 390px. Both representative controls remained interactive: the horizontal word selection and vertical switch each changed state. No browser page errors were observed.

The probe also completed against `/development`:

| Viewport | Matches | Representative tiers without module match | Module-only tiers | Unverified targets | Mismatched targets | Divergences | Context mismatches | Wrapper fallbacks |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1280px | 77 | 26 | 237 | 0 | 6 | 1 | 1 | 0 |
| 390px | 70 | 33 | 248 | 0 | 8 | 1 | 1 | 0 |

Those aggregate counts include the entire library and are not a toggle-family defect count. For each migrated toggle family, the representative's matching tier is `MATCH` at both viewports (one match, 19 module-only tiers, zero divergences, zero missing module tiers, zero unverified targets). The 19 module-only rows are the other sizes and skin/variant combinations not shown in the single representative row; they are coverage variants, not automatic drift.

## Verification

- `npx vitest run src/components/studio-hub/confirmedToggleSpecimens.test.tsx`: **5 passed**.
- `node --test scripts/audit/cpl-parity-static.test.mjs`: **11 passed**.
- Focused existing catalog checks for the representative ledger and five-size/four-variant module layout: **5 passed**.
- `npx tsc --noEmit --pretty false`: passed.
- `npm run build`: passed.
- Full studio catalog suite: 37 failures / 42 passes. The previous measured baseline at `e240b02` had the same 37 failures / 36 passes; no additional failures were introduced by this slice.
- `npm test`: 49 passed / 3 failed before Vitest starts. The PR #45 parent reproduces the same three failures in `server/account-credit-reservations.test.mjs` (settlement exceeds reserved ceiling); these are unrelated to Studio Controls.

## Phase status

This completes the first Phase 2 family slice, not Phase 2 as a whole. Next in taxonomy order: counters. No production CSS changes, deployment, or merge was performed.
