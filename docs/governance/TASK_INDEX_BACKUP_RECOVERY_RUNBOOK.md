# Task Index Backup, Recovery & Continuity Runbook

**Production Date:** 2026-12-11  
**Last Edited:** 2026-12-11  
**Class:** SPECIFICATION  
**Status:** NEEDS_REVIEW — DOCUMENTED PROCEDURE; RESTORE DRILL REQUIRED  
**Concern:** backup, recovery, integrity verification and continuity of the shared Task Index and governance registries  
**Owner:** Task Authority + Documentation Governance  
**Registry ID:** DOC-GOV-TASK-INDEX-BACKUP-RECOVERY  
**Last Audited Main SHA:** NOT AUDITED — prepared on recovery branch  
**Supersedes:** None  
**Related Authorities:** docs/governance/TASK_AUTHORITY.md; docs/governance/TASK_INDEX_OPERATING_GUIDE.md; docs/governance/TASK_INDEX_TASK_AUTHORITY_BIND.md; docs/governance/VERIFICATION.md; docs/governance/DOCUMENTATION.md

## 1. Purpose and limits

This runbook defines how to preserve and recover the shared Task Index workspace and its supporting registries without creating a second authority, changing task identity or bypassing Task Authority.

It is a documented recovery procedure, **not evidence that a restore drill has passed**. The task remains incomplete until a maintainer performs a non-destructive restore exercise, verifies the recovered files and records a receipt.

The current operational model remains:
- docs/recovery/task-index/ViewTube-Task-Index.html is the shared, human-facing Task Index workspace.
- docs/registry.json is the documentation registry.
- ideas/registry.json is the ideas registry.
- docs/recovery/task-index/sovereign-module-tasks.json is the Sovereign task export/provenance artifact.
- Git history on the authorized recovery branch is the source-controlled version history.
- Browser localStorage is per-device working state, **not** a shared backup or synchronization service.
- Task Authority remains the only governed interface for canonical task identity and lifecycle mutation. A restored HTML projection must never be used to infer or silently commit lifecycle decisions.

## 2. Protected recovery set

A normal Task Index recovery point must preserve these files together, from the same commit:

| File | Purpose | Recovery rule |
|---|---|---|
| docs/recovery/task-index/ViewTube-Task-Index.html | Complete self-contained Task Index UI and embedded workspace data | Preserve exact bytes; do not reconstruct from screenshots or partial exports |
| docs/registry.json | Documentation registry and document authority/provenance metadata | Preserve with the same recovery point |
| ideas/registry.json | Ideas registry and source-list references | Preserve with the same recovery point |
| docs/recovery/task-index/sovereign-module-tasks.json | Sovereign task IDs/text export | Preserve exact IDs and source values; never treat donor status as Task Authority state |
| docs/recovery/task-index/PROVENANCE.md | Corpus composition, donor lineage and operational limits | Restore with the artifacts it describes |

Also preserve the repository commit and branch/ref metadata. If another registry becomes an active dependency, add it to this protected set through a reviewed update to this runbook before relying on it in a recovery operation.

## 3. Backup layers

Use at least two independent recovery layers:

1. **Git version history:** each accepted shared change is committed on the authorized source-control branch. A commit SHA is the exact, reproducible recovery point.
2. **Independent repository backup:** create a Git bundle of repository refs and a separate archive of the protected recovery set. Store them outside the working repository in an approved, access-controlled backup location. Do not commit backup archives into the repository.
3. **Integrity manifest:** record the repository, branch, commit SHA, creation time, file paths and SHA-256 hashes. Keep the manifest beside the backup archive.
4. **Continuity record:** record the active branch, latest accepted commit, open PRs, blocked decisions, pending restore/verification work and the next operator action in the handoff/journal.

A GitHub remote and a Git bundle stored beside the working copy are not independent if both can be lost through the same account, device or access failure. The independent copy must be outside that failure domain. Do not put secrets, tokens, private account data or unredacted personal information in the bundle manifest or handoff.

## 4. Create a recovery point

Run from a clean repository checkout. Replace the example backup destination with the approved external storage location; do not use a path inside the repository.

~~~bash
set -euo pipefail
REPO="ViewtubeConor/Viewtube"
BRANCH="fix/studio-controls-regression-recovery-2026-10-31"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
BACKUP_DIR="/path/to/approved/external-backup/ViewTube/$STAMP"
mkdir -p "$BACKUP_DIR"

git fetch origin "$BRANCH"
git switch "$BRANCH"
git pull --ff-only origin "$BRANCH"
git status --short
git rev-parse HEAD | tee "$BACKUP_DIR/commit.txt"

# Repository refs and protected files, captured from the same checked-out commit.
git bundle create "$BACKUP_DIR/viewtube-$STAMP.bundle" --all
git bundle verify "$BACKUP_DIR/viewtube-$STAMP.bundle"

tar -czf "$BACKUP_DIR/task-index-recovery-$STAMP.tar.gz" \
  docs/recovery/task-index/ViewTube-Task-Index.html \
  docs/registry.json \
  ideas/registry.json \
  docs/recovery/task-index/sovereign-module-tasks.json \
  docs/recovery/task-index/PROVENANCE.md

sha256sum \
  "$BACKUP_DIR/viewtube-$STAMP.bundle" \
  "$BACKUP_DIR/task-index-recovery-$STAMP.tar.gz" \
  > "$BACKUP_DIR/SHA256SUMS"
