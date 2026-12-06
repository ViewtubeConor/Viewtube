# Add missing production primitives to the CPL

- Receipt: R-2026-12-08-37
- Status: OPEN
- Tasks: STUDIO-37
- Branch/Commit: fix/studio-controls-regression-recovery-2026-10-31 @ 0ec5158

## Pre-work (write and save BEFORE editing code)

Prompt (verbatim):
> Are there other designs not in the cpl? [assistant listed 9 production components not referenced by the catalog] Go

Target: StudioTooltip, StudioPopover, StudioModal, StudioDrawer, StudioAlert, StudioToastStack, StudioVideoStandIn, StudioChoice, StudioSimpleDropdown each get a catalog specimen importing the production component.
Existing authorities read: AGENT_PROMPT.md, README.md, confirmedCatalogTaxonomy.ts, StudioOverlays.tsx.
Existing work checked: overlays committed in 3aeb928 without catalog rows; scan of studio-ui exports vs catalog found exactly these 9.
Convergence decision: catalog rows only; new "Overlays & Feedback" family in confirmedCatalogTaxonomy.ts; no new primitives.
Files likely affected: StudioHubConfirmedPrimitiveCatalog.tsx, confirmedCatalogTaxonomy.ts, confirmedCatalogRecovery.test.ts.
Acceptance criteria: each of the 9 appears in the catalog with data-vt-library-component, listed in required exports, family classified; rendered with no page errors.
Verification to run: harness render + screenshot, studio audits, audit:studio-work.
Known blockers: vitest offline.

## Post-work (fill when done; set Status: CLOSED)

Canonical owner:
Files changed:
Before/after screenshots (paths + what was seen when opened):
Tests/build/runtime evidence (commands and results; baseline comparison):
Fixed:
Remaining:
Blocked/at-risk:
Exact next action:
