# YouTube Studio Publisher — Interface and API Specification

**Status:** Design specification, draft v0.1  
**Date:** 2026-12-23  
**Repository:** `ViewtubeConor/Viewtube`  
**Branch:** `feature/youtube-studio-publisher-spec-2026-12-23`  
**Scope:** Reproduce the YouTube Studio video-publishing interface and its settings before implementing live publishing.

---

## 1. Product objective

Build a faithful, interactive reproduction of the YouTube Studio video upload and publishing workflow. The first deliverable is a design prototype, not a working publisher.

The interface must inventory and represent the settings, choices, conditional fields, section order, validation, and states exposed by YouTube Studio. Every setting must also be classified by whether it is writable through the public YouTube Data API, handled by a separate API workflow, managed only by YouTube Studio, or not yet verified.

The design must not imply that a setting can be synchronized when the public API does not expose a supported write operation.

### Explicit non-goals for this phase

- No live video upload.
- No OAuth or channel connection.
- No calls to YouTube APIs.
- No metadata mutation.
- No CPL integration.
- No production publisher implementation.

These are later phases, gated on review of the standalone prototype.

## 2. Visual design contract — Studio Controls

The publisher must use the ViewTube Studio Controls visual language and primitive geometry. YouTube Studio is the source of workflow and field requirements only; its dark theme, typography, rounded controls, spacing, and component styling are not design references for this application.

The standalone prototype must translate the canonical Studio Controls contract into HTML/CSS until it is integrated with the real React primitives:

- Five global size tiers: Supreme 60px, Standard 44px, Compact 28px, Mini 20px, Micro 12px. Use Standard 44px for primary form controls unless a denser secondary action is explicitly appropriate.
- Standard geometry: 3px black perimeter, 6px radius, flat surfaces, Inter/system sans, weight 1000, uppercase labels and control text.
- Active Toolbox color-pair roles: `--pair-a` primary and `--pair-b` secondary. Do not introduce YouTube blue/grey styling or generic dark-theme panels.
- Full-row width by default. Avoid a narrow content column beside a persistent sidebar; preview and upload information should use full-width responsive modules.
- Split controls must follow the shared Studio split geometry: secondary-pair square rails, 1:1 icon cells, canonical icon sizing for the active size tier, and black dividers.
- Choices, switches, tags, dropdowns, text fields, counters, sliders, and buttons must visually map to their matching Studio primitive families rather than browser-default controls.
- Main workflow sections use Supreme-level intermodule hierarchy; their subgroups use Standard collapsible inner sections. Keep the publishing step navigation as workflow navigation, not as a replacement for the component hierarchy.
- Flat interaction defaults: no lift, no gummy scaling, no unsolicited shadows, and no geometry shifts. Focus treatment uses the secondary pair according to the shared focus contract.
- Accessibility semantics, keyboard operation, reduced-motion behavior, and responsive full-width layout remain required.

The standalone HTML is a visual translation for review, not permission to create duplicate production primitives. Once approved, the React publisher should import the canonical exports from `src/studio-ui` and use the actual primitives.

## 3. User workflow and page architecture

Mirror the Studio upload sequence:

1. **Select video** — choose one or more local video files; Studio documents up to 15 files per upload session, with each video edited individually.
2. **Details** — title, description, thumbnail, playlist, audience, age restriction, related video, and advanced settings.
3. **Video elements** — subtitles/captions, end screen, cards.
4. **Checks** — copyright check and likeness detection status.
5. **Visibility** — privacy, scheduling, Premiere where eligible, and subscriber notification.
6. **Finish** — final state and upload/processing summary.

Advanced settings are expanded from Details rather than presented as a separate top-level publishing destination. The prototype should support both collapsed and expanded states.

## 4. Field inventory

The inventory below is the minimum required coverage. Labels and availability should be checked against current Studio screenshots before visual sign-off; YouTube may vary the interface by account eligibility, video type, channel status, and feature access.

### 3.1 Select video

| Field / control | Type | Behavior and states |
|---|---|---|
| Video file | Upload frame | Empty, selected, validating, uploading, upload failed, retry |
| Multiple files | Multi-file selection | Support a queue and per-video editing; Studio documents up to 15 files per session |
| Upload progress | Progress indicator | Per-file progress and overall queue progress |
| File summary | Read-only metadata | File name, size, and where available duration/resolution |
| Remove / replace | Action | Remove a queued file or select a replacement before upload |

### 3.2 Details

| Field | Control | Required behavior |
|---|---|---|
| Title | Floating-label text input | 100-character maximum; live count; empty and validation states |
| Description | Floating-label text area | 5,000-character maximum; live count; multiline; preserve URLs and timestamp text; formatting affordance in prototype |
| Thumbnail | Upload frame | Upload/select, preview, replace, remove, upload state; show eligibility and processing notes |
| Playlist | Searchable multi-select | Search channel playlists, select multiple, create playlist flow, selected chips, empty state |
| Audience | Required choice group | “Yes, it’s made for kids” / “No, it’s not made for kids”; explanatory policy copy |
| Age restriction | Choice group | Reproduce Studio's “restrict to viewers over 18” decision and help text; API mapping remains unverified |
| Related video | Searchable video selector | Include for eligible Shorts workflow; show eligibility/feature-access note and public/unlisted restriction |

### 3.3 Advanced details

| Field | Control | Required behavior |
|---|---|---|
| Branded content / paid promotion | Side-word toggle / disclosure group | Toggle and disclosure details; distinguish Studio's viewer disclosure from API brand-partner access |
| Altered or synthetic content | Choice group | Required disclosure choices and contextual policy explanation |
| Automatic chapters | Toggle | On/off; explain manual chapters override automatic chapters |
| Featured places | Toggle / expandable group | Show availability note and opt-out behavior |
| Tags | Tokenized text input | Add/remove tokens, duplicate handling, total character counter |
| Video language | Fixed-label dropdown | Searchable language list |
| Title and description language | Fixed-label dropdown where shown | Searchable language list |
| Caption certification | Fixed-label dropdown | Reproduce available certification choices |
| Recording date | Date picker | Optional date; clearable |
| Recording location | Location controls | Reproduce Studio UI; mark Data API write support as unavailable because legacy location fields are deprecated and cleared on insert/update |
| License | Fixed-label dropdown | Standard YouTube License / Creative Commons where eligible |
| Embedding | Binary control | Allow embedding choice |
| Subscriber notifications | Binary control | Notify subscribers choice; distinguish upload-time API parameter from later metadata updates |
| Shorts remixing | Choice group | Reproduce current Studio choices and availability notes; API write mapping unverified |
| Category | Fixed-label dropdown | Search/select YouTube category |
| Education category details | Conditional group | When Education selected, show education type; problem timestamps/questions for problem walkthrough; academic system/country; level; exam/course/standard |
| Comments | Nested settings | Reproduce current Studio comment controls and moderation choices; public Data API write mapping unverified |
| Show like count | Binary control | Reproduce current Studio choice; public Data API write mapping unverified |

### 3.4 Video elements

| Feature | Control | Required behavior |
|---|---|---|
| Subtitles and captions | Track manager | Add/upload track, choose language, track name, show status |
| End screen | Timeline/configuration workspace | Add, position, and configure elements; explain Studio minimum video duration of 25 seconds |
| Cards | Timeline/configuration workspace | Add and configure card type, target, and timing |
| Eligibility | Inline notices | Explain disabled/ineligible states rather than silently hiding features |

### 3.5 Checks

| Check | Display | Required behavior |
|---|---|---|
| Copyright | Status row / detail panel | Not started, checking, complete, issue found, unavailable |
| Likeness detection | Status row / detail panel | Pending, checking, complete, unavailable |
| Background processing | Persistent status | Explain checks can continue while the user leaves the workflow |
| Results caveat | Notice | Explain that copyright results are not necessarily final |

The prototype must not create a fake action that claims to run YouTube checks. It represents statuses and explanatory UI only.

### 3.6 Visibility

| Field | Control | Required behavior |
|---|---|---|
| Privacy | Choice group | Private, Unlisted, Public |
| Schedule | Date/time picker | Only reveal when schedule is selected; validate future time and timezone |
| Premiere | Conditional choice | Show only when eligible; distinguish Premiere from ordinary scheduled publishing |
| Subscriber notification | Summary / choice | Show selected notification behavior |
| Final visibility summary | Review panel | Summarize privacy, scheduled date/time, and Premiere state |
| Finish action | Primary action | Prototype-only; no live publish request in this phase |

## 5. API capability register

Capability labels:

- **Direct** — field is writable through a documented YouTube Data API v3 resource/method.
- **Separate workflow** — supported through another endpoint or a follow-up operation.
- **Studio-managed / not exposed** — no public Data API write mapping is established for this control.
- **Unverified** — do not implement until the exact supported endpoint, field, and eligibility rules are confirmed.

| Studio setting | API mapping / workflow | Capability |
|---|---|---|
| Title | `videos.insert` / `videos.update`: `snippet.title` | Direct |
| Description | `snippet.description` | Direct |
| Tags | `snippet.tags` | Direct |
| Category | `snippet.categoryId` | Direct |
| Video language | `snippet.defaultLanguage` | Direct |
| Default audio language | `snippet.defaultAudioLanguage` | Direct |
| Made for kids declaration | `status.selfDeclaredMadeForKids` | Direct |
| Altered/synthetic media | `status.containsSyntheticMedia` | Direct |
| Paid product placement declaration | `paidProductPlacementDetails.hasPaidProductPlacement` | Direct |
| Brand partner access | `brandPartner` | Direct, separate concept from paid-promotion disclosure |
| Privacy | `status.privacyStatus` | Direct |
| Schedule | `status.publishAt` with privacy set to private | Direct, subject to API constraints |
| License | `status.license` | Direct |
| Embedding | `status.embeddable` | Direct |
| Subscriber notification | `notifySubscribers` query parameter on `videos.insert` | Direct at upload time; not a general later-update field |
| Recording date | `recordingDetails.recordingDate` | Direct |
| Thumbnail | `thumbnails.set` after video ID exists | Separate workflow |
| Add video to playlist | `playlistItems.insert` after video ID exists | Separate workflow |
| Create playlist | `playlists.insert` | Separate workflow |
| Captions | `captions.insert` / caption track workflow | Separate workflow |
| Video upload | Resumable media upload through `videos.insert` | Separate workflow |
| Processing status | `videos.list` with `processingDetails` | Read/status workflow |
| Age restriction | No writable mapping confirmed for this Studio control | Unverified |
| Automatic chapters preference | No writable mapping confirmed | Studio-managed / not exposed |
| Featured places preference | No writable mapping confirmed | Studio-managed / not exposed |
| End screens | No public Data API write workflow confirmed | Studio-managed / not exposed |
| Cards | No public Data API write workflow confirmed | Studio-managed / not exposed |
| Copyright checks | Studio checks workflow; no equivalent public write operation confirmed | Studio-managed |
| Likeness detection | Studio checks workflow; no equivalent public write operation confirmed | Studio-managed |
| Ad suitability / self-certification | No public Data API write mapping confirmed | Unverified |
| Mid-roll placement | No public Data API write mapping confirmed | Unverified |
| Comment moderation settings | No public Data API write mapping confirmed | Unverified |
| Show like count | No public Data API write mapping confirmed | Unverified |
| Shorts remixing | No public Data API write mapping confirmed | Unverified |
| Recording location | Legacy `recordingDetails.location` and `locationDescription` are deprecated and cleared on insert/update | Not writable through these legacy fields |
| Education-specific metadata | No complete writable mapping established in this specification | Unverified |

### API implementation constraints

1. `videos.insert` requires a media upload; metadata-only requests fail.
2. The documented maximum upload size is 256 GiB; accepted media types include `video/*` and `application/octet-stream`.
3. Every resource part in the request body must also be listed in the `part` query parameter.
4. If `status.privacyStatus` is omitted on insert, the API defaults to public. A future publisher must explicitly send the selected privacy state and default its own UI to Private.
5. Updating `snippet` requires both `snippet.title` and `snippet.categoryId`.
6. Updating a part can clear or reset omitted fields. In particular, omitted `snippet.description` and `snippet.tags` are cleared; `snippet.defaultAudioLanguage` resets to `en-US`; `status.embeddable` and `status.publicStatsViewable` reset to false; and `status.license` resets to YouTube.
7. A safe update must first read existing metadata, merge only intended changes into a complete payload for the part being updated, and preserve all other values.
8. Scheduling uses `status.publishAt` while the video is private and has never been published. Scheduling must be validated against the API's current constraints.
9. A successful upload does not mean the video is already processed. Poll processing status and represent processing as a separate state.
10. Playlist insertion, thumbnail setting, and caption upload require the video ID and therefore occur after video insertion.

## 6. Studio Controls design contract

Use the existing Studio Controls system rather than inventing one-off publisher controls.

| Publisher need | Canonical primitive / pattern |
|---|---|
| Title | Floating-label `StudioTextInput` |
| Description | Floating-label `StudioTextArea` |
| Video and thumbnail selection | Upload frame |
| Category, language, license | Fixed-label dropdown |
| Playlists | Searchable multi-dropdown |
| Audience and disclosure decisions | Binary / choice controls |
| Visibility | Choice group with conditional schedule controls |
| Tags | Tokenized input |
| Date and schedule | Date/time controls |
| Advanced settings | Collapsible sections |
| Main workflow groups | Full-width collapsible Supreme intermodules |
| Nested settings | Interior Standard collapsible modules |
| Checks | Status rows and explanatory notices |
| Video elements | Expandable timeline/configuration modules |

Design principles:

- Full-width workspace; avoid narrow multi-column layouts that waste viewport width.
- Clear hierarchy: major workflow group → subgroup → individual setting.
- Reuse canonical input, dropdown, split-rail, toggle, and section geometry.
- No decorative emoji icons.
- Preserve readable mobile behavior and usable touch targets.
- Use actual Studio-like labels and explanatory copy, not generic placeholder text.
- Every control must show default, hover/focus, selected, disabled, invalid, and expanded states as applicable.

