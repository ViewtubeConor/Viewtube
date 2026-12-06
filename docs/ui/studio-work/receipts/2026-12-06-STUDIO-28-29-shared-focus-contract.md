# Shared focus contract — toggles, counters, bar, sliders

- Receipt: R-2026-12-06-28
- Status: OPEN
- Tasks: STUDIO-28, STUDIO-29
- Branch/Commit: fix/studio-controls-regression-recovery-2026-10-31 @ pre-pass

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
- src/styles/studio-control-system.css (still has outline: 2px solid var(--pair-a) on counter buttons)

Existing work checked:
- Shared focus contract file and entry import already on branch
- Word-counter focus text already uses --vt-studio-focus-text-color
- Residual divergence: system.css counter button focus-visible primary ring

Convergence decision:
- Keep studio-control-shared-focus-contract.css as sole selector contract
- Kill residual pair-a rings via corrections layer (loads last) rather than rewriting 319KB system.css

Files likely affected:
- src/styles/studio-control-corrections-10-31.css
- (optional) scripts/audit if assertions need update

Acceptance criteria:
- No `outline: 2px solid var(--pair-a)` on .vt-studio-counter / side-counter focus-visible buttons
- Shell focus outline uses --vt-studio-focus-outline-stroke + secondary color
- Focus text uses --vt-studio-focus-text-color (#000)
- Bar + double-split + left-word slider focus-within use shared secondary outline

Verification to run:
- grep for pair-a counter focus rings = none
- audit scripts for focus contract when available
- Runtime before/after screenshots of counter + bar + slider focus (pending)

Known blockers:
- Screenshot analysis not yet available in this agent session

## Post-work (fill when done; set Status: CLOSED)

Canonical owner:
Files changed:
Before/after screenshots (paths + what was seen when opened):
Tests/build/runtime evidence:
Fixed:
Remaining:
Blocked/at-risk:
Exact next action:
