# Pull Request Branch Provenance and Merge History

**Repository:** `ViewtubeConor/Viewtube`  
**Audit scope:** PRs #1–#40 (the requested 40-PR cohort)  
**Audit snapshot:** 2026-12-10, America/New_York  
**Audit branch:** `audit/pr-branch-provenance-2026-12-10`  
**Target baseline:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Production `main`:** not modified. No PRs were merged, no branches deleted, and no deployment was triggered by this audit.

## 1. Executive summary

GitHub's current PR listing returned the requested PRs #1–#40 and also a newer PR #41. This document deliberately preserves #1–#40 as the requested cohort; #41 is recorded separately in §8.

Within #1–#40:
- **26 merged** (GitHub `merged_at` is populated).
- **11 closed without merge**.
- **3 open** at the time of the initial 40-PR cohort snapshot.
- Source branches are reused across multiple PRs; PRs therefore cannot be treated as 40 independent branch histories.
- A PR's `commits` value is the PR's reported commit count, not a count of commits added after a preceding PR merged.
- A branch comparison's ahead/behind counts are not, by themselves, a post-merge commit ledger. Shared ancestry, rebases, target-branch movement and stacked PRs must be accounted for.

**Timestamp convention:** GitHub's ISO-8601 `merged_at` values are preserved in UTC and converted to Eastern Standard Time (EST, UTC−05:00). December dates are outside daylight-saving time.

## 2. PR register: exact branch, target, merge time and merge commit

The source branch, target branch, source head SHA, PR commit count, state and merge timestamp below are taken from the GitHub PR metadata. Merge commit SHAs are included where returned by the full PR record. The short summaries describe the PR's own stated scope, not a claim that every item is production-certified.

| PR | Source branch | Target branch | Status | Merged at (UTC) | Merged at (ET) | Merge commit SHA | PR commits | Work summary |
|---:|---|---|---|---|---|---|---:|---|
| #1 | `fix/studio-controls-regression-recovery-2026-10-31` | `main` | Closed, not merged | — | — | — | 9,005* | Large Beta launch / Studio Controls recovery proposal; retained as donor source, not merged wholesale. |
| #2 | `integrate/sovereign-system-docs-from-pr1290` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 3 | Sovereign System documentation; reconciled into #4. |
| #3 | `agent/sovereign-domain-registration-studio-controls-beta-2026-12-08` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 38 | Earlier Studio Controls and Beta domain registration; superseded by #4. |
| #4 | `agent/sovereign-domain-registration-studio-controls-beta-refresh-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Open | — | — | — | 97 | Sovereign Master sibling-domain registration and bounded reconciliation; not merged. |
| #5 | `reconcile/pr4-sectioned-default-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 08:07:12Z | 2026-12-09 03:07:12 EST | `020a2e6aaf610a77ad30b3662c80d91416495930` | 4 | Sectioned PR #4 governance/navigation reconciliation. |
| #6 | `docs/partners-strategic-resources-domain-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 9 | Initial Partnerships & Strategic Resources domain; superseded by #7. |
| #7 | `docs/partners-strategic-resources-refresh-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 6 | Partnerships refresh and verified opportunity register; superseded by #8. |
| #8 | `docs/partners-strategic-resources-current-base-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 17 | Partnerships domain, recovered source library and operational pipeline; superseded by #10. |
| #9 | `docs/partners-strategic-resources-final-current-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 14 | Rebased Partnerships successor; superseded by #10. |
| #10 | `docs/partners-strategic-resources-release-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Open | — | — | — | 22 | Consolidated Partnerships domain, source recovery, pipeline and Betaworks application/pitch plans. |
| #11 | `vault/library-import-foundations-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 33 | Vault library-filter foundations; consolidated into #13. |
| #12 | `codex/vault-service-foundations-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 58 | Vault filter and staged-import iteration; superseded by #13. |
| #13 | `codex/vault-service-foundations-2026-12-09-rebased` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 18:18:41Z | 2026-12-09 13:18:41 EST | `34abd57f190f008f1c27fe7a6815552e494c93c2` | 51 | Vault asset detection, batch import, group/tag filters, simpler workspace, Inspector, version/duplicate review and Activity consolidation. |
| #14 | `feat/studio-split-foundation-word-counter-unification` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 18:02:16Z | 2026-12-09 13:02:16 EST | `c266f6a716c0e5319741dcae174f5e3d05318345` | 12 | Shared split geometry foundation and canonical word-counter rules. |
| #15 | `agent/macro-11-7-10-13-15-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:26:30Z | 2026-12-09 14:26:30 EST | `bca1b20ae9ea1d123dc6440cb7f0bab960ec2ed8` | 16 | Gemini catalogue, single auth transport, server-authoritative AI credits, Stripe lifecycle and Beta mode. |
| #16 | `fix/studio-split-border-field-fill-catalog` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 22 | Split-button border, field fill and library parity; selectively reconciled by #27. |
| #17 | `fix/studio-split-perimeter-field-geometry-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Closed, not merged | — | — | — | 14 | Earlier split perimeter and editable-field geometry proposal; superseded by #18. |
| #18 | `fix/studio-split-perimeter-field-geometry-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 18:56:46Z | 2026-12-09 13:56:46 EST | `e9bf8113977dff575a693698ddd495914070ec3a` | 17 | Split-left/right/double perimeter ownership, editable field fill and visual contract tests. |
| #19 | `feat/development-hub-path-directory` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:04:14Z | 2026-12-09 14:04:14 EST | `d23c322fecd7f66971d3092e982f9799412f93f5` | 14 | Development workbench, component-library relocation and complete site-path directory. |
| #20 | `feat/studio-counter-slider-unification-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:15:38Z | 2026-12-09 14:15:38 EST | `e2d4de1129239bf3b8674224b448cb51b7c60df3` | 47 | Numeric counter and slider consolidation, Phases 2–3. |
| #21 | `feat/studio-counter-slider-unification-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:25:34Z | 2026-12-09 14:25:34 EST | `bf97ed9c759fa7bf295c299fcdfbdaa28cf6af42` | 48 | Canonical counter/slider layouts, compatibility removal and Layout Builder/catalog migration. |
| #22 | `feat/studio-counter-slider-unification-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:28:36Z | 2026-12-09 14:28:36 EST | `66170c87cc7c5a262bbc52788a5f4ca3a63a45c5` | 4 | Final legacy catalog and audit cleanup for canonical counters/sliders. |
| #23 | `fix/studio-word-counter-css-parse-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:32:26Z | 2026-12-09 14:32:26 EST | `54bd51b378fb95d000811c4d6a5d35db1d6665b2` | 3 | Repair missing CSS opening brace; add PostCSS regression test. |
| #24 | `agent/macro-11-7-10-13-15-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:32:58Z | 2026-12-09 14:32:58 EST | `9f42373003931556cccc792efebf82b451726526` | 7 | Governed generation boundary, spend guard, resumable onboarding and canonical analytics ingestion. |
| #25 | `agent/macro-11-7-10-13-15-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:51:31Z | 2026-12-09 14:51:31 EST | `a98e7d64fe0b906bab2ae7cc09a70b13327643b1` | 1 | Brain first-run certification and durable/resumable project storage. |
| #26 | `fix/studio-complete-catalog-slider-reference-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 19:37:25Z | 2026-12-09 14:37:25 EST | `db0a4eed974f322e6f34962f1ea85284896eace8` | 4 | Replace stale slider alias references with canonical StudioSlider API; regression test. |
| #27 | `reconcile/studio-split-controls-pr16-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 20:01:52Z | 2026-12-09 15:01:52 EST | `c57cc12edd14728f508d28a854a5b6a4e8221572` | 7 | Selective PR #16 recovery, single-perimeter ownership, editable-field shell and catalog parity. |
| #28 | `agent/studio-controls-cpl-accuracy-and-task-closeout-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 20:33:22Z | 2026-12-09 15:33:22 EST | `49bc9e29fe2203cc75e1e8b2d278b684477f7113` | 1 | Confirmed Primitive Library accuracy, coverage audit, archived duplicate files and task dispositions. |
| #29 | `agent/studio-split-right-icon-overflow-and-module-body-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 21:15:28Z | 2026-12-09 16:15:28 EST | `e7aedf01f108a8c6d6c11b415071dd4951a061b2` | 1 | Fix split end-rail overhang, rename Panel Module and share module-body surface. |
| #30 | `agent/studio-field-traits-and-beta-button-design-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 21:39:35Z | 2026-12-09 16:39:35 EST | `ca06bc0842b8ae6403a3718b215dd679267ad73d` | 1 | Field edge/caret behavior, zero tracking, tag/badge sizing, shared icon sizing and scoped Beta button design. |
| #31 | `agent/studio-field-traits-and-beta-button-design-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 23:07:15Z | 2026-12-09 18:07:15 EST | `9aae75c0de2c3d17cc33198740e1d83a97689a8e` | 2 | Follow-up Confirmed Primitive Library reflection of the #30 design changes. |
| #32 | `design/studio-control-requested-refinements-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-09 23:39:51Z | 2026-12-09 18:39:51 EST | `d00b633a4c80677beb846fedbf023bc817c53fab` | 1 | New double-split counters/toggle, menu behavior, video catalog refinements and library alignment. |
| #33 | `design/studio-grid-cage-2026-12-09` | `design/studio-control-requested-refinements-2026-12-09` | Merged | 2026-12-10 01:00:13Z | 2026-12-09 20:00:13 EST | `e41c352816ca00f90d5d8150c34b1183da86aa89` | 1 | Stacked layout-grid cage with shared seams and mixed-tier layout specimens. |
| #34 | `codex/vault-notes-export-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-10 04:06:45Z | 2026-12-09 23:06:45 EST | `fb300550f338a64bf60b51a9085fb2ca26428b32` | 6 | Non-destructive versioned JSON export for Vault Workspace Notes and checklists. |
| #35 | `feat/ai-platform-domain-system-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-10 03:14:08Z | 2026-12-09 22:14:08 EST | `c05b46c723b61b8f891457208e4e5b7b2053b657` | 3 | Unified AI Platform domain and control-center contract across providers, models, prompts, usage, credits, billing and account UI. |
| #36 | `fix/ai-billing-checkout-kill-switches-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-10 04:07:08Z | 2026-12-09 23:07:08 EST | `287abc6c039583590081ab4eaa20a488e9839667` | 6 | Enforce AI top-up and live billing checkout kill switches. |
| #37 | `feat/ai-credit-charge-and-tier-policy-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-10 08:11:20Z | 2026-12-10 03:11:20 EST | `ab21f8260a18034fb8bb09db51d7d94df9153f27` | 2 | Dated USD provider-rate catalog, credit-charge calculations and task-family tier policy. |
| #38 | `agent/studio-controls-cpl-parity-phase-0-2-2026-12-10` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-11 02:13:57Z | 2026-12-10 21:13:57 EST | `ce9019cefc1a67755598284fe2ae9bb18ca61b8d` | 4 | CPL parity plan, decisions, divergence audit, probe and static checks; no runtime catalog/CSS change. |
| #39 | `feat/ai-credit-charge-and-tier-policy-2026-12-09` | `fix/studio-controls-regression-recovery-2026-10-31` | Merged | 2026-12-11 02:14:12Z | 2026-12-10 21:14:12 EST | `902de2dcb60f6d75e994aa307e72528bba2f349a` | 3 | Gemini key-status UI wiring, model-floor/BYOK policy and plans/credits/account UI design specifications. |
| #40 | `docs/handoff-ai-design-explorations-2026-12-10` | `fix/studio-controls-regression-recovery-2026-10-31` | Open | — | — | — | 1 | Exploratory AI component and credit-design handoff documentation only. |

