# Task Index reconciliation — 2026-12-10

**Target:** `ViewtubeConor/Viewtube` · default branch `fix/studio-controls-regression-recovery-2026-10-31`  
**Canonical Task Index:** `docs/recovery/task-index/ViewTube-Task-Index.html`  
**Mode:** evidence-backed reconciliation; Task Authority proposals only for lifecycle/identity changes.

## What changed in the HTML

Non-lifecycle task details were expanded in place for existing IDs. No IDs were allocated, no tasks were deleted, and no lifecycle/status fields were changed.

- Vault: `vt-1684`, `vt-1687`, `vt-2674`, `vt-2804`, `vt-2807`, `vt-2808`.
- Studio/component system: `vt-2656`, `vt-2665`, `vt-2666`, `vt-2692`.
- AI Platform: `vt-1527`, `vt-1725`, `vt-1726`, `vt-1727`.
- Sovereign additions A–D: `vt-2743`, `vt-2941`, `vt-2943`, `vt-2947`, `vt-2948`, `vt-2952`, `vt-2953`, `vt-2970`, `vt-2971`, `vt-2972`, `vt-2419`, `vt-2425`, `vt-1488`.

## Existing IDs reused for the Sovereign proposal

- **A — Document directory:** `vt-2952`, `vt-2971`.
- **B — Harvest/quarantine:** `vt-2743`, `vt-2972`.
- **C — Conflict/reconciliation:** `vt-2941`, `vt-2943`, `vt-2947`, `vt-2948`, `vt-2953`.
- **D — Steward checks:** `vt-1488`, `vt-2419`, `vt-2425`, `vt-2970`.

The following are deliberately not promoted to new permanent IDs: the 21-task historical count difference (accepted per PROVENANCE), VNext cutover (separate creator decision required), email scrub/retain (D3 creator decision), and PR #1290 reconciliation (UNVERIFIED).

## Task Authority proposals

The `proposals/` folder contains six proposed lifecycle updates for existing tasks and one new candidate task for the unified AI Control Center. These are not accepted Task Authority mutations and do not change canonical lifecycle or status. The current HTML `initialStatus` values remain baseline display defaults.

## Evidence and remaining gates

- PR #34 — Workspace Notes export merged; CI and browser download verification pending.
- PR #36 — billing checkout kill switches merged; focused/full tests, typecheck, build and HTTP-level checkout proof pending.
- PR #19 — Development workbench and Site Path Directory merged; runtime/build verification pending.
- PRs #18 and #20–33 — Studio Controls design and catalog changes merged in slices; complete responsive visual verification remains outstanding.
- PR #35 — AI Platform Control Center contract merged; UI implementation remains open.

## Safety

No second task database, status ledger or parallel backlog is introduced. The Vault and AI Platform workstream plans remain the detailed implementation owners. Task Authority remains the only lifecycle/identity mutation authority.
