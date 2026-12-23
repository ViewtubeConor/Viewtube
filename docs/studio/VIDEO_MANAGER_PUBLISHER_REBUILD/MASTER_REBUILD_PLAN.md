# Video Manager + Video Publisher Studio UI Rebuild

**Date:** 2026-12-23  
**Status:** DISCOVERY / DESIGN PLAN — no production UI behavior changed  
**Working branch:** `rebuild/video-manager-publisher-studio-ui-2026-12-23`  
**Base:** `fix/studio-controls-regression-recovery-2026-10-31`

## 1. Objective

Rebuild the Video Manager and Video Publisher front ends as two distinct ViewTube-native Studio tools. Their interiors must use the canonical Studio Controls system and production primitives. Do not create a parallel design system, duplicate primitive implementations, or replace the Project / ContentBuild / Video Package / Publishing Package authorities.

The Publisher is the complete workflow for preparing and publishing an unpublished video. The Manager is for editing metadata on already-published YouTube videos only.

## 2. Source-of-truth and discovery status

### Confirmed repository sources inspected

- `src/views/VideoPublisher.tsx`
- `src/views/VideoManager.tsx` (source inventory; full component audit remains a discovery task)
- `src/components/metadata/CanonicalMetadataSections.tsx`
- `src/components/Toolbox.tsx`
- `src/components/subtoolbox/SubToolboxLayouts.tsx`
- `src/components/subtoolbox/SubToolboxPrimitives.tsx`
- `src/components/subtoolbox/registry.ts`
- `src/studio-ui/index.ts`
- `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md`
- `docs/studio/studio-control-50-design-audit-2026-12-11.md`
- `docs/plans/VIEWTUBE_PUBLISHER_MANAGER_CHANNEL_CONNECTED_CONTROLS_PLAN_2026-10-09.md`
- `package.json`

### Important source-resolution blocker

The previously referenced `YOUTUBE_STUDIO_PUBLISHER_SPEC.md` and branch `feature/youtube-studio-publisher-spec-2026-12-23` were not retrievable at the claimed repository-root path or the likely `docs/`, `docs/plans/`, and `docs/product/studio-hub/` paths. Do not claim the complete new publishing document has been reconciled until its actual path/ref is located and fetched.

The 2026-10-09 Publisher/Manager controls plan is available and is a useful existing contract, but it is not a substitute for the newer complete publishing specification.

### Existing canonical metadata contract to preserve

The existing plan establishes this canonical section order:

1. Video Upload (Publisher only)
2. Title
3. Thumbnail
4. Visibility
5. Audience
6. Timestamps
7. Description
8. Location
9. Playlists
10. Community
11. AI Use
12. Tags
13. Category

It also establishes important semantics:
- YouTube privacy status is only `public | private | unlisted`; Scheduled is a ViewTube workflow state with a valid future timestamp, never a YouTube privacyStatus value.
- Playlists must be channel-connected, searchable multi-selects storing stable playlist IDs.
- Location must distinguish creator-entered text from resolved place identity and map only supported YouTube recording fields.
- Audience must preserve `true | false | unset`, not silently default unknown to No.
- General AI assistance and YouTube altered/synthetic-content disclosure are separate concepts.
- Publisher owns unpublished-project upload/publish; Manager owns edits to already-published videos.
- Project, ContentBuild, Video Package and Publishing Package remain canonical durable authorities.

## 3. Product boundary

### Video Manager — published-video metadata editor

Allowed:
- Browse/search/filter/sort existing channel videos.
- Select one or multiple existing published videos.
- Review existing metadata.
- Edit supported metadata: title, description, thumbnail, tags, category, playlist membership, language/localization, location/recording metadata, audience/community fields and other supported editable metadata in the final API capability matrix.
- Bulk metadata changes with explicit affected-video review.
- Validate, save, retry and inspect save outcomes.

Not allowed:
- New video upload.
- Initial publishing workflow.
- New-video scheduling/premiere flow.
- End-screen/card construction as a publishing workflow.
- Publish action or bypass into Publisher's transaction.
- A second independent Publishing Package store.

Status, publication date and video identity may be displayed as read-only context. Only settings with a supported, authorized update operation may be actionable.

### Video Publisher — complete new-video publishing workstation

Must expose all specification-defined required, optional, conditional and advanced options, including:
- Source video selection/upload and processing.
- Metadata and generated/manual variants.
- Thumbnail and other asset selection.
- Playlist selection.
- Audience and disclosure semantics.
- Video elements (captions/subtitles, cards, end screens and other specified elements).
- Advanced YouTube settings and channel-dependent settings.
- Visibility and scheduling.
- Preflight validation and warnings.
- Exact final configuration review.
- Explicit approval.
- Publish/schedule operation, transaction state, recovery and outcome.

Do not finalize the Publisher field inventory from assumptions. The newer complete Publisher specification and YouTube API capability/permission mapping are mandatory inputs.

## 4. Shared Studio Controls design contract

- Use actual production imports from the canonical Studio Controls public surface and shared Toolbox/SubToolbox system.
- Reuse existing components and variants before proposing primitive changes.
- Extend a canonical primitive and its reference-library specimen only when a documented gap exists.
- No page-local imitation of Studio Controls.
- No parallel CSS geometry, color tokens, typography or control state model.
- Use canonical size tiers, palette pairing, focus/disabled/loading/selected/validation states, split geometry and icon sizing.
- Preserve full-width row behavior and responsive sizing.
- Use supreme collapsible intermodules for major groups; when opened, group related fields in interior standard-sized collapsible modules.
- Avoid narrow left-column layouts and unused white space on mobile.
- Desktop may use columns only where field relationships and responsive behavior justify them; mobile is a true single-column flow.

### Shared structural primitives to reuse or certify

- Toolbox / ToolboxScaffold and SubToolbox.
- SubToolboxLayouts (grid, stack, actions).
- SubToolboxPrimitives (inputs, text areas, buttons, file targets, output cards, state panels).
- Canonical metadata sections.
- Studio UI public barrel and confirmed primitive catalog.
- Existing workflow navigation, split modules, icon/title modules, badges, toggles, dropdowns, multi-selects, sliders and validation primitives as relevant.

## 5. Proposed information architecture

### Manager

1. Channel Video Catalog — search, filters, sort, selection.
2. Selected Video — identity, thumbnail, status and read-only context.
3. Metadata Editor — canonical editable metadata sections.
4. Bulk Metadata Operations — only supported bulk-edit operations.
5. Save / Change Review — dirty state, validation, affected videos, save result.

### Publisher

1. Source Video & Upload.
2. Details & Metadata.
3. Thumbnail & Creative Assets.
4. Video Elements.
5. Advanced Settings.
6. Audience, Disclosure & Monetization (only where applicable and authorized).
7. Visibility & Scheduling.
8. Preflight & Validation.
9. Final Review & Explicit Publish Approval.
10. Publish Transaction & Recovery.

The exact grouping/order must be reconciled to the newer complete Publisher specification. Do not omit fields to fit this proposed navigation.

## 6. Layout requirements

### Shared shell
- Full-width main toolbox.
- Supreme collapsible intermodules for major workflow groups.
- Standard collapsible interior modules for subgroups.
- Persistent workflow status and contextual video/package identity.
- Clear selected, incomplete, warning, error, saving and saved states.
- Shared action footer with actions appropriate to each tool.
- Accessible keyboard and focus behavior.

### Manager
- Catalog-first, with a compact filter/search toolbar and readable video rows.
- Selected video metadata editor should be a deliberate workspace, not a squeezed sidebar on mobile.
- Bulk operations must clearly identify all affected videos before saving.

### Publisher
- Persistent source-video identity and preview.
- Workflow navigation and completion/readiness state.
- Full-width form groups; no cramped two-column form grid.
- Advanced controls remain accessible when collapsed.
- Issues link to the exact field/module that needs attention.
- Final review shows the exact approved payload and operation.

### Mobile
- Single-column layout.
- No horizontal overflow, clipped controls, or narrow left-column content.
- Full-width inputs and module headers.
- Catalog and editor become sequential views.
- Critical actions remain reachable without obscuring form content.

## 7. Data and transaction invariants

Preserve the established lifecycle:

Project → ContentBuild → Video Package → Publishing Package → Publish Transaction / Approved Snapshot → YouTube video identity → analytics/history.

- Publisher owns creation and execution of the publishing transaction for unpublished content.
- Manager edits existing published-video metadata through its update services.
- Manager edits must not silently mutate the historical approved Publishing Package snapshot.
- Publisher drafts and selections must persist through the canonical package authorities, not a new local-only permanent store.
- Asset references must preserve Vault identity, provenance and version.
- Retries, ambiguous outcomes and partial failures must preserve transaction identity and recovery semantics.
- No UI may claim success until the underlying operation reports success.

## 8. Implementation sequence and gates

### Phase 0 — Complete discovery (no production changes)
- Locate and fetch the actual newer Publisher specification.
- Read the full Manager and Publisher source files.
- Inspect canonical metadata sections, Toolbox/SubToolbox, Studio UI barrel and Confirmed Primitive Library.
- Trace upload, playlist, metadata update, video elements, visibility/schedule, preflight, publish transaction and approved snapshot services.
- Inspect route mounting and existing tests.
- Build a field-by-field requirements matrix: required/optional/conditional, UI control, canonical primitive, persistence field, API mapping, permission, validation, test.

**Gate:** no unresolved publishing field inventory; every field has a source and API disposition.

### Phase 1 — Baseline tests and component map
- Discover and run the relevant existing focused tests.
- Add contract tests for Manager/Publisher ownership and complete field coverage before changing behavior.
- Add responsive layout contracts where current test patterns support them.
- Identify missing canonical primitives separately from missing tool composition.

**Gate:** tests capture existing behavior and required new contracts.

### Phase 2 — Standalone prototypes
- Build separate full-page Manager and Publisher prototypes using production Studio Controls imports/styles where feasible.
- Use realistic content and all specification-defined fields.
- Verify desktop and narrow mobile widths.
- Do not modify Confirmed Primitive Library or production views until prototype review.

**Gate:** both prototypes pass visual and layout review.

### Phase 3 — Shared shell and Manager
- Implement shared toolbox shell using canonical primitives.
- Rebuild Manager catalog and metadata editor.
- Preserve channel playlist membership semantics and update API boundaries.
- Add explicit bulk-edit review and save outcomes.

**Gate:** Manager tests pass; no upload/publish actions exposed.

### Phase 4 — Publisher
- Implement all specification-defined sections, inputs, conditional fields, asset selectors and advanced settings.
- Preserve package persistence and generation lineage.
- Wire each section to the correct service/transaction.
- Add preflight, exact review, approval and transaction recovery.

**Gate:** every requirement row is implemented or explicitly marked unavailable with reason; no silently omitted options.

### Phase 5 — Verification
Use repository scripts, not guessed commands:
- Focused tests for changed components/services.
- `npm run typecheck`
- Relevant `vitest run <paths>` / declared test scripts.
- `npm run build`
- Studio Controls governance and visual contract checks.
- Responsive/browser verification with screenshots and console inspection where available.
- API contract and authorized-account tests for channel-connected behavior.

**Gate:** tests, typecheck and build pass; screenshots and runtime evidence are recorded; regressions are resolved.

### Phase 6 — PR and deployment
- Keep the work on this dedicated branch.
- Reconcile with the current default branch before PR.
- PR into the repository's actual default branch.
- Do not merge or deploy without explicit review/approval and verified CI.
- Report commit, PR, checks, deployment and runtime verification separately.

## 9. Acceptance criteria

- Every field and option in the newer Publisher spec appears in the requirements matrix and has a UI/API disposition.
- Publisher exposes all required, optional, conditional and advanced settings.
- Manager is restricted to existing-video metadata editing.
- Both tools use canonical Studio Controls production primitives.
- No duplicate control implementations or competing metadata sources.
- Supreme intermodules contain standard interior collapsible groups.
- Full-width responsive layout works on desktop and mobile.
- Project/package/asset identity and provenance survive the workflow.
- Preflight, explicit approval, transaction recovery and honest operation states work.
- Focused tests, typecheck, build and relevant governance checks pass.

## 10. Current execution status

- [x] Dedicated rebuild branch created from the repository's stated default branch.
- [x] Existing 2026-10-09 Publisher/Manager metadata plan inspected.
- [x] Current Publisher source and Studio Controls architecture/design references inspected.
- [ ] Locate and reconcile the newer complete Publisher specification (blocking complete field inventory).
- [ ] Full source/API/primitive audit.
- [ ] Field requirements matrix.
- [ ] Manager and Publisher standalone prototypes.
- [ ] Production implementation.
- [ ] Tests, build, PR and deployment.

**No production UI changes, test passes, deployment or merge are claimed by this planning commit.**
