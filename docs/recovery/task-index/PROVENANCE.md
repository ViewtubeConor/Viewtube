# Task Index provenance — established operational workspace

**Last Edited:** 2026-12-09

## Canonical artifact

- **Path:** `docs/recovery/task-index/ViewTube-Task-Index.html`
- **Baseline:** recovered VT15 `ViewTube-Task-Index(5).html`
- **Established corpus:** 1,577 unique task IDs across 36 modules.
- **Composition:** 1,542 VT15 tasks (`vt-0193`–`vt-2939`) plus 35 Sovereign Master tasks (`vt-2940`–`vt-2974`).
- **Embedded operating skill:** `ViewTube Task Index — Shared Manager Skill`, accessible through the HTML's **Edit AI Skill** control.
- **Shared persistence:** Git version history. Browser localStorage is per-device working state, not shared synchronization.
- **Writer status:** Task Authority receipt-backed lifecycle writer not certified; do not mutate lifecycle/status through the HTML controls.

## Operational model

The HTML is the shared task workspace and human-facing UI. Human maintainers edit non-lifecycle content through the browser controls and Save Changes; AI agents and developers update the same file through Git. Every shared update lands at the canonical path. Task Authority remains the sole governed interface for stable IDs, lifecycle, acceptance, evidence and DONE. Until a receipt-backed Task Authority writer is certified, lifecycle/status changes are READ / RECONCILE / PROPOSE only; the HTML status controls are a projection surface, not an authority decision.

The historical 1,598-task count is not a blocker for this operational baseline. Continue with the established 1,577 tasks; do not pause implementation to recover alternate historical source bytes.

## Validation record

- ROADMAP parsed: 36 modules / 1,577 tasks.
- Unique task IDs: 1,577 / 1,577.
- Sovereign module: 35 records, `vt-2940`–`vt-2974`.
- Embedded manager skill present and editable in the UI.
- HTML inline JavaScript syntax checked with Node.
- Browser runtime rendering was attempted in headless Chromium but did not complete in the available execution window; do not treat visual/runtime behavior as certified from this check alone.

## Source preservation

The original VT15 donor is preserved in the ChatGPT Library. The canonical repository copy is the maintained operational artifact. Historical donors remain recovery material, not competing active workspaces.