## 7. Prototype interaction requirements

The standalone HTML prototype must be interactive without connecting to YouTube.

Required interactions:

- Expand/collapse every major and nested section.
- Upload-frame selection using local sample files, with local preview only.
- Title and description character counts and validation.
- Add/remove tags.
- Search and select playlists, categories, languages, and related videos using representative sample data.
- Conditional Education settings when the Education category is selected.
- Conditional paid-promotion disclosure details.
- Conditional scheduling fields when Schedule is selected.
- Visibility summary updates immediately as choices change.
- Video element configuration panels open and close.
- Checks show realistic static/in-progress/completed/issue states, explicitly marked as demonstration data.
- Reset sample form to defaults.
- Responsive desktop and mobile layouts.

Do not use simulated interactions that suggest an actual upload, API update, YouTube check, or publish operation succeeded.

## 8. Acceptance criteria for design review

The prototype is ready for review when:

- Every field in Section 3 is represented or explicitly marked unavailable/conditional.
- Each conditional field has a demonstrated trigger and a demonstrated hidden state.
- All choice controls expose the complete known Studio choice set.
- Character limits and tag constraints are represented.
- The upload, details, video elements, checks, and visibility sequence is navigable.
- The full page is usable at desktop and narrow mobile widths.
- The design uses canonical Studio Controls patterns.
- Unsupported API capabilities are visibly distinguished from API-backed settings in the design/specification.
- No action falsely claims to have changed a YouTube video.
- The API capability register has a source URL for every direct mapping.

## 9. Delivery sequence and gates

| Phase | Deliverable | Gate |
|---|---|---|
| 1 | This specification and field inventory | Review scope and omissions |
| 2 | Standalone HTML reproduction | Visual and interaction review against Studio screenshots |
| 3 | CPL component mapping | Approve canonical primitives and section structure |
| 4 | API implementation plan | Verify every endpoint, permission, quota, and limitation |
| 5 | Publisher implementation | Build independently testable upload and metadata capabilities |
| 6 | Integration and verification | Test safe updates, upload recovery, processing, and publish state |

No production publisher code or CPL integration is authorized by this specification alone.

## 10. Visual reference requirements

Official documentation defines many controls and rules but does not provide a complete pixel-level specification of the signed-in Studio interface. Before visual sign-off, collect screenshots of:

1. Details page, top portion.
2. Details page, lower portion and Show More expanded.
3. Video elements.
4. Checks.
5. Visibility, including schedule and Premiere states.
6. Any account-specific or video-type-specific settings that appear in the user's Studio.

Screenshots should exclude private channel information, account identifiers, and unrelated personal data where possible.

## 11. Official references

### YouTube Studio

- [Upload YouTube videos](https://support.google.com/youtube/answer/57407)
- [YouTube Help: upload workflow and Checks / Visibility](https://support.google.com/youtube/answer/57407?co=GENIE.Platform%3DDesktop)

### YouTube Data API v3

- [Video resource](https://developers.google.com/youtube/v3/docs/videos)
- [videos.insert](https://developers.google.com/youtube/v3/docs/videos/insert)
- [videos.update](https://developers.google.com/youtube/v3/docs/videos/update)
- [videos.list](https://developers.google.com/youtube/v3/docs/videos/list)
- [thumbnails.set](https://developers.google.com/youtube/v3/docs/thumbnails/set)
- [playlistItems.insert](https://developers.google.com/youtube/v3/docs/playlistItems/insert)
- [playlists.insert](https://developers.google.com/youtube/v3/docs/playlists/insert)
- [captions.insert](https://developers.google.com/youtube/v3/docs/captions/insert)
- [YouTube Data API revision history](https://developers.google.com/youtube/v3/revision_history)

---

## 12. Prototype deliverable

The first standalone reproduction is now available at [docs/prototypes/youtube-studio-publisher.html](../prototypes/youtube-studio-publisher.html).

It includes the four-step upload flow, metadata and advanced settings, conditional Education and paid-promotion sections, searchable playlist selection, local-only video and thumbnail previews, video elements, demonstration check states, and private/unlisted/public/scheduled visibility choices. It is responsive and has keyboard focus styling and reduced-motion handling.

The prototype is intentionally disconnected from YouTube. Its upload, checks, save, and finish states are demonstrations only. It does not connect an account, call an API, upload media, or persist metadata.

Run its static contract tests with:

```sh
node --test scripts/audit/youtube-studio-publisher-prototype.test.mjs
```

The HTML contract checks and inline JavaScript syntax compilation passed when the committed file was retrieved from GitHub. A real-browser visual and interaction review remains outstanding.

**Current phase outcome:** Specification and first standalone HTML prototype created. No live publisher, API integration, or CPL component changes have been made. Next gate is visual review against current YouTube Studio screenshots before CPL mapping.
