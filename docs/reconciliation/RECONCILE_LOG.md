# Reconciliation log

## 2026-12-26 — Step 1 merge (sandbox agent)

- Authenticated as ViewtubeConor; live production still `96a486ba` on themotionvisual/ViewTubeBUILD main.
- Local tags: `pre-reconcile-recovery-7174dab`, `pre-reconcile-main-8dbe1654`.
- Created branch `integration/recovery-main-reconcile-2026-12-26` from recovery tip `7174dabb`.
- Merge base with origin/main: `5004a602e4af3b21bc89632f3e6dcda00f9e596a`.
- Ahead/behind at merge time (shallow-deepened): ~905 / 65.
- Conflicts (11 files) resolved by keeping recovery versions for Studio Controls, catalog, taxonomy, exports, ScriptArchitect core, project engines, AppRoutes (preserves recovery design system per directive).
- Non-conflicting main changes accepted: inventory reports, beta-button lab (design study), handoff tests, package.json/scripts, release-gates workflow.
- Merge commit (local): `05e37fb6` then log commit `faa3b687`.
- Full typecheck / production build / full suite **not** executed (sandbox memory ~1.2 GiB; known OOM). Partial gate only.
- Follow-up required: selective port of any unique main-side Script Architect handoff implementation that was discarded with the conflict resolution; re-run full CI on a capable runner before tagging `reconcile-step1`.

## 2026-12-25 — follow-up PR inspection and conflict staging

- Rechecked recovery-based integration branch against recovery: integration is exactly 3 documentation commits ahead, with no source changes yet.
- Rechecked integration against `main`: histories remain diverged; integration is 907 commits ahead and 35 behind, with merge base `5004a602e4af3b21bc89632f3e6dcda00f9e596a`.
- The compare lists `.env.billing.example`; it was not opened and remains explicitly excluded from all reconciliation operations.
- Inspected open PRs #346, #268, #252, #185 and #158. #346 is discovery-only, #268 is an interaction lab without completed automated/browser certification, and #252/#185/#158 are all reported not mergeable against their current bases.
- Opened draft PR #347 from `feat/studio-hub-component-import-inventory-complete` to `integration/recovery-main-reconcile` to test the inventory port against the recovery-based target. GitHub reports not mergeable; it spans 56 commits and 25 files. No merge or conflict resolution was attempted.
- Confirmed PR #244 is closed/unmerged and explicitly superseded by merged PR #245; PR #245 merge commit is `66b2d0072a74413a8a3f84626060105448d64673`. No #244 work should be re-applied.
- Workflow run #1990 for integration commit `5a41680612cbf8e10983f4e1bd0b856c025a8198` was still in progress at inspection.
- No code changes, merge, force-push, tag operation, branch deletion, build/test execution, or deployment was performed.
