# ViewTube Creator Vault — Revised Implementation Plan

**Production Date:** 2026-12-09  
**Last Edited:** 2026-12-09  
**Class:** ACTIVE_PLAN  
**Status:** ACTIVE — current controlling plan for Vault simplification and library/import consolidation  
**Domain authority:** `docs/domains/VAULT.md`  
**Technical authority:** `docs/vault/VAULT_ASSET_WORKBENCH_MASTER.md`  
**Task collection:** `tasks/viewtube-vault/todo.md` (historical lane ledger; new task identities/status changes remain subject to Task Authority)  
**Plan family:** `PLAN-FAMILY-ASSET-VAULT`

## 2026-12-09 — Current controlling execution plan

### Why this update exists

The Vault has accumulated overlapping panels, controls, filters and proposed features. The current objective is to simplify the creator-facing product around one useful asset library and one coherent import/organization flow. The supplied Vault wireframes, 60 improvement ideas, November 29 source analysis and earlier Vault plans are consolidated here.

This section is the **current execution order**. Earlier Lane A–G and Workbench continuation material below is retained as provenance and technical planning history. Do not resume an older phase solely because it remains in this file or has unchecked items in the historical task ledger. Reconcile every candidate against current code, current Task Index state and this plan before implementation.

### Product outcome

A creator can import files, have their types detected automatically, assign tags and groups to all or selected staged files, and then find and manage those assets from one compact library. Search, sort, groups, tags and filters have one clear owner. The library shows truthful results and useful media-first cards on desktop and mobile.

### Decisions for this execution

1. **One library toolbar owns discovery.** Search, sort, Groups, Tags and filter access live together. Duplicate tag/group filter affordances are removed after the replacement controls are verified.
2. **Groups reuse manual collections.** Keep existing IDs, membership and Brand Kit role. Groups use union semantics; Ungrouped is available; clear means SHOW ALL. Projects and Smart Collections remain distinct.
3. **Tags are multi-select and case-insensitive.** Tags default to ANY matching; ALL is explicit. Migrate legacy single-tag state without losing saved workspaces.
4. **Import is one flow.** Remove file-type selection and infer type from MIME → extension → magic bytes. Use one staged review experience with Apply to all and Apply to N selected for tags/groups.
5. **No hidden import defaults.** The imported tag is visible/removable. Per-row edits remain independent; defaults apply when staging a new row.
6. **No silent truncation.** Group filtering occurs before pagination/limits; the UI shows truthful totals and does not imply a truncated result set is complete.
7. **Preserve canonical ownership.** Extend existing adapters, manual collections, workspace state, operation ledger and shared controls. Do not add a parallel asset store, group database, project system or UI primitive family.
8. **Keep the UI focused.** Library first, media-first cards, contextual Inspector and selection actions, compact idle Task Center, progressive disclosure for advanced operations.
9. **Keep implementation status honest.** The November 29 audit was static and branch/commit-specific. Recheck every finding on the exact target branch before treating it as current.

### Phase 0 — Exact-head reconciliation and baseline

- [x] Confirm the target branch/head and locate the active Vault implementation, route, adapters, import staging, collection model, workspace-state owner, search/filter implementation, action map and tests. (2026-12-09 static source audit; target head `1845cbeaa1d8e6562c932edccfa4dce93bf523ee`.)
- [x] Reconcile the supplied November 29 findings with the exact target: first-100 result cap, filter order, tag normalization, hidden imported tag, type override, group-at-import support, batch writes and current page size. (Findings below.)
- [ ] Reconcile all unfinished items in `tasks/viewtube-vault/todo.md` against current source and canonical Task Index state. The canonical Task Index location/state was not discoverable from the current repository search; preserve historical IDs and completed evidence and do not bulk-close or recreate tasks.
- [x] Identify existing active PRs/branches and any concurrent edits to the large Vault view before choosing implementation slices. (2026-12-09: no open Vault-specific PR identified; the 10-31 target and separate `vault/phases-0-1-2-workbench` / `vault/phase-8-operation-store-current` branches are divergent donor lines, not merge-ready replacements.)
- [ ] Capture a complete baseline focused test, typecheck, changed-file lint, build and desktop/mobile runtime matrix. Partial GitHub Actions evidence is recorded below; local checkout and browser certification remain unavailable in this pass.

**Exit gate:** a source-backed current-state matrix distinguishes VERIFIED, PARTIAL, MISSING, BLOCKED and UNKNOWN. Every proposed change has an exact owner and no-loss migration path.


### Phase 0 audit snapshot — 2026-12-09

**Exact refs inspected**

- Implementation target: `fix/studio-controls-regression-recovery-2026-10-31` at `1845cbeaa1d8e6562c932edccfa4dce93bf523ee`.
- Current default branch: `main` at `524fbcefd37f34b12d34a57d2725b2280c6692ab`.
- The target branch compares as 68 commits behind `main` and divergent. Its Vault view contains materially more Vault-specific work than the current main view (4,255 lines versus 3,486 at the inspected refs). Do not fast-forward, rebase, merge or replace either line without a path-level preservation audit. Continue this Vault work on an isolated branch based on the designated 10-31 target; treat eventual integration with main as a separate merge gate.
- Related donor branches found: `vault/phases-0-1-2-workbench` at `a6f5d7f98f70cf6572ce54281e979d8133a4adcd` and `vault/phase-8-operation-store-current` at `460f1f6532c9ba877f32a41a96117d94f7703b5d`. Their existing work is evidence/donor material only until exact file-level comparison proves a needed, non-duplicative change.
- The two open repository PRs found during this audit concern Partnerships and Studio Controls/Beta domains; neither is a Vault implementation PR.


**Task Authority / Task Index reconciliation — read-only**

- Canonical governance: `docs/governance/TASK_AUTHORITY.md` (inspected SHA `7f19660277d105728c6618ba21c1bcaa525bd381`). Task Authority is the only governed interface allowed to commit canonical task identity and lifecycle state.
- Versioned Task Index projection: `docs/recovery/task-index/ViewTube-Task-Index.html` (inspected SHA `9fdb062c3a1a9db9ca0d905344b25cbe6260d913`). It is a 1,577-task / 36-module recovery projection, not a separate live lifecycle database. Embedded `initialStatus` values are donor defaults, not proof of current canonical status.
- Existing Vault/resource module identities include `vt-1681`–`vt-1692` and `vt-2384`–`vt-2390`. The current simplification work is a continuation of the existing `vt-1684` search/sort/filter/preview/notes/tag capability and `vt-1687` tag-system capability; it also touches the existing persistence concern `vt-1683`. Related page/route/registry identities include `vt-2603`, `vt-2804`, `vt-2805`, `vt-2807`, `vt-2808` and `vt-2810`.
- Related visual/component tasks include `vt-2671` and `vt-2673`–`vt-2676`. Cross-tool integration identities such as `vt-1689` remain separate and are not expanded by this page-only work.
- `tasks/viewtube-vault/todo.md` remains the detailed historical RH work ledger. Its checked RH-A/RH-B/RH-C/RH-D/RH-UX entries are historical completion evidence; open RH-E/RH-F/RH-G work remains outside this import/library simplification slice.
- No canonical VT task IDs were created, deleted, merged, or status-mutated in this work. Until a certified Task Authority writer accepts a mutation proposal and records its receipt, Task Index lifecycle is READ / RECONCILE / PROPOSE only.

**Source-backed status matrix on the 10-31 target**

| Concern | Status | Exact evidence / implication |
|---|---|---|
| Route and page | VERIFIED | `src/app/AppRoutes.tsx` mounts `/vault` to `src/views/CreatorVaultOS.tsx`. The page is an existing integrated workspace, not a blank slate. |
| Asset identity and storage | VERIFIED | `src/services/vaultAdapter.ts` owns asset records; browser `localStorage` is the current persistence boundary. Do not describe it as server-durable storage. |
| Import type detection | MISSING (target behavior) | `src/services/vaultImport.ts` classifies from MIME only. No extension map or byte sniffing exists. |
| Import type override | PRESENT, SHOULD REMOVE | `PendingVaultImport.kind` remains patchable; the view renders a per-row Type dropdown with nine options. |
| Import mode split | PRESENT, SHOULD REMOVE | The Import Station exposes DIRECT/STAGED; `importTagsMode` also remains in the view and persisted workspace model. |
| Hidden default tag | PRESENT | The import default is `[\"imported\"]`; the visible import chips are generated from `CORE_TAGS`, which omits `imported`. |
| Import groups | MISSING | `PendingVaultImport` has no `groupIds`; import UI has no group assignment in staging. |
| Pending bulk actions | MISSING | Per-row tag editing exists; there is no shared Apply to all / Apply to N selected tag-and-group bar. |
| Manual groups | VERIFIED, PARTIAL | Existing manual Collections and Brand Kit role are canonical starting points. Current service exposes single-collection membership writes only. |
| Group cleanup on asset deletion | MISSING | `deleteVaultAsset` removes the asset record but does not clean manual-collection membership. |
| Search result cap | PRESENT, DEFECT | `searchVaultAssets` clamps results to 100 before the caller can apply group membership. |
| Group allow-list / Ungrouped filtering | MISSING | Search input has no group allow-list or ungrouped constraint. |
| Tag search matching | PARTIAL | Search accepts `tags[]` and `tagMode`, but workspace state and view still store one `selectedTag`. |
| Tag identity and option counts | NOT CONSOLIDATED | No shared normalization/option builder exists; case-insensitive identity is not enforced consistently across the view. |
| Filter persistence | PARTIAL | Workspace state persists one selected tag, but group selections and multi-tag match mode do not exist. `activeCollectionId` is view-local state. |
| Batch asset writes | MISSING | Import ingestion uses the per-asset adapter path; no batch import write API exists. |
| Test quality | PARTIAL | Service tests cover current simple behavior. `CreatorVaultOS.pendingTags.test.ts` and `CreatorVaultOS.zoneTag.test.ts` assert source strings rather than user-visible outcomes. Replace these only when the corresponding behavior is moved or changed. |

**CI baseline at the inspected target head**

GitHub Actions run `48295477559` was triggered by the push at the audited head:

- `production-build`: PASS.
- `local-smoke`: PASS.
- `test:vault-operation-store`: PASS (5 tests).
- Existing focused Vault tests observed in the full-suite log, including `vaultImport`, `vaultWorkspaceState`, `vaultManualCollections`, `CreatorVaultOS.pendingTags` and `CreatorVaultOS.zoneTag`: PASS at this head.
- `full-suite`: FAIL from unrelated current failures, including Brain UI assertions, evidence presentation assertions, a missing `@testing-library/react` package in a settings test, and other non-Vault contracts. The log did not show failures in the focused Vault tests listed above.
- `static-quality`: FAIL in repository-wide TypeScript checks, with reported failures in Studio component catalogs, Brain services/tests, settings tests and other non-Vault areas.
- `source-governance` and `focused-contracts`: FAIL in Studio catalog/dropdown contracts, not in the Vault import/group/tag tests.
- No local command execution, changed-file lint, desktop/mobile browser walkthrough or screenshot certification was performed in this pass.

**Phase 0 disposition**

The static source reconciliation and branch inventory are complete. Phase 0 is **not closed**: canonical Task Index reconciliation and a complete executable/runtime baseline remain outstanding. Phase 1 must be performed as narrow service slices with behavior tests written first. No claim of test success may be based on GitHub source readback alone.

### Phase 1 progress — service foundations (2026-12-09)

**Execution branch:** `vault/library-import-foundations-2026-12-09`  
**Draft review:** [PR #11](https://github.com/ViewtubeConor/Viewtube/pull/11), targeting `fix/studio-controls-regression-recovery-2026-10-31`.

Implemented and covered by behavior tests:

- `src/services/vaultLibraryFilters.ts`: normalized tag identity, legacy selected-tag migration, case-insensitive tag options with first-seen display labels and per-asset counts, stable pinned-first tag-hotkey ordering, live group counts, Ungrouped count, and group-union / Ungrouped allow-list resolution.
- `src/services/vaultAdapter.ts`: `assetIdAllowList` support applied before sorting and the existing result limit; normalized case-insensitive tag matching; one-write `createImportedVaultAssets` batch path; stale manual-group membership cleanup when a trashed asset is permanently deleted.
- `src/services/vaultManualCollections.ts`: one-write multi-group membership addition and cross-group asset-membership cleanup.
- `src/services/vaultImport.ts`: asynchronous MIME → extension → short signature detection; pending imports now carry `groupIds`; pure bulk helpers apply tags and groups to selected pending rows. ZIP/archive containers map to the existing `document` kind; no new asset kind was introduced.
- `src/services/vaultWorkspaceState.ts`: read-side migration from the legacy single tag into normalized `selectedTags[]`, plus normalized `selectedGroupIds[]` and ANY/ALL mode. The legacy `selectedTag` display casing is preserved for the still-unmigrated view.

**Exact PR CI evidence:** run `48305069327` at head `c0b5dbcd5a508b7ccf7fb292e1227074b657bcfd`.

- New Vault service tests passed: `vaultImport` (7), `vaultLibraryFilters` (9), `vaultWorkspaceState` (5), `vaultManualCollections` (4), `vaultAdapterBatchImport` (2), `vaultAdapterGroupFilter` (2), and `vaultAdapterTagFilter` (2) — 31 tests total. Existing `CreatorVaultOS.pendingTags` and `CreatorVaultOS.zoneTag` tests also passed.
- `production-build` and `local-smoke`: PASS.
- `full-suite`: FAIL, with 64/682 test files failing and 284/3,815 tests failing elsewhere in the repository. All 31 new Vault service tests and the two existing focused Vault view tests passed; the failure count matches the prior repository baseline.
- `static-quality`: FAIL on repository-wide TypeScript errors in Studio, Brain, settings and other non-Vault files; no new Vault-file type errors were reported in that run.
- `source-governance`, `focused-contracts` and `gemini-governance`: existing non-Vault failures remain. Do not claim repository-wide CI is green.

**Phase 1 service disposition:** the reusable helper and adapter foundations are implemented and their focused tests pass. The view has not yet been migrated to consume the new APIs. Remaining service-to-page handoff work is tracked in Phase 2/3: persist multi-filter state from the page, drop stale selected group IDs after loading live groups, wire the group/tag helpers into the Library toolbar, use the batch import path from the actual import flow, and complete browser/mobile certification. The current Type dropdown, DIRECT/STAGED controls, hidden `imported` default, and lack of import-time group UI are intentionally not removed yet; that remains the later import UI phase.

### Phase 1 — Data and service foundations

- [ ] Add or consolidate pure helpers for normalized tags, tag option counts, selected-tag migration and group allow-list resolution.
- [ ] Extend search inputs with selected-group allow-list and Ungrouped semantics; apply membership filters before result limits/pagination.
- [ ] Normalize tag identity case-insensitively while retaining a canonical display label.
- [ ] Compute group/tag counts from live assets and remove stale memberships when an asset is deleted.
- [ ] Add batch collection membership writes and a batch asset-import write path so multi-file imports do not rewrite the full store once per file.
- [ ] Add MIME → extension → magic-byte type detection and a table-driven test suite for generic/empty MIME and common file types.
- [ ] Add backward-compatible workspace-state migration from selectedTag to selectedTags[] and persist selectedGroupIds, selectedTags and tagMatch.
- [ ] Stabilize tag hotkey order using pinned tags first, then alphabetical; do not derive hotkeys from a shifting alphabetical array alone.

**Acceptance:** service tests prove group union (including assets beyond the former first 100), Ungrouped, ANY/ALL tags, case normalization, migration, stale-group handling, type detection and one-write batch behavior. Existing asset IDs and collection memberships remain intact.

### Checkpoint 1 — Foundation

- [ ] Focused Vault service tests pass.
- [ ] Existing saved workspaces and collections load without error.
- [ ] No new duplicate persistence owner or unverified processor has been introduced.
- [ ] Typecheck/build results are compared with the recorded baseline.

### Phase 2 — Unified Library toolbar and filters

- [ ] Place Search (with clear action), Sort, Groups, Tags and Filter access in one compact Library toolbar.
- [ ] Sort by Title, Date, Type, Size, Last edited and Tag(s); define the date field explicitly and handle missing metadata deterministically.
- [ ] Add Groups multi-select legend with live counts, Ungrouped, ALL GROUPS placeholder and SHOW ALL clear behavior.
- [ ] Add Tags multi-select legend with live counts, Untagged, ALL TAGS placeholder, and ANY/ALL switch.
- [ ] Add removable active-filter chips and one Clear all action.
- [ ] Show Showing N of M when filters are active; add filter-aware zero-result states.
- [ ] Persist the selected filters and match mode.
- [ ] Remove duplicate tag-filter controls from secondary panels once parity is verified.
- [ ] Reuse the existing StudioLegendMultiDropdown. Add searchable behavior to the shared primitive only if tag/group scale and measured usability justify the cross-system change; do not create a Vault-only dropdown.
- [ ] Ensure mobile menus use the established sheet/panel pattern and do not overflow at narrow widths.

**Acceptance:** selecting groups A and B shows their union without truncation; SHOW ALL restores the full library; tag ANY/ALL changes matching as expected; filters survive reload; removed groups are migrated away; Brand/brand resolve to one option; desktop and phone layouts remain usable.

### Phase 3 — Simplified Import & Tags

- [ ] Remove the per-file Type dropdown and show detected type as a read-only badge.
- [ ] Remove the TAGS/IMPORT mode split and DIRECT/STAGED mode selector when the unified flow is ready.
- [ ] Add single and batch file intake with staging rows and per-file status.
- [ ] Add Apply to all controls for tags and groups.
- [ ] Add row selection and Apply to N selected controls for tags and groups.
- [ ] Keep per-row tag/group editing and make the imported default tag visible and removable.
- [ ] Apply import defaults at staging time; changing defaults later must not rewrite existing staged rows.
- [ ] Add group multi-select and optional canonical Project assignment during import.
- [ ] Replace the two-mode choice with Skip review when no duplicates, preserving safe duplicate-preflight behavior.
- [ ] Add actionable preflight failures, retry, per-file progress and batch summary.
- [ ] Preserve exact-duplicate resolution to the existing canonical asset.
- [ ] Verify Zone Tag behavior against the new tag controls rather than preserving duplicate tag-management UI.

**Acceptance:** mixed file types are detected without a type selector; tags/groups apply to all or exactly the selected staged rows; removing the imported chip removes it from applicable staged rows; duplicate/failed items remain understandable and recoverable; no accidental project-name-only relationship is created.

### Checkpoint 2 — Core creator workflow

- [ ] A creator can import one file and a mixed batch.
- [ ] A creator can apply one or several tags to one or many staged assets.
- [ ] A creator can assign one or several groups to one or many staged assets.
- [ ] A creator can find those assets using search, sort, group and tag filters.
- [ ] A creator can clear all filters and recover the complete library.
- [ ] Duplicate, failure and retry behavior is visible and tested.

### Phase 4 — Cards, inspection and selection actions

- [ ] Align cards to the media-first layout: title left, compact type/state icon right, appropriate preview and neutral landscape placeholder fallback.
- [ ] Keep card metadata concise; move notes and deep metadata into the contextual Inspector.
- [ ] Show compact tag/group membership without overwhelming the preview.
- [ ] Keep one contextual selection action bar for single/multi-asset actions.
- [ ] Preserve Quick Look, Compare, Inspector and existing supported workbench capabilities without duplicating their controls.
- [ ] Verify selection, scroll, view mode and workspace preferences through navigation and orientation changes.
- [ ] Make empty, loading, unsupported, permission-denied and failure states explicit.

**Acceptance:** the first viewport is library-first; cards communicate asset type and state; Inspector and selection actions have one owner; no unnecessary panel stacks or clipped controls on desktop, mobile portrait or landscape.

### Phase 5 — Storage, operations and handoff integrity

- [ ] Reconcile the actual storage adapter and durability boundary. Clearly distinguish localStorage/browser cache from durable server storage.
- [ ] Surface quota/storage warnings only when the adapter can provide truthful measurements.
- [ ] Record import and group changes through the existing operation ledger where supported.
- [ ] Verify asset identity, versions, duplicate resolution, deletion cleanup and lineage after bulk operations.
- [ ] Verify explicit handoffs to Projects/ContentBuild, Asset Engine, Editor and other tools using their existing contracts.
- [ ] Ensure external destinations are labeled as handoffs and cannot be confused with Vault-native operations.
- [ ] Keep unsupported processors and unavailable services visibly blocked; do not simulate success.

**Acceptance:** no lost asset/group membership, no duplicate identity, no stale counts, no silent partial failures, and no competing project/asset/operation stores.

### Phase 6 — Certification and close-out

- [ ] Replace brittle source-text tests with behavior tests for moved service logic where touched.
- [ ] Run focused Vault service/view tests, relevant integration tests, TypeScript check, changed-file lint and production build.
- [ ] Exercise import, mixed types, duplicate, failed preflight, retry, group filtering, tag ANY/ALL, migration and batch actions in the running app.
- [ ] Capture and review desktop, mobile portrait and mobile landscape states. Screenshots support but do not replace behavior verification.
- [ ] Update `docs/domains/VAULT.md`, `docs/Vault.md`, the technical master where needed, the Vault action capability map, shared Studio control inventory and canonical task records.
- [ ] Record exact branch/head, commands, test outcomes, screenshots, runtime findings and unresolved blockers in the appropriate receipt/handoff.

**Final exit gate:** core workflows pass acceptance; no new unexplained failures versus baseline; all implementation claims have source/test/runtime evidence; the exact target commit is read back and reverified; no duplicate system or task authority has been created.

### Scope control and deferred work

The existing broader Workbench plan includes Project Builder donor upgrades, editor transforms and matching-tool donor harvests. Those are not part of the first Vault simplification release. Keep them only where already implemented and verified or where a separate existing owner/plan explicitly requires them. Revisit them after the core library/import workflow is stable and after a gap audit proves a creator-facing need.

Do not automatically create sixty implementation tasks from the sixty ideas. Ideas remain candidates; implement only the subset that improves the core workflow and is accepted through the existing task/convergence process.

### Key risks

| Risk | Mitigation |
|---|---|
| The large CreatorVaultOS view is shared across branches | Small vertical slices, exact-head reconciliation and no broad rewrite |
| Existing workspaces contain legacy filter state | Backward-compatible migration with fixtures and regression tests |
| Collections contain stale IDs | Derive counts from live assets and clean memberships on deletion |
| Search caps hide matching assets | Filter before pagination and report truthful totals |
| LocalStorage writes become expensive or hit quota | Batch writes; expose limits honestly; do not claim server durability |
| Shared Studio controls changes affect other pages | Extend the canonical primitive only when justified; update shared inventory/tests |
| Historical task ledger differs from Task Authority | Preserve lineage and reconcile before task lifecycle mutation |

### Open decisions

- Whether the visible word “Groups” should replace “Collections” throughout all Vault UI or only in the library controls. Default for this plan: use “Groups” for manual creator collections in the new library controls, preserve internal IDs and historical names, and migrate other labels only after a complete reference audit.
- Whether the former 100-result cap is replaced by pagination or windowed rendering. Required outcome: no silent truncation; choose the smallest change compatible with the existing library.
- Whether searchable dropdown support is needed immediately. Default: do not modify the shared primitive until measured group/tag scale demonstrates the need.

---

## Preserved prior plan and execution history

The material below is retained to preserve prior decisions, donor findings, task references and implementation history. It is subordinate to the current controlling plan above. Reconcile each old item against current source and Task Authority before resuming it.

# ViewTube Creator Vault — Revised Implementation Plan

## Reset reason

The uploaded donor ZIP proved the earlier plan captured the large systems but missed several interaction/workflow details and cross-tool donor opportunities. This plan replaces the previous single-owner merge assumption.

## Phase 0 — planning and merge reset

- merge the re-harvest authority documents;
- PR #425 is historical planning provenance; this plan supersedes its donor analysis;
- PR #426 already merged and is the Lane A implementation baseline;
- do not wholesale merge Vault-Tool;
- audit current main against this revised plan before continuing follow-on donor features.

## Phase 1 — Lane A: Vault foundation

- real /vault route;
- canonical Toolbox/SubToolbox shell;
- Asset Library / Navigator / Inspector;
- search/filter/sort;
- Spectrum Tags;
- base workspace persistence;
- multi-select;
- base Batch Processor;
- base Import Station.

Follow-up repairs on the merged baseline:
- Shift range selection;
- direct/staged intake distinction;
- compatibility with PR #427 media-player primitives;
- route + service tests and rendered verification.

## Phase 2 — Lane B: interaction and organization

- Space Quick Look using canonical media-player primitives;
- Esc close behavior;
- Cmd/Ctrl+K Vault command/search action;
- Cmd/Ctrl+G create/attach project from selection;
- split-pane explorer;
- chronological timeline;
- Smart Collections;
- Favorites / Inbox / Archive / Trash;
- workspace Arrange Mode;
- module visibility preferences;
- optional 2/3-column density preference;
- saved scratchpad/checklist panels.

## Phase 3 — Lane C: intake and processing jobs

- global drag/drop capture;
- file metadata extraction;
- image dimensions;
- video duration/resolution;
- video thumbnail frame extraction;
- direct import;
- staged editable intake drafts;
- content hash;
- duplicate check;
- per-item accept/reject;
- real scanner/job lanes for EXIF/vision/transcript only when backed;
- proxy derivative job;
- progress/retry/error/task center.

## Phase 4 — Lane D: versions, captions, dependency projection

- version carousel;
- detach version preserving lineage;
- lineage/usage/rights;
- transcript/caption linked artifact;
- timestamped caption editor;
- real SRT/VTT export when available;
- transcript → Script derivative;
- project/content-build creation from selected assets;
- dependency/readiness projection;
- manifest JSON;
- factual package/storage size.

## Phase 5 — Lane E: Project Builder / Board donor upgrades

- map donor nine-stage creator lanes to canonical ContentBuild lifecycle;
- priority;
- due date;
- detail tabs;
- core promise/audience/runtime;
- phase progress;
- storyboard shot records;
- title drafts + primary selection;
- phased checklists;
- derive phase progress from checklist completion;
- script word/read-time;
- linked Vault picker;
- BrainRuntime project research handoff;
- published metric projection.

## Phase 6 — Lane F: Editor/media donor upgrades

Only after VT_E1 gap audit:
- default Create Derivative;
- explicit overwrite guard;
- batch transform request;
- trim/crop/color/LUT gaps;
- alias filename;
- protected asset enforcement.

## Phase 7 — Lane G: other matching-tool harvests

Separate PRs:
- End Screen/Packaging reference image + 16:9 + layout/palette controls;
- Hook polish modes + timing simulator;
- Video Manager tag/playlist UX if missing;
- Analytics report structured chart suggestions if useful;
- Shorts/keyframe/snapping only if current VT_E1 lacks equivalent.

## Testing and certification

Every lane:
- tests first for behavior changes;
- typecheck;
- focused Vitest;
- full relevant suite;
- build;
- changed-file lint;
- browser verification;
- desktop/mobile portrait/mobile landscape;
- keyboard/touch/accessibility;
- no simulated processor presented as real.

## Definition of done

The donor is fully harvested when every useful behavior has one of:
- implemented in canonical owner;
- explicitly scheduled in gap registry;
- verified already present;
- explicitly rejected with reason.

No valuable donor capability should remain discoverable only inside the donor ZIP.


## Phase 2B — Vault mobile density / information architecture redesign

This phase is a UX architecture reset driven by the 2026-09-25 mobile screenshot audit. It does not remove Vault capabilities; it changes where they live and when they are visible.

### Architecture decisions
- Asset Library becomes the primary surface and should appear immediately after a compact Library toolbar.
- Workspace Controls leaves normal document flow and becomes a Workspace/Layout popover or mobile sheet.
- Navigator stops being a standalone SubToolbox. Search, state, view, filter, and sort move into the Library toolbar; advanced metadata filters move into a sheet/popover.
- Explorer stops being a standalone mobile SubToolbox. Logical browsing becomes a Library drawer/desktop rail containing Projects, Collections, Brand Kit, Unassigned, and saved Smart Collections.
- Asset Operations stops being a persistent full-page module. Selection-dependent actions become a contextual Selection Action Bar.
- External destinations are labeled **Send to ViewTube…** and separated visually from Vault-native actions.
- Import & Tags remains one independent SubToolbox with TAGS / IMPORT modes.
- Text Editor remains its own independent SubToolbox.
- Task Center defaults to a compact status entry unless work is running, failed, or explicitly opened.
- Inspector is contextual: bottom sheet / scroll target on mobile, persistent right rail on wide desktop.

### Asset-card redesign
- replace the fixed preview + always-visible tags/notes split with a media-first card;
- use source aspect ratio and remove unnecessary preview letterboxing;
- default card shows media, title, compact metadata, and a small tag summary;
- notes and deep metadata move to Inspector;
- document cards show text excerpts, audio shows waveform/metadata, video shows extracted still;
- selected cards may expose a small contextual action row, not a second Inspector.

### Responsive targets
- portrait mobile: toolbar + asset browser first, drawers/sheets for secondary controls;
- landscape mobile: asset browser plus optional Inspector/detail rail;
- desktop: compact left Library rail + center Asset Library + right Inspector;
- preserve selection, filters, view mode, scroll position and workspace state across orientation changes.

### Verification targets
- first asset content is visible in the first viewport on a normal return visit;
- pre-library default control chrome is <= 180 CSS px;
- no full-width module-visibility button stack in page flow;
- no clipped segmented controls at 320–430 CSS px;
- no duplicated ownership between Library toolbar, Library drawer, Selection Action Bar and Inspector;
- external ViewTube destinations cannot be mistaken for Vault-native tools;
- empty notes/status areas do not reserve card height;
- asset-card non-media chrome <= 96px in compact mode;
- desktop, portrait and landscape screenshots pass a single bounded UI audit.


---

## Continuation plan — adaptive Vault Workbench (2026-10-13)

**Status:** PROPOSED CONTINUATION PLAN — implementation and runtime status must be reverified before each work slice.  
**Capability:** `CAP-ASSET-LINEAGE`  
**Plan family:** `PLAN-FAMILY-ASSET-VAULT`  
**Canonical capability authority:** `docs/architecture/VIEWTUBE_ASSET_ENGINE_MASTER_RESOURCE.md`  
**Vault workbench authority:** `docs/vault/VAULT_ASSET_WORKBENCH_MASTER.md`  
**Existing work checked:** `tasks/viewtube-vault/plan.md`, `tasks/viewtube-vault/todo.md`, `tasks/viewtube-vault/CAPABILITY-MAP.md`, `tasks/viewtube-vault/SPEC-vault.md`, `docs/handoffs/VIEWTUBE_VAULT_MASTER_HANDOFF_2026-09-26.md`, `docs/recovery/handoffs/VIEWTUBE_VAULT_PROJECTS_CONVERSATION_RECOVERY_2026-10-04.md`, current `src/views/CreatorVaultOS.tsx`, and `src/services/vaultWorkspaceState.ts`.

**Convergence decision: EXTEND.** Continue the existing Vault implementation and its existing plan family. Do not create a second Vault application, parallel asset store, duplicate service, new Workbench mini-app per tool, or a competing task ledger. The current canonical page source found is `src/views/CreatorVaultOS.tsx`; the previously reported `src/features/vault-workbench/*` host/capability files were not found at the expected paths on `main`, so their existence and ownership remain unverified. Reconcile source paths and runtime ownership before porting or recreating any adaptive host code.

### Objective

Deliver a compact, reliable Vault Asset Workbench where creators can find, preview, inspect, organize, safely transform and reuse assets, while preserving canonical asset identity, versions/derivatives, permissions, lineage, and handoffs to Projects/ContentBuild and other ViewTube tools.

The target remains **one adaptive Workbench, many contextual capabilities, a small number of reusable surfaces**: Browse/View, Inspect, Edit, Compare, Process, Organize and Workflow. These are modes inside the existing Vault experience, not separate applications.

### Non-negotiable architecture and UI rules

1. **Preserve one canonical asset identity.** Extend the existing asset adapter/service/schema after inspecting it. Do not create a second Vault store or duplicate project/collection membership model.
2. **Keep ownership boundaries explicit.** Vault owns durable asset access and organization; Asset Engine owns cross-workflow asset relationships/versions/derivatives where its current contract says so; Projects/ContentBuild own project intent and lifecycle; BrainRuntime proposes/suggests rather than becoming an asset database; ActionPacket/Handoff routes work between tools.
3. **Reuse the canonical Toolbox/SubToolbox shells.** For control primitives, use the canonical Studio Controls system: `src/studio-ui/primitives/StudioControls.tsx` and `src/styles/studio-control-system.css`. Do not add new production primitives or copy styles into `src/components/subtoolbox/SubToolboxPrimitives.tsx` / `src/styles/subtoolbox-system.css`. Audit existing usages and migrate confirmed missing primitives/variants through the canonical owner before consuming them in Vault.
4. **Do not claim capabilities from a catalog alone.** Record each as VERIFIED, PARTIAL, MISSING, BLOCKED or UNKNOWN with source, tests, dependencies and runtime evidence.
5. **Safe-by-default operations.** Prefer non-destructive derivatives; protect approved/GOLDEN assets; validate permissions and parameters; show preview/confirmation where consequential; preserve source IDs, operation receipts, history and lineage; make retry/cancel/partial failure explicit.
6. **Keep external destinations as handoffs.** Vault-native actions stay distinct from “Send to ViewTube…” destinations. Reuse existing ActionPacket/handoff contracts.
7. **Do not promote task states or allocate permanent VT IDs from this plan.** Reconcile proposed tasks through Task Authority and the active Task Index writer before canonical task mutation.

### Phase 0 — Canonical-source and baseline reconciliation (blocking)

**Purpose:** Establish exactly what current `main` implements before changing the architecture.

Tasks:
- Inventory the live `/vault` route, `CreatorVaultOS`, Vault adapters/services, asset types/schemas, import/task processing, collections, selection, Inspector, operation handoffs, and related tests.
- Trace the actual asset identity and persistence owner across Vault, Asset Engine, Projects/ContentBuild and ActionPacket. Map each target capability to exact source symbols and tests.
- Reconcile the existing Vault task ledger with current `main`; retain its historical IDs as local aliases, but route new/changed task state through Task Authority.
- Capture the baseline build, focused tests, lint/typecheck results and current browser behavior. Distinguish pre-existing failures from new regressions.
- Locate the current convergence capability home and any active branch/PR/missions before creating or porting implementation work.

**Acceptance / exit gate**
- A source-backed capability matrix marks implemented, partial, missing, blocked and unknown.
- No planned capability is credited as implemented without source and relevant test/runtime evidence.
- The actual route, service/schema owners, primitive APIs and supported media dependencies are identified.
- Baseline failures are recorded so the work introduces no unexplained new failures.

### Phase 1 — Finish the already-planned compact Vault UX (first implementation wave)

Use the existing **Lane UX — compact Vault information architecture redesign** in `tasks/viewtube-vault/todo.md` as the detailed source list; do not create a competing redesign plan.

Priority order:
1. Move Workspace/Layout configuration out of normal page flow.
2. Make the Asset Library the immediate primary surface with a compact toolbar for search, view, sort and core filters.
3. Consolidate browsing into a contextual drawer/desktop rail; remove duplicate Navigator/Explorer/filter/tag ownership.
4. Replace the persistent full-page Asset Operations module with a selection-dependent action bar and contextual actions.
5. Keep Import & Tags together as one independent SubToolbox; keep Text Editor separate and collapsed by default.
6. Make Inspector contextual on mobile and a right rail only at suitable desktop widths; make Task Center compact while idle.
7. Redesign cards as media-first, aspect-ratio-aware previews with only essential metadata visible.
8. Reduce nested border/shadow and secondary-action chrome without inventing page-local primitive geometry.

**Acceptance**
- The first viewport on a normal return visit shows useful Asset Library content rather than configuration modules.
- No duplicate owner for search, filtering, tags, selection actions or Inspector.
- No clipped controls at 320–430 CSS px; desktop, portrait mobile and landscape mobile are reviewed.
- Saved filters, selection, view/density, scroll and workspace preferences survive navigation/orientation changes where currently supported.
- Screenshot capture → critique → correction → recapture is completed; keyboard/touch/focus and empty/loading/error states are exercised.

**Checkpoint A:** targeted tests and production build pass with no new failures; responsive screenshot matrix is reviewed before moving to another feature wave.

### Phase 2 — Complete reliable intake and processing jobs

Continue existing Lane C gaps only after Phase 0 verifies their current status:
- Finish or explicitly block the vision/suggested-tag task unless backed by a real service.
- Finish arbitrary local-file transcript processing only when a real supported speech-to-text backend exists; preserve the already-existing YouTube-linked acquisition path.
- Add proxy derivative generation only with a real processor, resource limits, queued/running/succeeded/failed/cancelled states, retry safety and durable lineage.
- Preserve direct-import vs staged-editable-intake semantics, duplicate preflight, per-item accept/reject, metadata extraction and task-center recovery.
- Do not present placeholder/mock work as a completed scanner or processor.

**Acceptance**
- Valid and invalid files, duplicate files, permission failures, processor failures and retry/cancel behavior are tested.
- Each successful derivative links to its source; partial batch outcomes remain visible; retries do not create duplicate outputs or external side effects.
- Unsupported services are explicitly marked BLOCKED with a clear UI explanation.

### Phase 3 — Harden the shared operation and adaptive capability contract

Do this by extending current services and UI patterns, not by starting a parallel Workbench subsystem:
- Define/verify the shared capability record: stable ID, purpose, supported asset types/cardinality, preconditions, permission, parameters, consequence, operation semantics, output, canonical owner, dependencies, error/retry/cancel behavior, provenance, UI surface and tests.
- Map the seven Workbench modes to the existing page/surface structure and determine which actions should be contextual by selected asset type, selection count, state and permissions.
- Normalize operations around Validate → Preview/Confirm → Execute → Result → Lineage/History → Optional Handoff.
- Reuse the existing operation/action envelope and receipts where available; reconcile ActionPacket, generation, Vault task/history and ContentBuild event identifiers rather than adding competing operation IDs.
- Add capability search/pinning/preferences only after the basic action routing and state preservation are reliable.

**Acceptance**
- One representative read-only action, metadata mutation and derivative operation each pass through the verified shared contract.
- Disabled actions explain missing prerequisites where actionable.
- Creator-approved masters are not silently overwritten; operations preserve source identity and record outputs/provenance.
- No capability gets its own mini-application solely because it has a distinct label.

### Phase 4 — Finish Projects / ContentBuild handoff and project-workflow gaps

Reconcile each existing Lane D/E item with the actual Projects/ContentBuild owner before implementation:
- Complete the selected-assets → new/existing Project or ContentBuild path and linked Vault picker.
- Map the donor's nine-stage creator lanes to the canonical ContentBuild lifecycle; do not create a second project workflow or board.
- Add only schema-supported fields such as priority, due date, core promise/audience/runtime, storyboard shot records, title drafts/primary choice and phased checklists.
- Derive progress from checklist/lifecycle state rather than maintaining duplicate counters.
- Add BrainRuntime project-research handoff through its canonical service, and project/published analytics only where attribution and data contracts exist.
- Verify manifest/package outputs are projections, not rival canonical stores.

**Acceptance**
- Asset IDs and project/content identity survive create → reopen → edit → handoff → return.
- Project/collection relationships are durable and authorization-scoped.
- No duplicated Projects schema/store, ContentBuild lifecycle, package identity or analytics facts are introduced.

### Phase 5 — Safe media transforms and matching-tool integrations

- Audit the canonical editor/media system (VT_E1) before adding crop, trim, color/LUT, batch transform or overwrite controls.
- Prefer “Create Derivative”; require explicit confirmation for overwrite and enforce GOLDEN/protected asset guards at the service boundary.
- Keep media operations in Vault/Asset Engine/Editor according to existing ownership; Vault is not automatically a full nonlinear editor.
- Harvest End Screen/Packaging, Hook, Video Manager and Analytics donor behaviors only in separate bounded PRs after verifying that the behavior is missing and belongs in that tool.
- Route generation through BrainRuntime/Video Director where appropriate; generated results return as canonical versioned assets with provenance.

**Acceptance**
- Every transform produces a real output or is clearly marked unsupported/blocked.
- Permission, resource/time limits, unsafe input, overwrite, cancellation and failure cases are tested.
- Adjacent tools retain one owner for each capability.

### Phase 6 — Capability coverage and release certification

- Maintain evidence-backed coverage for every implemented/actively planned capability using the existing master and Tool Record Contract; do not duplicate the inventory into another master.
- Certify Vault ↔ Asset Engine ↔ Projects/ContentBuild ↔ ActionPacket/Handoff ↔ Publisher where applicable.
- Verify access boundaries, data integrity, lineage, history, responsive UI and accessibility.
- Run focused tests, relevant integration tests, typecheck/lint, production build, browser smoke and exact-commit deployment verification where deployment is available.
- Update the existing canonical Vault and Asset Engine authorities only for durable contract changes; update governed registry metadata in the same PR when an authority is substantively changed. Record actual verification in a receipt/work handoff.

**Final exit gate**
- The compact Library-first UX is visually certified.
- Each claimed capability has source/test/runtime evidence and honest status.
- No new unexplained build/test failures versus baseline.
- No duplicate asset/project/operation stores or parallel primitive systems.
- All consequential actions preserve authorization, source identity, history and lineage.
- The exact merged commit is rechecked after merge; a branch-only success is not production verification.

### Existing-work / convergence findings

- Existing plan family: `PLAN-FAMILY-ASSET-VAULT`; survivor authority: `docs/architecture/VIEWTUBE_ASSET_ENGINE_MASTER_RESOURCE.md`.
- Existing Vault work plan and task list already contain Lane A–G and UX requirements. This section extends their sequencing; it does not replace their unique donor findings.
- Current source inspection confirms `src/views/CreatorVaultOS.tsx` and `src/services/vaultWorkspaceState.ts` exist on `main`. The previously reported `src/features/vault-workbench/*` paths were not found at those exact paths, so the adaptive-host implementation must be located or rebuilt by extending the actual canonical owner only after Phase 0.
- No runtime implementation was performed by this planning update. All phase completion states remain unverified until the work is executed and evidenced.


---

## Phase 2C — Vault SubToolbox component layout and vertical-density audit

**Status:** PLAN ONLY. Source-level audit performed against the current canonical branch. The earlier screenshot-backed mobile audit dated 2026-09-25 is retained as historical evidence; a fresh live screenshot pass across desktop, portrait and landscape is still a required acceptance gate.

### Objective

Audit every currently rendered Vault SubToolbox and the shared primitives/layout recipes it uses. Re-compose controls into compact, task-coherent rows; use shorter component variants where appropriate; reduce repeated padding, labels, nested frames and unnecessary vertical stacks while preserving behavior, legibility, touch access, the ViewTube visual identity and the existing canonical component owners.

### Source evidence and verified findings

Reviewed current canonical source:
- `src/views/CreatorVaultOS.tsx` — Vault page and rendered SubToolbox composition.
- `src/views/vault/VaultImageWorkbench.tsx` and `src/views/vault/VaultVideoWorkbench.tsx` — image/video operation forms.
- `src/components/Toolbox.tsx` — Toolbox/SubToolbox shell.
- `src/components/subtoolbox/SubToolboxPrimitives.tsx` — shared controls.
- `src/components/subtoolbox/SubToolboxLayouts.tsx` — reusable stack/grid/actions/section composition.
- `src/components/subtoolbox/tokens.ts` and `src/styles/subtoolbox-system.css` — structural levels, spacing, control sizing and responsive rules.
- Existing `tasks/viewtube-vault/UI-DENSITY-AUDIT-2026-09-25.md` and the current Lane UX task ledger.

Confirmed source findings:
1. The Vault page currently renders first-class SubToolboxes for Asset Library, Image Workbench, Video Workbench, Compare & Versions, Import & Tags, Text Editor, Workspace Notes, Task Center, Asset Health, Relationships & Duplicates, and Inspector. Legacy module IDs/labels also remain in workspace state for migration compatibility and should not be confused with visible panels.
2. `CreatorVaultOS.tsx` contains high call-site counts for `SubToolboxInnerActionButton` (90), `SubToolboxSelect` (17), `SubToolboxInput` (11), `SubToolboxTextArea` (6), `SubToolboxDataTable` (4), and `SubToolboxSegmentedToggle` (5). These counts are audit signals, not a claim that every instance is oversized.
3. The canonical layout API already provides `SubToolboxGrid`, `SubToolboxActions`, `SubToolboxStack`, and `SubToolboxSection`; current Vault composition leans heavily on local utility-class stacks/wrapping rather than consistently expressing control groups through those named recipes. Audit which existing patterns can be replaced by shared recipes before inventing any new layout primitive.
4. Canonical spacing tokens include 4/8/12/16/24px tiers. The SubToolbox CSS defaults to 12px gaps and 16px section gaps; those defaults are too generous for repeated low-priority rows when each row also contains full-size controls.
5. Canonical structural controls include L0 56px, L1 48px, and L2 32px. Primitive family variants include micro/compact/standard sizes. Compactness should be chosen by task and viewport, not by globally shrinking every control.
6. The Image and Video Workbench sections use their own bordered, padded inner `section` surfaces inside a SubToolbox. Their operation forms should be audited for redundant frame/padding, stacked labels, and controls that can share a row.
7. The current CSS allows compact 32px controls and 26px micro controls, while mobile editable text has a separate 16px minimum guidance in the toolbox-builder contract. Do not make touch targets smaller than 44×44px merely to achieve visual density: use a compact visual variant inside an accessible hit area or reserve the compact variant for non-touch/secondary controls.
8. Text areas are intentional multiline surfaces and must preserve enough height for long text. They are not candidates for a blanket one-line compact conversion.

### Audit scope — every visible module

| Module | Layout audit focus | Proposed density direction |
|---|---|---|
| Asset Library | Search, state/view/sort/filter controls, kind filters, active filter chips, selection actions, list/grid controls | One compact toolbar row where width permits; on narrow portrait use two deliberate rows (primary search + state/actions, then horizontally scrollable filters), not several wrapping full-width rows. Keep active chips only when applied. |
| Image Workbench | Transform parameters, crop/rotation/flip, resize dimensions, format/quality, focal point, palette, preview/result/save actions | Group related numeric/select controls into responsive 2-column rows; put paired dimensions together; keep one primary Apply/Generate row and a compact result-action row. Crop-only controls appear only when crop is enabled. Keep preview/result visible when present. |
| Video Workbench | Operation, quality, trim start/end, frame timestamp, duration, output/result actions | Put operation + quality on one row; pair trim start/end or timestamp/duration in one row according to selected operation; show only fields relevant to the chosen operation; keep processing status and errors compact but readable. |
| Compare & Versions | Pair selection, before/after, version list, lineage/usage actions | Pair eligible selectors/actions into rows; do not reserve space for unavailable comparison actions; use compact metadata rows and a single responsive media comparison region. |
| Import & Tags | TAGS/IMPORT mode, tag selection/editor, file intake, pending items, duplicate review, accept/reject | Keep mode toggle in the header/first row; arrange small tag controls in compact wrapping rows; pending item controls in one row per item where possible; retain clear per-item accept/reject hit targets and error details. |
| Text Editor | Document identity, title/format, multiline content, save/download/create | Pair title with format and adjacent short actions; preserve tall multiline editor; keep Save/Download/Create actions together. Do not shrink textarea typography/height in ways that impair long-text editing. |
| Workspace Notes | Scratchpad/checklist mode, note editor, checklist actions | Default collapsed as already specified in Lane UX; in active state pair title/save and checklist controls, with notes as the intentional tall surface. |
| Task Center | Summary/status, filters, retry/clear actions, task rows | Idle state becomes one compact status entry; active/failed state uses compact rows with status + task label + contextual retry/cancel/clear, avoiding one full-width action per task. |
| Asset Health | Counts/readiness, issue groups, affected assets, project readiness | Use compact status badges/metric rows; put issue filters and project status selectors on shared rows; expand detailed asset lists only for selected issue groups. |
| Relationships & Duplicates | Similarity/duplicate actions, relationship groups, asset lists, readiness summaries | Use compact group headers and count badges; keep asset identity and action together in selectable rows; details expand on demand rather than stacking every issue's full detail. |
| Inspector | Asset title/identity, metadata, tags, lifecycle/protection, versions, rights, captions/transcript, custom fields, usage/lineage, export/handoff | Group short metadata fields into responsive two-column rows; use full width only for multiline/editable long content, tables, media, and high-consequence actions. Group actions by task and hide ineligible/empty sections. On mobile, retain contextual sheet/scroll target behavior. |

### Shared component and primitive rules

- **No new duplicate primitive system.** Use the canonical SubToolbox composition APIs for shell/layout and the canonical Studio Controls owner for text-input geometry/typography. Feature components should choose primitives and recipes, not restyle or clone them.
- Prefer `SubToolboxActions` for related action rows, `SubToolboxGrid minItemWidth="compact"` for short fields, `SubToolboxStack density="dense"` for tight groups, and `SubToolboxSection` only where a visible section label materially helps scanning. Do not wrap every single control in another card/section.
- Use L2/compact/micro variants for short selectors, filter chips, small secondary actions and metadata controls when legible; preserve standard/large variants for primary commits, prominent states and controls requiring larger touch affordances.
- Put related fields on the same row: width/height, start/end time, format/quality, title/format, search/state, status/count/action, label/value, and retry/clear actions. Use responsive grid breakpoints rather than hard-coded fixed widths.
- Replace stacked labels plus full-width control pairs with compact field groups only when labels remain programmatically associated and visible/accessible. Do not rely on placeholder-only labels.
- Use icon-only controls only when the action is unambiguous, has an accessible name, has a visible tooltip/help path, and remains easy to tap. Prefer short text labels for ambiguous operations.
- Avoid wrapping a single action to its own row when two or more independent actions can safely share one row. Do not place destructive actions adjacent to primary actions without clear separation/confirmation.
- Reduce nested borders and repeated padding; keep one strong SubToolbox shell and use interior surfaces only to distinguish genuinely different tasks or results.
- Hide empty sections and ineligible actions instead of reserving blank regions. Preserve loading, error, success, permission, and no-compatible-asset states.
- Preserve existing business behavior, asset identity, operation parameters, source/derivative lineage, selection, and saved workspace state.

### Responsive layout contract

- **Mobile portrait (320–430 CSS px):** use the smallest reasonable number of rows; toolbar controls may occupy two planned rows but must not wrap unpredictably. No horizontal page overflow, clipped labels, or offscreen action controls. Text entry remains usable with a 16px minimum effective font size on mobile WebKit; touch targets remain at least 44×44px.
- **Mobile landscape (roughly 667–900 CSS px wide and short height):** reclaim horizontal space with 2–4-column compact field/action groups; prioritize the working canvas and selected asset preview; avoid tall stacked parameter panels. Respect the virtual keyboard and preserve scroll/selection across orientation changes.
- **Tablet / narrow desktop:** use responsive compact grids with a readable minimum field width; avoid a single control spanning the full row when several short controls fit.
- **Wide desktop:** use denser multi-column layouts for short controls, but keep long text, media previews, tables and complex comparisons at useful width.
- **All breakpoints:** do not shrink multiline textareas indiscriminately; do not introduce horizontal scrolling for the entire page; horizontal scrolling is acceptable only for clearly bounded chips/tabs/toolbars when discoverable and keyboard/touch accessible.

### Implementation sequence and checkpoints

1. **Baseline and inventory:** record current branch/commit, enumerate all visible SubToolboxes and primitive call sites, run current typecheck/focused tests/build, capture desktop + mobile portrait + mobile landscape screenshots, and note pre-existing failures.
2. **Shared recipe proof:** identify the highest-reuse row/grid patterns; map existing local flex/grid markup to canonical `SubToolboxActions/Grid/Stack/Section` and canonical Studio input variants. Add/extend shared recipe support only if the current API cannot express a verified repeated need.
3. **Library + selection controls:** compact the toolbar and filter/action rows first because they dominate first-viewport height; preserve search/filter/sort/state/view behavior and saved values.
4. **Image + Video Workbench:** group short operation fields and actions into responsive rows; conditionally reveal operation-specific controls; preserve output preview, progress, errors, save/download, and derivative metadata.
5. **Import & Tags + Text Editor + Workspace Notes:** compact mode/action rows; keep multiline content intentionally tall; avoid duplicate tags/filter controls.
6. **Compare & Versions + Inspector:** pack short metadata and contextual actions into rows; keep media comparison, long descriptions, tables and advanced metadata readable.
7. **Task Center + Asset Health + Relationships:** compact idle/status/summary states; show details on demand and retain recovery actions for active/failed tasks.
8. **Regression and final audit:** run tests/typecheck/lint/build; verify all controls and keyboard/touch access; capture a single batched screenshot matrix at desktop, mobile portrait and mobile landscape; fix the full set of verified issues in one bounded pass and allow at most one confirmation capture.

### Definition of done

- Every visible Vault SubToolbox is inventoried and has a documented row/grouping plan.
- Every primitive use is classified as standard, compact/L2, micro, full-width, or multiline exception, with a reason.
- Related short controls share rows at supported widths; no full-width secondary control is left alone without a usability reason.
- The first useful Asset Library content is not pushed below the fold by configuration or redundant control chrome.
- Portrait and landscape layouts show no clipped controls or page-level horizontal overflow.
- Touch targets, labels, focus indicators, keyboard access and text-entry usability remain accessible.
- Multiline text areas remain tall enough for real editing; mobile input font-size contract is preserved.
- No behavior, metadata, derivative lineage, import review, or handoff semantics regress.
- Exact commit has a successful build and the desktop/portrait/landscape screenshot review is recorded.
