# Branch disposition register

Snapshot: 2026-12-24 UTC. No open PR is to be merged solely because it appears in this register.

## Open PRs in Viewtube

| PR | Head | Base | Current disposition |
|---|---|---|---|
| #346 | `feat/studio-hub-component-import-inventory-complete` | `main` | Inspect and selectively port unique import inventory work to integration. |
| #268 | `feat/beta-button-spring-interaction-explorer-2026-12-21` | `main` | Inspect current design-lab work; retain only if it does not regress approved Studio Controls geometry/interaction. |
| #257 | `ViewtubeConor-patch-1` | recovery | Do not merge wholesale; selectively port Vault specimens. PR #264 already records a merged CPL specimen port. |
| #252 | `docs/fixed-label-cpl-promotion-2026-12-20` | recovery | Review documentation and fixed-label decisions; not presumed to be production code. |
| #185 | `fix/eight-creator-updates-ci-reconciliation` | recovery | Verify its head against current recovery before disposition. |
| #158 | `docs/brain-b5-merge-reconciliation-2026-12-16` | recovery | Verify its head against current recovery before disposition. |

## Rules

- Closed PRs without a merge timestamp are not presumed merged; inspect the closure reason and branch diff.
- For merged PRs, confirm the merge commit is an ancestor of the selected integration baseline before marking the work present.
- Respect the user's prior exclusions and do not re-merge already merged work.
- Never merge a historical branch wholesale when its base is stale or when it may revert newer work.
- Do not resolve uncertain conflicts by guessing. Record the conflict and request a decision.
- Never read, copy, modify, or commit any `.env*` file.

## Pending classification

All remaining branches (1,722 refs / 1,695 distinct heads) still require ancestry and PR association classification. The open PRs listed above are only the current open set, not a substitute for the full historical PR audit.
