# Studio Controls register — default-branch reconciliation

- Receipt: R-2026-12-12-01
- Status: OPEN
- Tasks: STUDIO-02, STUDIO-22
- Branch/Commit: `docs/studio-controls-register-default-branch-reconciliation-2026-12-12` @ `fix/studio-controls-regression-recovery-2026-10-31` -> pending

## Pre-work

Prompt (verbatim, include notebook/screenshot descriptions):
“Carry on” — continue the Studio Controls register/source audit and next safe actions.

Target:
Port the consolidated Studio Controls outstanding-work register to the repository's actual default branch, correct its task count, repair source links, and record the latest CSS ownership findings without changing production styling.

Existing authorities read:
- `docs/domains/STUDIO_CONTROLS.md`
- `docs/ui/studio-work/AGENT_PROMPT.md`
- `docs/ui/studio-work/receipts/_TEMPLATE.md`
- `docs/ui/studio-work/tasks.json`
- `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md`
- `docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md`

Existing work checked (prior art, ledger, ideas, open PRs):
- PR #85 merged into `main`; the repo metadata reports `fix/studio-controls-regression-recovery-2026-10-31` as the actual default branch.
- `main` and the default branch are diverged; do not merge or rebase the stale line wholesale.
- PR #75 (50-design audit) is merged into `main`; the source document remains accessible on its original branch.
- The 100-design register remains on its donor branch with no dedicated PR found.
- Current workbook contains 54 rows: 33 done, 7 in-progress, 9 needs-verification, 3 blocked, 2 open (21 non-done rows).

Convergence decision:
Port the already-reviewed consolidated register as a single document onto a fresh branch from the verified default branch. Keep the workbook JSON as the sole task-status authority. Use explicit branch URLs for audit documents not present on this base. Do not import donor branches wholesale.

Files likely affected:
- `docs/domains/studio-controls/STUDIO_CONTROLS_OUTSTANDING_WORK_REGISTER_2026-12-11.md`
- `docs/domains/STUDIO_CONTROLS.md`
- `docs/ui/studio-work/receipts/2026-12-12-studio-controls-register-reconciliation.md`

Acceptance criteria:
- Register exists on a branch based on the actual default branch.
- Executive task count says 21, matching the 54-row ledger.
- Audit-source links resolve to the exact source branches.
- Domain authority links to the register.
- Source inspection findings accurately distinguish duplicate/overlapping geometry from canonical ownership.
- No production code or CSS changed; no test/build/runtime pass is claimed.

Verification to run:
- Re-fetch edited files and confirm the exact contents and link targets.
- Compare branch to the verified default branch.
- No runtime tests/build expected for this documentation-only reconciliation.

Known blockers:
- GitHub connector can read/write repository files but cannot execute npm tests, typecheck, build, or browser screenshot capture in this session.
- Main/default branch divergence must remain explicit; no wholesale integration.
