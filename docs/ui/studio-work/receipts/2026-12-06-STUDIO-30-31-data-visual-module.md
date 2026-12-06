# Unified Data Visual module + CPL representatives

- Receipt: R-2026-12-06-30
- Status: OPEN
- Tasks: STUDIO-30, STUDIO-31
- Branch/Commit: fix/studio-controls-regression-recovery-2026-10-31 @ pre-pass

## Pre-work (write and save BEFORE editing code)

Prompt (verbatim):
> make a plan to design a new unified standard default data visuals module for all of the data visuals charts and graphs on the analytics page but in the studio controls primitive and component design style. The modules should be a large split left module with a top right controller that can contain anywhere from 1-3 columns in each row and up to 4 rows in the top right section. The module bodies will contain the current bodies of the data visuals and underneath the header section is a stats bar analytics section.
> [follow-up] is the new data visuals module in the confirmed primitive library?

Target:
- Design A default composition: split-left rail + title | controller grid (≤4×3) + stats bar + chart body slot + optional insight
- Document B/C alternates
- Confirmed Primitive Library representative (not impost-only)

Existing authorities read:
- AGENT_PROMPT + README sovereign order
- src/styles/data-visual-canvas.css (viewport/geometry ownership already exists)
- Analytics screenshots (Shorts Retention, Engagement Pulse, Revenue Efficiency)

Existing work checked:
- data-visual-canvas.css owns canvas aspect/overflow; does not define module chrome
- No StudioDataVisualModule composition CSS/TSX on branch yet
- Conversation HTML specimen only (not in repo catalog)

Convergence decision:
- Module chrome composition is new owner: studio-data-visual-module.css (+ later TSX)
- Canvas remains data-visual-canvas.css
- Catalog specimen must eventually import production composition; this pass adds CSS + evidence HTML under docs/studio/component-library/

Files likely affected:
- src/styles/studio-data-visual-module.css (new)
- src/styles/studio-control-entry.css or app entry import
- docs/studio/component-library/data-visual-module-compositions.html (evidence)
- Later: StudioHubConfirmedPrimitiveCatalog / entry.tsx family row

Acceptance criteria:
- Design A structure expressible in CSS composition classes
- Controller grid supports 1–3 cols × up to 4 rows
- Stats bar under header
- Body is a slot (does not own chart geometry)
- Evidence file in docs/studio/component-library/
- CPL live React representative tracked as remaining if not landed this pass

Verification to run:
- Visual review of specimen HTML
- Import cascade does not break existing studio entry

Known blockers:
- Full React catalog family row may need separate follow-up if catalog API is data-driven

## Post-work (fill when done; set Status: CLOSED)

Canonical owner:
Files changed:
Before/after screenshots:
Tests/build/runtime evidence:
Fixed:
Remaining:
Blocked/at-risk:
Exact next action:
