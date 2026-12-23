# Video Manager + Video Publisher Requirements Matrix

**Status:** INITIAL INVENTORY — canonical metadata contract only; complete Publisher specification still must be located.

| Capability / field | Manager | Publisher | Current source / canonical owner | Validation / API disposition |
|---|---|---|---|---|
| Video upload/source | No | Required workflow group | `VideoPublisher.tsx`; publish transaction bridge | Publisher only; inspect upload transaction and source selection |
| Title | Edit existing | Required metadata | `CanonicalMetadataSections.tsx` | YouTube video snippet update; validate length and non-empty requirements |
| Thumbnail | Change existing | Select/upload asset | Canonical metadata + thumbnail API | Preserve asset identity; authorized thumbnail operation |
| Visibility | No new publish state | Public/private/unlisted/scheduled workflow | Canonical metadata + publish transaction | Scheduled is ViewTube state; YouTube privacyStatus remains public/private/unlisted |
| Audience / made for kids | Edit if supported | Deliberate declaration | Canonical metadata | Preserve true/false/unset; map only supported API fields |
| Timestamps | Edit if supported | Optional input | Canonical metadata | Preserve existing Education timestamp validation |
| Description | Edit existing | Required metadata | Canonical metadata | Validate and map to snippet description |
| Location | Edit if supported | Optional input | Canonical metadata | Distinguish custom text/resolved place; map only supported recordingDetails |
| Playlists | Edit existing memberships | Select channel playlists | Canonical metadata + channel-connected playlist service | Searchable multi-select with stable IDs; Manager membership diffs; Publisher transaction routing |
| Community | Edit if supported | Optional selection | Canonical metadata | Keep independent of playlists and audience |
| AI Use | Edit internal metadata if exposed | Optional/internal metadata | Canonical metadata + saved metadata options | Preserve legacy aiUse; do not conflate with YouTube synthetic-content disclosure |
| Tags | Edit existing | Metadata selection/generation | Canonical metadata | Validate and map to snippet.tags |
| Category | Edit existing | Select category | Canonical metadata + shared category options | Supported YouTube category list |
| Localization | Edit where supported | Select/configure where specified | Existing metadata/API services require audit | Map only supported localized fields |
| Captions/subtitles | Not a publishing workflow | Publisher capability | Publish transaction bridge includes caption step | Inspect language, asset, upload and transaction contracts |
| Cards | No | Publisher capability | Full source/API audit required | Exact YouTube support and permissions to verify |
| End screens | No | Publisher capability | Full source/API audit required | Exact YouTube support and permissions to verify |
| Advanced settings | No general publisher settings | Full spec-defined inventory | Full source/API audit required | Each setting needs API/permission disposition |
| Monetization / paid promotion | No | Only supported/authorized options | Full source/API audit required | Do not expose unsupported or unauthorized controls |
| Preflight | No publishing preflight | Required | Publish transaction / validation services | Required errors vs optional warnings; actionable links |
| Approval / publish | No | Required | Publish transaction + approved snapshot | Explicit approval; preserve idempotency and recovery |
| Schedule | No new scheduling | Required if selected | Publish transaction schedule/privacy bridge | Valid future timestamp and timezone semantics |

## Manager-specific requirements

- Catalog: channel video inventory, search, filters, sort, pagination/loading/empty/error states.
- Video identity: title, thumbnail, YouTube ID, publication status/date and read-only context.
- Editor: only fields with a supported authorized update operation.
- Bulk edit: explicit affected-video list, supported field operations only, per-video outcome.
- Save: dirty state, field validation, save/retry/error/success.
- No upload, initial publish, schedule-new-video or publish action.

## Publisher specification reconciliation — blocking inventory

The complete current Publisher document has not yet been located. Therefore the rows above are not a claim that the Publisher scope is complete. Once the authoritative document is found, add one row for every individual field/control/choice and record:
1. Requirement source heading and exact field name.
2. Required / optional / conditional / advanced classification.
3. Condition/dependency and default semantics.
4. UI section and canonical Studio Controls primitive.
5. Asset source and selection behavior.
6. Draft/package persistence field.
7. API endpoint/resource field and writable status.
8. Required OAuth scope, channel permission and quota impact.
9. Validation, error and recovery behavior.
10. Focused test and acceptance evidence.

## Source audit observations

- `VideoPublisher.tsx` already imports the publishing transaction bridge, approved transaction operations, package projection, metadata persistence, Vault assets, Toolbox/SubToolbox and canonical metadata sections. Preserve and trace these; do not replace them with a UI-only workflow.
- `VideoManager.tsx` already imports channel video inventory, video bundle, playlist memberships, metadata patch, playlist add/remove and thumbnail update services. Preserve supported behavior while tightening its UI scope to published-video metadata editing.
- `CanonicalMetadataSections.tsx` imports canonical Studio text inputs and existing SubToolbox controls/layouts. Treat this as the shared metadata presentation authority until source audit proves a better canonical owner.
- `Toolbox.tsx`, `SubToolboxLayouts.tsx`, `SubToolboxPrimitives.tsx`, and `src/studio-ui/index.ts` are the shared component foundation.
- The Studio design audit says the five-tier token system, 12-color semantic pair mapping, shared control CSS and public barrel are canonical concerns. Do not locally restyle the tool pages to imitate them.

## Next discovery tasks

- Locate the exact newer Publisher specification and confirm its branch/path/commit.
- Read the full source of both views and metadata components in sections.
- Inventory all Publisher state, UI sections, actions and service calls.
- Inventory all Manager edit fields and save operations.
- Map all canonical Studio Controls primitives used by each.
- Inspect existing focused tests for both views, metadata, package persistence and publish transaction.
- Produce a field-by-field API and persistence map before implementation.
