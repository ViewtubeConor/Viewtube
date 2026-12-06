# Shared focus contract — toggles, counters, bar, sliders

- Receipt: R-2026-12-06-28
- Status: needs-verification
- Tasks: STUDIO-28, STUDIO-29
- Branch/Commit: fix/studio-controls-regression-recovery-2026-10-31 @ aa0bce8

## Pre-work (write and save BEFORE editing code)

Prompt (verbatim):
> update the following : Arrow toggle side toggle double side toggle studio counter side counter left word counter left counter double split word counter should all use the same black text and secondary outline stroke focus modes system from a single design import source. The bar toggle and both sliders should import the secondary outline stroke from the same source.

Target:
- Single import source for black focus text + secondary outline on listed toggles/counters
- Bar toggle + both sliders use secondary outline from same source
- Remove competing primary (pair-a) focus rings on counter rail buttons

Existing authorities read:
- docs/ui/studio-work/AGENT_PROMPT.md
- src/studio-ui/tokens.ts (STUDIO_FOCUS_INTERACTION_TOKENS)
- src/styles/studio-control-shared-focus-contract.css (already present + imported in entry)
- src/styles/studio-control-system.css (still had outline: 2px solid var(--pair-a) on counter buttons)

Convergence decision:
- Keep studio-control-shared-focus-contract.css as sole selector contract
- Kill residual pair-a rings via corrections layer (loads last)

## Post-work

Canonical owner: `src/styles/studio-control-shared-focus-contract.css` (+ corrections override)

Files changed:
- `src/styles/studio-control-corrections-10-31.css` — counter button `:focus-visible { outline: none }` wins over system.css pair-a rings

Before/after screenshots:
- Not captured in this pass (agent has no runtime browser against the app). Marked needs-verification.

Tests/build/runtime evidence:
- Source check: shared focus contract already imported in `studio-control-entry.css`
- Source check: system.css still contains the old pair-a rule; corrections neutralize it at cascade end
- Runtime screenshot of counter/bar/slider focus still required

Fixed:
- Competing primary focus rings on StudioCounter / SideCounter / LeftCounter rail buttons

Remaining:
- Desktop + mobile focus screenshots for arrow/side/double-side, counters, bar, both sliders
- Optionally delete the dead pair-a rule from system.css in a follow-up cleanup (STUDIO-22)

Blocked/at-risk:
- Cannot mark done until screenshots analyzed per AGENT_PROMPT

Exact next action:
- Run app, focus each control family, save before/after, describe in this receipt, then set Status: CLOSED and ledger `needs-verification` → `done`
