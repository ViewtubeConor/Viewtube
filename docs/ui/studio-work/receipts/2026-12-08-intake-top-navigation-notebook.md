# Intake: sliding-accordion top navigation (notebook, 2026-12-08)

- Receipt: R-2026-12-08-01
- Status: OPEN
- Tasks: STUDIO-33, STUDIO-34, STUDIO-35, STUDIO-36
- Branch/Commit: fix/studio-controls-regression-recovery-2026-10-31 @ intake only (no code changed)

## Pre-work (intake; written before any code)

Prompt (verbatim transcription of the notebook photo; the message had no typed text):
- Top of page: "4 SIZES WITH DEFAULTS + SETTINGS AND OPTIONS TO CHANGE". Sketch table, rows MOBILE / TABLET / SCREEN / BIG-SCREEN with columns that read: "NO SCROLL BAR" | "ONE SUB, COLUMN WIDE" | "1 WIDGET", "2 WIDGETS" | "TOP NAV ACCORD" + "SIDE OR TOP BUTTONS OR ACCORD"; SCREEN "12 SUBS" -> "4"; BIG-SCREEN "12 1/2 + 3 SUBS" -> "4 ORS" (handwriting partly ambiguous; two phone/tablet outline sketches at left).
- Wireframe of a bar: [back chevron] [VIEW TUBE logo] [4-square dashboard icon] [DASHBOARD] [calculator-like icon] [clapperboard icon] [video/door icon] [ACCOUNT v] [3-line menu icon], with a thin connected strip of small tab marks underneath.
- "CHANGE TOP NAVIGATION TO SLIDING ACCORDIAN DESIGN WITH CONNECTED SMALL NAV MAP CONNECTED UNDER THAT SHOWS ALL BUTTONS + HIGHLIGHTS SELECTED. APX. 2:1 RECTANGLE. VIEW TUBE LOGO FIXED LEFT + ACCOUNT DROPDOWN BOX + "GREEN LINES" ICON BUTTON FOR OPENING LARGE VERTICAL NAVIGATION FIXED RIGHT"
- "ADD NEW "MOUSE HOVER" DESIGN VARIANT / VERSION OF THE COMPONENT TO THE STUDIO UI SYSTEM + CPL THAT OPENS SECTION WHEN ICON IS HOVERED. TEXT AND OR ICON TURNS BLACK WHEN SELECTED. ADD SMALL SMOOTH POP / SIZE GROWTH ANIMATIONS TO TEXT/ICONS FOR HOVER + CLICK"
Target: new Studio UI primitive (sliding accordion top navigation + nav map + hover variant) in the primitive system and the Confirmed Primitive Library; later production wiring into the app top bar.
Existing authorities read: workbook, studio-work README/AGENT_PROMPT.
Existing work checked (prior art): `StudioSplitAccordion`, `StudioPanelAccordion`, `StudioMultiSectionModule` (accordion primitives); production top bar is `src/components/navigation/AdaptiveNavigationShell.tsx` (+ `adaptive-navigation.css`, `ApplicationAccountMenu.tsx`, `navigationContract.ts`) which already has top/sidebar layouts and a mobile mode. No existing sliding-accordion top-nav primitive.
Convergence decision (proposed, not started): build the primitive from the existing split/accordion primitives and consume `navigationContract.ts` for items; do not fork the shell. Production wiring is a separate gated task.
Open questions for the user: (1) primitive + CPL specimen only, or also wire into the live top bar now; (2) meaning of the 4-size table columns; (3) what the "small nav map" shows when the bar is collapsed; (4) icon for the "green lines" button (existing hamburger?).
Acceptance criteria: to be fixed after the answers above.
Known blockers: none; waiting on scope answers.

## Post-work (fill when done; set Status: CLOSED)

Canonical owner:
Files changed:
Before/after screenshots (paths + what was seen when opened):
Tests/build/runtime evidence (commands and results; baseline comparison):
Fixed:
Remaining:
Blocked/at-risk:
Exact next action:
