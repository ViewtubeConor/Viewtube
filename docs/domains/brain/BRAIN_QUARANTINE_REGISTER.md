# Brain Quarantine Register

**Status:** Active; compatibility files retained, no destructive source/data deletion
**Updated:** 2026-12-14

| Candidate | Current disposition | Reason / evidence | Removal gate |
|---|---|---|---|
| Legacy ten-question definition array | Retired from active service; field-key adapter remains | Batch 2 centralized question ownership | Remove aliases only after stored-profile and consumer migration proof |
| Legacy `AiBrainCreatorProfile` fields | Retained as compatibility adapter | Existing profile records and sync helpers still read/write them | Zero-consumer proof, migration, rollback |
| Channel Context Intake API/hook | Quarantined from the registered page; source files retained | Route is registered in capability registry and page was its active caller; page now points users to canonical onboarding/settings and no longer invokes scaffold URI | Decide whether route itself can be retired after canonical settings route/feature-flag review; then remove hook/API and registry metadata |
| Evidence Quality Validation API | Scaffold replaced by read-only canonical adapter | Uses `resolveEvidenceIntelligence` → `BrainEvidenceQuality` / analytics-canon; no parallel store or write path | Keep adapter; remove only obsolete scaffold fields/callers after consumer audit |
| Evidence Quality Validation page | Retained as registered UI | Now loads canonical quality report | Full visual/accessibility validation and better report presentation |
| Old profile storage keys | Retained | Browser-local migration and channel-scope compatibility | Export, migration, rollback and cross-channel tests |
| Old profile-only optional fields | Retained | May contain creator data not represented in new questionnaire | Field-use inventory and non-destructive migration |

## Batch 3 quarantine protocol

- Do not delete registered capability pages or files simply because an API uses a scaffold URI.
- The Channel Context Intake page is now a compatibility landing page; its old hook/API remain present but are no longer called by that page.
- Do not remove capability registry entries until route registration, feature flags, deep links, and any external bookmarks have an approved disposition.
- Keep the source files available for recovery until all active consumers are checked.

## Required record for future candidates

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
