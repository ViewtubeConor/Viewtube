# Brain Quarantine Register

**Status:** Active register; no source deletions authorized by this document
**Date:** 2026-12-14

| Candidate | Current disposition | Required evidence before quarantine/removal |
|---|---|---|
| Legacy ten-question definition array | Removed from active service; compatibility field list retained | Search all active imports and build/typecheck |
| Legacy `AiBrainCreatorProfile` type and aliases | Retained as compatibility adapter | Consumer migration, stored profile compatibility, rollback |
| Channel Context Intake scaffold API | Not removed | Route, import, runtime caller and test inventory |
| Evidence Quality Validation scaffold API | Not removed | UI caller inventory and deterministic service integration |
| Old profile storage keys | Retained | Export, migration, rollback and cross-channel tests |
| Old profile-only optional fields | Retained | Field usage and data preservation audit |

## Required quarantine record for future candidates

- Path and prior purpose
- Classification and owner
- Last known callers/routes/imports/tests
- Canonical replacement
- Data migration and compatibility implications
- Feature flag or isolation method
- Verification evidence
- Recovery instructions
- Removal deadline and approving change

A quarantine is temporary and must not become a second maintained source tree.
