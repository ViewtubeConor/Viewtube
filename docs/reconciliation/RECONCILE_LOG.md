# Reconciliation log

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

1. Finish tag and full PR inventory; classify every branch head against recovery and main.
2. Reconcile main-only 35 commits onto the integration branch, preserving recovery's 904 commits and excluding `.env*` paths. Review conflicts explicitly.
3. Selectively port any unmerged unique branch work; do not merge stale branches wholesale.
4. Run build, unit, integration, governance, and deployment-preview checks.
5. Prepare a production release PR into `themotionvisual/ViewTubeBUILD:main` only after write access is granted. Do not merge it without explicit approval.