sha256sum -c "$BACKUP_DIR/SHA256SUMS"
~~~

Before accepting the recovery point:
- git status --short must be empty, or every intentional uncommitted change must be explicitly excluded and recorded. Prefer a clean commit.
- Confirm the recorded branch and commit SHA are the intended recovery point.
- Confirm the bundle verifies and both archive hashes pass.
- Confirm the external backup copy is readable by an authorized second operator or in a separate session.
- Record the backup location by its approved storage identifier, not a public URL or secret-bearing path, in the continuity receipt.

If any check fails, mark the backup attempt failed. Do not describe it as a successful backup.

## 5. Recover a file or set of files from Git history

First identify a known-good commit from the continuity receipt or reviewed Git history. Never guess a SHA and never use a task's displayed status as evidence of a good recovery point.

For a non-destructive review, create a recovery branch from the current authorized branch and inspect the candidate version:

~~~bash
git fetch origin
git switch -c recovery/task-index-restore-YYYYMMDD origin/fix/studio-controls-regression-recovery-2026-10-31
GOOD_SHA="<verified-commit-sha>"
git show "$GOOD_SHA:docs/recovery/task-index/ViewTube-Task-Index.html" >/tmp/ViewTube-Task-Index.recovered.html
git show "$GOOD_SHA:docs/registry.json" >/tmp/docs-registry.recovered.json
git show "$GOOD_SHA:ideas/registry.json" >/tmp/ideas-registry.recovered.json
~~~

Inspect the recovered copies before replacing anything. For a reviewed partial restoration into the recovery branch:

~~~bash
git restore --source "$GOOD_SHA" -- \
  docs/recovery/task-index/ViewTube-Task-Index.html \
  docs/registry.json \
  ideas/registry.json \
  docs/recovery/task-index/sovereign-module-tasks.json \
  docs/recovery/task-index/PROVENANCE.md

git diff --check
git diff --stat
git diff -- docs/recovery/task-index/ViewTube-Task-Index.html docs/registry.json ideas/registry.json
~~~

Do not force-push, rewrite shared history, restore only one registry while leaving dependent artifacts from an incompatible point, or overwrite newer accepted work without a reviewed comparison. Prefer a new commit or pull request that documents the chosen recovery point and its consequences. If the current branch itself is compromised, restore from the independent bundle in an isolated clone and open a reviewed recovery PR; do not replace the shared branch in place.

## 6. Validate the recovered state

Run the repository checks from the restored checkout:

~~~bash
npm ci
npm run audit:documents
npm run test:document-system
npm run test:convergence-governance
git diff --check
~~~

Then verify the protected set:
- The HTML parses and loads as a self-contained document.
- The Task Index module/task counts and unique IDs match the recorded provenance; no task IDs are silently added, removed, duplicated or renumbered.
- The documentation registry parses and passes its registry/document-system validation.
- The ideas registry parses and passes its governance checks.
- Every registry path resolves to the intended file; no authority is accidentally duplicated or superseded.
- Save, reload, import and export are exercised in a browser using a disposable copy or isolated test profile. Verify desktop and mobile layouts and confirm that no browser-local state is mistaken for shared persistence.
- Compare the recovered files' SHA-256 values with the selected recovery point. Any expected differences must be explained in the recovery receipt.

A passing static check or build does not prove browser persistence, import/export, responsive behavior or restore correctness. Record each applicable result separately.

## 7. Continuity handoff

Every recovery handoff must include:
- repository and authorized branch;
- last accepted commit SHA and timestamp;
- recovery point SHA and backup manifest identifier;
- protected files included and their hashes;
- open PRs and their merge state;
- active decisions/approval gates and what must not be changed;
- last completed verification and outstanding restore/browser checks;
- exact next action and responsible maintainer.

Do not include credentials, private account identifiers or unapproved personal data. Keep the handoff in the existing Conversation OS / handoff process; do not create a competing continuity ledger.

## 8. Restore-drill acceptance record

This section must be completed only after an actual, non-destructive restore drill. Until then, leave the record pending.

| Evidence | Required result | Current state |
|---|---|---|
| Independent backup location | Authorized operator can access it independently of working checkout | NOT VERIFIED |
| Git bundle | git bundle verify succeeds and refs can be inspected in an isolated clone | NOT VERIFIED |
| Protected-file archive | SHA-256 manifest validates and archive extracts | NOT VERIFIED |
| Registry integrity | Both registries parse; repository governance tests pass | NOT VERIFIED |
| Task Index integrity | HTML loads; module/task IDs and uniqueness reconcile | NOT VERIFIED |
| Browser continuity | Save/reload/import/export and mobile/desktop checks pass in isolated profile | NOT VERIFIED |
| Recovery receipt | Commit, hashes, commands, results, deviations and operator are recorded | NOT CREATED |

**Completion rule:** this procedure can be considered operational only after every required drill row has evidence. A written procedure alone does not complete backup, recovery or continuity.

## 9. Safety invariants

- Do not mutate Task Authority lifecycle, acceptance or DONE state during backup or restore.
- Do not use the HTML's localStorage as the only copy of shared work.
- Do not silently merge duplicate task rows or infer missing donor content.
- Do not delete, quarantine or overwrite donor material before a lossless preservation check.
- Do not perform Task Index VNext writer/storage cutover or destructive donor migration under this runbook; those remain subject to their separate Creator approval gate.
- Keep production main untouched unless a separately approved release process explicitly authorizes a change.
