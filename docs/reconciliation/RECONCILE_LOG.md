# Reconciliation log

## 2026-12-25 — follow-up PR inspection and conflict staging

- Rechecked recovery-based integration branch against recovery: integration is exactly 3 documentation commits ahead, with no source changes yet.
- Rechecked integration against `main`: histories remain diverged; integration is 907 commits ahead and 35 behind, with merge base `5004a602e4af3b21bc89632f3e6dcda00f9e596a`.
- The compare lists `.env.billing.example`; it was not opened and remains explicitly excluded from all reconciliation operations.
- Inspected open PRs #346, #268, #252, #185 and #158. #346 is discovery-only, #268 is an interaction lab without completed automated/browser certification, and #252/#185/#158 are all reported not mergeable against their current bases.
- Opened draft PR #347 from `feat/studio-hub-component-import-inventory-complete` to `integration/recovery-main-reconcile` to test the inventory port against the recovery-based target. GitHub reports not mergeable; it spans 56 commits and 25 files. No merge or conflict resolution was attempted.
- Confirmed PR #244 is closed/unmerged and explicitly superseded by merged PR #245; PR #245 merge commit is `66b2d0072a74413a8a3f84626060105448d64673`. No #244 work should be re-applied.
- Workflow run #1990 for integration commit `5a41680612cbf8e10983f4e1bd0b856c025a8198` was still in progress at inspection.
- No code changes, merge, force-push, tag operation, branch deletion, build/test execution, or deployment was performed.

## 2026-12-24 — inventory checkpoint and branch preparation

- Verified `ViewtubeConor/Viewtube`: default branch `fix/studio-controls-regression-recovery-2026-10-31`; admin/write permission.
- Verified `ViewtubeConor/ViewTubeBUILD`: default branch `main`; admin/write permission.
- Verified `themotionvisual/ViewTubeBUILD`: default branch `main`; read-only permission for this connection.
- Captured Viewtube recovery head `2efaead19e1ff11a93d7c4386ba166726aaf41a7` and Viewtube `main` head `fad73a4c7e39e50049e3bcafd870bb04123d1daf`.
- Compare: merge base `5004a602e4af3b21bc89632f3e6dcda00f9e596a`; recovery ahead 904 / behind 35.
- Enumerated 1,722 branch refs across 18 pages; 1,695 distinct head SHAs.
- Created `integration/recovery-main-reconcile` from recovery head `2efaead19e1ff11a93d7c4386ba166726aaf41a7`.
- Created `release/reconciled` in `ViewtubeConor/ViewTubeBUILD` from its `main` branch. Production main is 12 commits ahead of this fork main; production main is its ancestor.
- No force-pushes, direct pushes to `main`, branch deletions, merges, tag changes, or deployments performed.
- Tag enumeration was unavailable through the connected GitHub endpoint; tag inventory and pre-reconcile tags remain outstanding.
- A local Git clone previously failed because the environment could not resolve GitHub DNS. No local build/test commands were run.
- The compare response listed `.env.billing.example` as a changed path; it was not opened or copied and must be excluded from reconciliation.

## Next gates

1. Obtain complete PR/branch ancestry classification and tag inventory.
2. Reconcile the 35 main-only commits onto integration, preserving recovery's 904 commits and excluding all `.env*` paths. Review conflicts explicitly.
3. Selectively port any unmerged unique branch work; do not merge stale branches wholesale.
4. Run build, unit, integration, governance, and deployment-preview checks.
5. Prepare a production release PR into `themotionvisual/ViewTubeBUILD:main` only after write access is granted. Do not merge it without explicit approval.

## 2026-12-25 — main delta staged and conflict scope documented

- Opened draft PR #348 from `main` to `integration/recovery-main-reconcile` to have GitHub evaluate the 35-commit main-only delta. GitHub reports it is not mergeable; it contains 35 commits and 22 files (+822 / -50). No merge was attempted.
- The #348 changed-file list contains no `.env*` paths. The separate branch comparison still exposes `.env.billing.example`; it remains excluded and was not opened.
- Compared key shared files from `main` and integration. `package.json`, `src/app/AppRoutes.tsx`, the Studio Hub catalog/taxonomy, Studio public export index, global Studio CSS entry, Script Architect route and Script Architect project store all have different blob SHAs on the two branches. Whole-file replacement would overwrite recovery-specific work and is prohibited without a line-level reconciliation.
- Recorded the 22-file conflict map in `docs/reconciliation/main-to-recovery-conflict-map.md`, separating Studio/catalog, Script Architect/project handoff, and standalone motion-lab work, with a safe port sequence.
- The Script Architect handoff is a coupled feature across routing, project engines, editor state, storage and tests; it is not safe to cherry-pick one implementation file in isolation.
- The Script Assembly Module additions affect catalog/taxonomy/public exports/global CSS and need tier, accessibility, responsive and state tests before promotion.
- PR #347 remains draft and unmergeable; its 56-commit/25-file scope is too broad to merge as an inventory-only patch.
- No source-code port, conflict resolution, build/test run, merge, tag operation, branch deletion, force-push, or deployment was performed.


## 2026-12-25 — documentation checkpoint merged and integration rebased by branch recreation

- Marked documentation-only PR #349 ready after confirming GitHub reported it mergeable.
- Squash-merged #349 into the repository's default recovery branch (not `main`). Merge commit: `7174dabb24e663c913e9ed690e9a005048a15727`.
- Created fresh `integration/recovery-main-reconcile-v2` from the updated recovery default so subsequent reconciliation starts from the exact current baseline with the merged documentation present. The original integration branch is retained; no branch was deleted.
- Retargeted draft PRs #347 and #348 to the v2 integration branch. Both remain unmergeable; neither was merged.
- Updated recovery-vs-main comparison after the documentation merge: recovery is 905 commits ahead and 35 behind main, with merge base `5004a602e4af3b21bc89632f3e6dcda00f9e596a`. The 35 main-only commits remain outstanding.
- No application code was merged, no secrets were accessed, no tags or deployments were changed.

## 2026-12-25 — CI baseline failures discovered on recovery default

- PR #349's GitHub Actions run #51696747935 is testing the recovery-default merge result. It is not a code-change PR, but its checks exposed pre-existing Studio Controls failures in the recovery baseline.
- `source-governance` failed in `npm run test:studio-controls-stage2`:
  - `scripts/audit/studio-controls-reconstruction-library.test.mjs` expected 53 repeated CPL entries but found 59 (line 214).
  - The same audit expected the reconstruction-library source to contain the heading `Production family modules` (line 229), but the actual file begins with the new CPL specimen imports and group list.
- `focused-contracts` failed in the split-button perimeter/field-surface contract: expected `border-radius: 0 var(--vt-studio-control-radius, 6px) var(--vt-studio-control-radius, 6px) 0;`, but the current CSS begins with the newer `.vt-studio-value-toggle` / `.vt-studio-split-shell` rules.
- Other completed checks observed: calendar-contracts, gemini-governance, conversation-handoff-contract, production-build, and brain-quality-loop passed. local-smoke, full-suite, and static-quality were still running at the latest poll; no final overall conclusion is claimed.
- These failures are recorded as recovery-baseline blockers, not attributed to the documentation PR. Do not change source code to make an outdated assertion pass without first reconciling the intended current geometry and CPL taxonomy.