*PR #1's unusually large reported commit count is reproduced as returned by GitHub; it is not interpreted as a conventional 9,005-commit feature diff. PR metadata for this record reported 1,696 changed files and the PR body documents a highly diverged donor branch. Treat its count as a GitHub metadata anomaly / donor-history statistic pending independent API verification.*

## 3. Branch lineage and reuse

| Shared source branch | PR sequence | Provenance interpretation |
|---|---|---|
| `feat/ai-credit-charge-and-tier-policy-2026-12-09` | #37 → #39 | #37 merged first; #39 explicitly states three follow-up commits were pushed to this same branch after #37 merged. |
| `agent/studio-field-traits-and-beta-button-design-2026-12-09` | #30 → #31 | #31 is an explicit follow-up to #30, reflecting the shipped field/tag/badge/button design in the Confirmed Primitive Library. |
| `feat/studio-counter-slider-unification-2026-12-09` | #20 → #21 → #22 | Three sequential PR snapshots on one branch. PR #21 reports 48 commits and #22 is a separate four-commit catalog cleanup follow-up. Do not interpret PR commit counts as 48 new commits after #20. |
| `agent/macro-11-7-10-13-15-2026-12-09` | #15 → #24 → #25 | #24 explicitly follows merged #15; #25 explicitly follows #15 and #24 and carries the final Brain/project tasks. |
| `fix/studio-split-perimeter-field-geometry-2026-12-09` | #17 → #18 | Same source branch; #17 was closed without merge, then #18 merged. This is not post-merge activity from #17. |
| `design/studio-control-requested-refinements-2026-12-09` | #32 ← #33 | #33 targets/stacks on #32's branch; it is a stacked PR relationship, not a reuse of #32's source branch. |

## 4. Verified post-merge commit log

This section records only post-merge activity that is explicitly supported by PR metadata/body or a commit comparison. A branch's total PR commit count is not used as a substitute for a complete post-merge commit listing.

### 4.1 AI credit/tier branch: #37 → #39

- #37 merged at **2026-12-10 03:11:20 EST** (UTC 08:11:20Z).
- #39's own PR description explicitly states that #37 merged at its first commit (`24fad75f`) and that the following three commits were pushed to the same source branch after that merge.
- #39 merged at **2026-12-10 21:14:12 EST** (UTC 2026-12-11 02:14:12Z).

| Commit (short SHA as recorded in PR #39) | Work recorded | Evidence |
|---|---|---|
| `99f3ae87` | Add Gemini key-status state to GeminiKeyContext; status label and Test key button in GeminiKeySettings; add a seven-case runtime test. | PR #39 description |
| `442eec43` | Document model floor and BYOK special-permission policy; update AI platform README, implementation plan and model grid. | PR #39 description |
| `da0e65d0` | Add plans/pricing/credits, specialty accounts/referrals/demo accounts, account UI component designs and W1–W12 decision log. | PR #39 description; PR head SHA begins `da0e65d0` |

**Branch follow-up result:** 3 post-#37 commits are explicitly declared by the later PR. PR #39's body says those changes were not yet on the default branch at the time of its description; PR #39 was then merged. Recheck current default-branch presence before treating any individual file as current.

### 4.2 Macro AI branch: #15 → #24 → #25

- #15 merged at **2026-12-09 14:26:30 EST**.
- #24 explicitly identifies itself as a follow-up to #15 and reports seven commits.
- #24 merged at **2026-12-09 14:32:58 EST**.
- #25 explicitly identifies itself as the third PR in the series, says #24 had merged just before its final commit landed, and reports one commit.
- #25 merged at **2026-12-09 14:51:31 EST**.

Work recorded in #24:
1. Governed generation boundary and served-model/usage receipts.
2. Rate-card metadata, spend limits and operator kill switches.
3. Resumable onboarding with explicit sample-mode state.
4. Canonical analytics ingestion with provenance, freshness and idempotency.
5. Brain first-run certification groundwork.
6. Durable project storage groundwork.
7. Corresponding tests, environment examples and implementation documentation.

Work recorded in #25:
- Brain first-run certification with separate remedies for missing/rejected key, quota exhaustion and insufficient evidence.
- Citation/evidence validation.
- Durable, idempotent project persistence scoped to creator and channel.
- Browser-only disclosure when server persistence is unavailable.
- Corresponding tests and documentation.

**Attribution warning:** PR #15, #24 and #25 are three PR snapshots on one branch. The PR commit counts (16, 7 and 1) are PR metadata, not a complete unique commit delta across the whole lineage. The #24 description lists tasks 12, 14, 16, 18, 19 and 20; its implementation notes and known gaps are preserved in the PR body. Do not infer that every planned capability was fully wired or production-certified.

### 4.3 Studio field/primitive branch: #30 → #31

- #30 merged at **2026-12-09 16:39:35 EST**.
- #31 is explicitly described as a follow-up to #30 and has two commits.
- #31 merged at **2026-12-09 18:07:15 EST**.

Follow-up work recorded in #31:
- Reflect the 16px and 20px Spectrum Tag brackets in the Confirmed Primitive Library.
- Replace the fixed 20px closeable-badge exception with the 44/28/20/16/12 size ladder and compact default.
- Update text-field, text-area, text-box and split-input trait descriptions for edge-flush right inset and block caret.
- Correct counter chevron, square/circle icon sizing and radio outline provenance.
- Update direct representatives, inventory titles, taxonomy and tests.
- Reported checks include build green, 19/19 taxonomy/coverage/recovery tests, and Playwright measurements; other pre-existing failures remained.

### 4.4 Studio counter/slider branch: #20 → #21 → #22

- #20 merged at **2026-12-09 14:15:38 EST**.
- #21 merged at **2026-12-09 14:25:34 EST**.
- #22 merged at **2026-12-09 14:28:36 EST**.

Work sequence:
- #20: numeric counter and slider canonicalization, three layout forms and five size tiers; compatibility wrappers; catalog/taxonomy changes.
- #21: further consolidation of counter behavior and slider APIs; removal of obsolete exports and Layout Builder/catalog entries; live representatives for all canonical layouts.
- #22: remaining legacy catalog and audit cleanup; replace old side/left counter and left-word-slider specimens with canonical counter/slider layouts.

**Commit-level limitation:** #21 reports 48 commits in its PR metadata, #20 reports 47, and #22 reports four. These values do not establish the exact number of commits added after #20 or #21 merged. A complete unique commit ledger requires the full Git commit-list endpoint for the branch and merge-base-aware ancestry. The earlier compare count of 48 was therefore not used as a claim of 48 post-merge commits.

### 4.5 Split geometry branch: #17 → #18

The branch name is shared, but #17 was closed without merge and #18 later merged. This is a continuation after a closed, unmerged PR, not post-merge activity. #18's work covers one outer perimeter, shared shell composition, field fill restoration, and visual-contract test wiring.

### 4.6 Stacked Studio grid-cage PR: #32 → #33

#33 targeted `design/studio-control-requested-refinements-2026-12-09`, the source branch used by #32. #33 is therefore a stacked child PR. It added a layout-stack skeleton grid cage with shared seams and mixed-tier specimen coverage. It merged after #32. This is a branch dependency and not an additional source-branch commit after #32 unless separately shown by the commit graph.

## 5. Closed-without-merge and supersession ledger

| PR | Disposition | Recorded successor / handling |
|---:|---|---|
| #1 | Donor/source proposal retained; not merged wholesale | #4 and bounded sectioned reconciliation; source branch retained. |
| #2 | Closed, not merged | Documentation reconciled into #4. |
| #3 | Closed, not merged | Superseded by #4. |
| #6 | Closed, not merged | Superseded by #7. |
| #7 | Closed, not merged | Superseded by #8. |
| #8 | Closed, not merged | Superseded by #10. |
| #9 | Closed, not merged | Superseded by #10. |
| #11 | Closed, not merged | Vault filter/import work consolidated into #13. |
| #12 | Closed, not merged | Vault changes replayed onto current base in #13. |
| #16 | Closed, not merged | Unique outstanding split-control work selectively carried by #27. |
| #17 | Closed, not merged | Followed by merged #18 on same source branch. |

Open at the 40-PR cohort snapshot:
- #4 — Studio Controls / Beta domain reconciliation.
- #10 — Partnerships & Strategic Resources.
- #40 — AI component and credit-design exploratory handoff.

## 6. Workstream index across the cohort

- **Sovereign governance and domain registration:** #1–#5.
- **Partnerships & Strategic Resources:** #6–#10.
- **Vault:** #11–#13 and #34.
- **Studio Controls foundations, counters, sliders, split geometry, catalog, menus and layout:** #14, #16–#18, #20–#23, #26–#33, #38.
- **AI platform, Gemini, authentication, credits, Stripe, usage, onboarding and projects:** #15, #24–#25, #35–#37, #39.
- **Development workbench and route inventory:** #19.
- **Exploratory design handoff:** #40.

## 7. Evidence limits and next audit requirements

This is a verified PR/branch provenance register and a partial post-merge commit log, not yet a complete commit-by-commit export of every branch.

The GitHub connector calls available in this session exposed:
- PR metadata, source/target branch names, head SHAs, merge timestamps, merge SHAs and PR commit counts.
- PR bodies containing implementation summaries and, in some cases, explicit post-merge commit identifiers.
- Commit lookup, commit search and compare endpoints.

The available connector surface did **not** expose a paginated per-branch commit-list endpoint in this session. Consequently, it was not possible to safely claim an exhaustive post-merge commit inventory for every one of the 40 PR branches. The record marks the confirmed branch follow-ups and explicitly leaves other branch histories unverified rather than inventing completeness.

To complete the remaining ledger, a repository checkout or a GitHub API capability that lists commits by branch/ref with pagination is required. The follow-up procedure should:
1. Resolve each PR's original head ref and merge base.
2. Enumerate commits reachable from the original source branch after the merge timestamp.
3. Compare each commit with the PR merge commit and current target branch ancestry.
4. Record full SHA, author/committer timestamps, subject, changed paths and patch summary.
5. Classify each commit as already in target, only on source branch, cherry-picked/rebased equivalent, superseded, or unmerged.
6. Deduplicate commits shared by multiple PRs and label stacked PR dependencies.
7. Re-run the inventory after every new PR using a reused branch.

**Do not use ahead/behind counts or PR commit counts as substitutes for these steps.**

## 8. Later PR outside the requested cohort

GitHub's current PR listing also returned **PR #41**, created after the initial 40-PR snapshot:
- Branch: `feat/ai-platform-phases-2-3-4-2026-12-10`
- Target: `fix/studio-controls-regression-recovery-2026-10-31`
- State: open
- Title: “Implement AI Platform rollout phases 2–4”
- Head SHA: `ba063c66c8738ca045a240352ce47e0226524da1`
- Reported commits: 18

PR #41 is not included in the 40-PR counts or historical register above. It should be added in the next audit revision, with its branch history reconciled against #35, #37 and #39 where relevant.

## 9. Change log

- **2026-12-10:** Initial provenance audit created from GitHub PR metadata and PR descriptions. Scope fixed at PRs #1–#40; PR #41 recorded separately. No production branch, existing PR, source branch or deployment was modified.
