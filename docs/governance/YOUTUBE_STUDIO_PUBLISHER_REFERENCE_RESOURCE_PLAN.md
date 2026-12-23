# YouTube Studio Publisher — Reference & Resource Plan

**Status:** ACTIVE WORKING PLAN / NOT IMPLEMENTATION APPROVAL  
**Version:** 1.0  
**Prepared:** 2026-12-23  
**Repository:** `ViewtubeConor/Viewtube`  
**Working branch:** `feature/youtube-studio-publisher-spec-2026-12-23`  
**Companion specification:** `docs/governance/YOUTUBE_STUDIO_PUBLISHER_SPEC.md`  
**Prototype:** `docs/prototypes/youtube-studio-publisher.html`  
**Prototype checks:** `scripts/audit/youtube-studio-publisher-prototype.test.mjs`

---

## 1. Purpose

This document is the research, reference, and resource plan for reproducing the complete YouTube Studio video-publishing workflow in ViewTube Studio Controls, then deciding which capabilities can safely become a real publisher.

It establishes:

1. An authoritative source hierarchy for interface behavior, API behavior, policy, and design.
2. A field-by-field evidence and API mapping process.
3. A resource catalogue for product research, API implementation, security, testing, and design.
4. A staged delivery plan with explicit review gates.
5. A durable evidence record so future contributors can distinguish verified facts from assumptions.

The goal is not to imitate YouTube's visual design. YouTube Studio is the functional reference. **ViewTube Studio Controls is the visual and component authority.**

## 2. Non-negotiable project boundaries

### Current phase: research and design validation

- The standalone HTML is a disconnected design prototype.
- No YouTube OAuth, account connection, upload, metadata mutation, or publish action is permitted in this phase.
- Do not imply that a visible control is API-supported until its write behavior has been verified against current official API documentation and, later, a controlled test.
- Do not integrate the prototype into the Confirmed Primitive Library (CPL) before the complete workflow and Studio Controls visual review are approved.
- Do not merge this work merely because the research document or prototype is complete.

### Later phase: implementation

A real publisher requires a separately approved architecture, OAuth/security review, API capability matrix, test channel, upload recovery design, and explicit user confirmation before any public or scheduled publication. It must never silently publish.

## 3. Authority hierarchy and source rules

Use sources in this order. A lower-ranked source cannot overrule a higher-ranked one on the subject it governs.

| Priority | Source class | Governs | Required treatment |
|---|---|---|---|
| 1 | Current YouTube Studio screens from the user's channel | Actual visible workflow, field order, conditional UI, labels, available choices, account eligibility | Capture dated screenshots or screen recordings. Record account/channel feature differences. |
| 2 | Official YouTube Help Center | Creator-facing workflow, policy explanations, feature eligibility, Studio behavior | Cite the exact help article and access date. |
| 3 | Official YouTube Data API reference | Request/response schema, writable fields, method behavior, errors, OAuth scopes | Verify each field against the current resource and method docs. |
| 4 | Official Google Identity / OAuth documentation | Authorization flow, consent, token handling, app verification | Use the least-privilege flow that supports the approved features. |
| 5 | Official Google API quota and upload guides | Upload protocol, retry behavior, quota, limits | Design around current documented values; re-check before release. |
| 6 | ViewTube repository authorities | Existing app architecture, canonical Studio Controls primitives, governance and tests | Reuse canonical patterns; don't create parallel systems. |
| 7 | Reputable secondary material | Context or discovery only | Never use as sole evidence for an API capability or policy requirement. |
| 8 | Community posts, forum reports, videos | Edge-case discovery and usability observations | Treat as leads; corroborate with official sources or observed Studio UI. |

### Evidence labels

Every field in the master inventory must carry one of these labels:

- **Observed** — captured in the current Studio UI, with date and account context.
- **Officially documented** — described in a current official YouTube/Google source.
- **API writable** — exact write field and method confirmed in current API docs.
- **API readable** — API returns it, but no supported write operation is confirmed.
- **Studio-only / manual** — current Studio workflow exists, but no public supported API operation is identified.
- **Conditional** — depends on channel eligibility, video format, region, account state, or feature rollout.
- **Unverified** — research is incomplete; do not implement as a working capability.
- **Deprecated / unavailable** — official docs identify the field or behavior as deprecated, removed, or unsupported.

Do not convert a UI observation into an API capability. Do not convert a returned API property into a writable property.

## 4. Research workstreams

### A. Studio interface evidence

Capture the entire upload workflow, including states and not just the default form.

Required capture set:

1. Upload entry and file selection.
2. Details page, top-to-bottom.
3. Thumbnail selection/upload states.
4. Playlist selection, creation, and multi-select states.
5. Audience and age restriction choices.
6. All expanded advanced details.
7. Paid promotion / brand disclosure states.
8. Altered or synthetic content choices and conditional copy.
9. Tags, language, caption certification, recording date/location.
10. License, embedding, subscriber notifications, Shorts remixing.
11. Category and Education-specific conditional fields.
12. Comments, ratings, monetization, ad suitability, where available.
13. Video elements: subtitles, end screens, cards.
14. Checks: copyright and likeness states, including pending and completed.
15. Visibility: private, unlisted, public, schedule, Premiere, and notification states.
16. Uploading, processing, failed, retry, and completed states.
17. Responsive/mobile presentation where the workflow is supported.

For each capture record: date/time, device/browser, viewport, channel feature access, video format (Short/long-form/live where relevant), selected choices, and any visible eligibility notice. Redact personal/channel-sensitive details before committing screenshots.

**Deliverable:** `docs/research/youtube-studio-publisher/studio-screen-inventory.md` plus approved redacted screenshots in a dedicated reference folder. Do not invent these files or mark this workstream complete until the captures exist.

### B. API capability research

For every field, identify:

- Studio label and user intent.
- UI control and available values.
- API resource and exact JSON path, if any.
- Read method and write method.
- Required `part` parameter(s).
- Required OAuth scope(s).
- Whether the field is writable on insert, update, or both.
- Whether omission preserves, clears, or resets the value.
- Eligibility or account restrictions.
- Quota cost and media-upload requirement.
- Error cases and recovery behavior.
- Evidence URL, checked date, and confidence.

**Deliverable:** a versioned field/API matrix. The matrix is the implementation contract; prose summaries are not a substitute.

### C. Policy and eligibility research

Research and document the current official requirements for:

- Made for kids / audience declaration.
- Age-restricted content.
- Paid product placement and brand partner access.
- Altered or synthetic content disclosures.
- Copyright checks and claims.
- Likeness detection and creator enrollment.
- Monetization and ad suitability.
- Shorts-related settings and related-video eligibility.
- Education metadata availability.
- Feature access / advanced features.
- Scheduled publishing and Premiere eligibility.

Policy is not inferred from UI appearance. Link each rule to the current official help or policy page and record the date checked.

### D. ViewTube architecture and design research

Before implementation, inspect the current repository for:

- Existing YouTube account/channel connection patterns, if any.
- Existing upload/media storage and job orchestration.
- Existing project, content-build, video-package, asset, and publishing-package models.
- Existing secrets/token handling and server-side action patterns.
- Existing notifications, job status, retry, and audit-log conventions.
- Canonical Studio Controls exports and their size/focus/disabled/error behavior.
- Existing tests, CI commands, and governance/task-index conventions.

Do not assume the standalone HTML is a production architecture. The eventual React feature must use canonical primitives from `src/studio-ui` and established application data flows.

## 5. Field-to-API capability baseline

This is a research baseline, not a promise that every Studio control can be reproduced through the public API. Re-verify each row before implementation.

| Studio setting / feature | Likely API surface | Initial capability classification | Research and implementation notes |
|---|---|---|---|
| Title | `videos.insert` / `videos.update`, `snippet.title` | API writable | 100-character maximum. For update of `snippet`, include required `snippet.title` and `snippet.categoryId`. |
| Description | `snippet.description` | API writable | 5,000-character maximum. Preserve exact user text; validate platform restrictions. |
| Tags | `snippet.tags` | API writable | Confirm current constraints and update omission behavior. |
| Category | `snippet.categoryId`; `videoCategories.list` | API writable | Use live category lookup; do not hardcode stale category lists. |
| Video language | `snippet.defaultLanguage` | API writable | Confirm supported language codes and omission behavior. |
| Title/description language | `snippet.defaultLanguage` and localization resources | Partly supported / verify | Separate default language from per-language localized metadata. |
| Thumbnail | `thumbnails.set` | API writable, separate media operation | Requires image upload; respect processing/Shorts timing and documented size/type limits. |
| Playlist | `playlists.list`, `playlistItems.insert`, `playlistItems.delete` | API writable, separate operation | Video upload and playlist association are separate operations; design for partial success and retry. |
| Audience / made for kids | `status.selfDeclaredMadeForKids` | API writable | Read/write semantics differ from output-only `status.madeForKids`; protect this declaration with explicit confirmation. |
| Age restriction | Video status / policy surface | Unverified | Do not assume a public API write field exists. Keep Studio-only/manual until exact current docs prove otherwise. |
| Paid promotion | `paidProductPlacementDetails.hasPaidProductPlacement` | API writable | Distinguish declaration from creator-initiated brand-partner linking. |
| Brand partner | `brandPartner` | Conditional API writable | Special partner access/eligibility; separate from ordinary paid-promotion disclosure. |
| Altered/synthetic content | `status.containsSyntheticMedia` | API writable | Explicit disclosure field exists; preserve the exact user declaration. |
| Recording date | `recordingDetails.recordingDate` | API writable | Verify timezone/date serialization and update semantics. |
| Recording location | `recordingDetails.location` | Deprecated / unavailable | Do not implement a write path without fresh official confirmation; legacy location fields are deprecated/cleared. |
| License | `status.license` | API writable | Confirm accepted enum values and update reset behavior. |
| Embedding | `status.embeddable` | API writable | Omission during a status update can reset the value; always fetch/merge safely. |
| Subscriber notifications | `videos.insert` query parameter `notifySubscribers` | API writable at insert | Upload-time parameter; not a normal persistent metadata field. |
| Privacy | `status.privacyStatus` | API writable | Default API insert behavior can be public if omitted. Application must explicitly set a safe initial value. |
| Schedule / Premiere | `status.publishAt` and Studio workflow | Conditional / verify | Confirm exact status constraints and Premiere limitations. Never infer schedule success from a successful upload alone. |
| Comments | Studio controls / comment-related APIs | Unverified for Studio's complete setting set | Public comment APIs are not equivalent to every Studio comment moderation control. |
| Like-count visibility | `status.publicStatsViewable` | API writable, not equivalent to every UI label | Verify exact Studio meaning and update behavior. |
| Captions/subtitles | `captions.insert/list/update/delete` | API writable, separate workflow | Caption upload requires timed media file. Caption auto-sync behavior in Studio is not equivalent to deprecated API sync parameter. |
| End screens | Studio editor | Studio-only / manual pending proof | No public Data API operation confirmed for creating/editing end-screen elements. |
| Cards | Studio editor | Studio-only / manual pending proof | No public Data API operation confirmed for creating/editing video cards. |
| Copyright checks | Studio Checks | Studio-only / manual | No public endpoint should be assumed for running or resolving Studio's upload copyright check. |
| Likeness detection | Studio Checks | Studio-only / manual | Do not claim the publisher can run, inspect, or override this check. |
| Monetization toggle / ad formats / mid-rolls | YouTube Studio / partner surfaces | Conditional / unverified | Requires channel/YPP/partner capability research; do not map to ordinary Data API fields by guess. |
| Ad suitability questionnaire | Studio self-certification | Studio-only / manual pending proof | Preserve a handoff/status note; do not fabricate a completed suitability rating. |
| Shorts remixing | Studio setting | Unverified | Confirm current Studio choices and whether any supported public API write property exists. |
| Related video for Shorts | Studio workflow | Conditional / verify | Validate current Help Center eligibility and whether API supports association. |
| Featured places | Studio workflow | Conditional / unverified | Capture current UI and confirm if public API exists. |
| Education metadata | Studio workflow | Conditional / unverified | Capture the conditional UI and research API schema before classifying. |
| Upload file and processing | `videos.insert`, resumable upload, `videos.list` | API writable / readable | Build resumable upload and processing-status state machine. |
| Video metadata readback | `videos.list` | API readable | Read after write and reconcile actual server state before reporting completion. |

### API update safety rule

The `videos.update` method can clear or reset fields in a part when omitted. Never send a partial `status` or `snippet` object assembled only from the currently visible form. First fetch the current resource, construct a deliberate merge, preserve fields the user did not edit, include all required fields for the selected part, and show a diff/confirmation before committing a destructive change.

## 6. Canonical resource library

Use these official sources as the initial resource shelf. Re-check the current page before implementation; URLs and platform behavior can change.

### YouTube Studio workflow and policy

- [Upload videos in YouTube Studio](https://support.google.com/youtube/answer/57407) — canonical workflow overview, up to 15 simultaneous selections, details, advanced settings, video elements, checks, and visibility.
- [YouTube Studio upload help for creators](https://support.google.com/youtubecreatorstudio/answer/57407) — creator-facing upload, monetization, video elements, checks, and visibility context.
- [YouTube altered or synthetic content disclosure](https://support.google.com/youtube/answer/14328491) — policy and disclosure research; confirm the current article and policy wording before shipping.
- [YouTube made-for-kids audience setting](https://support.google.com/youtube/answer/9527654) — audience declaration and COPPA context.
- [YouTube age-restricted content](https://support.google.com/youtube/answer/2802167) — policy and restriction context.
- [YouTube advertiser-friendly content guidelines](https://support.google.com/youtube/answer/6162278) — monetization/ad-suitability research.
- [YouTube end screens](https://support.google.com/youtube/answer/6388789) — eligibility and editing behavior.
- [YouTube cards](https://support.google.com/youtube/answer/6140493) — card behavior and Studio workflow.
- [YouTube captions and subtitles](https://support.google.com/youtube/answer/2734796) — Studio caption workflow and supported formats.

### YouTube Data API

- [YouTube Data API overview](https://developers.google.com/youtube/data/getting-started) — API enablement, project setup, quota overview.
- [Video resource](https://developers.google.com/youtube/v3/docs/videos) — canonical Video schema, writable/output-only fields, status, snippet, recording details.
- [videos.insert](https://developers.google.com/youtube/v3/docs/videos/insert) — media upload plus initial metadata.
- [videos.update](https://developers.google.com/youtube/v3/docs/videos/update) — metadata updates and destructive omission/reset behavior.
- [videos.list](https://developers.google.com/youtube/v3/docs/videos/list) — readback and processing/status inspection.
- [Upload a video guide](https://developers.google.com/youtube/v3/guides/uploading_a_video) — resumable upload pattern and retry guidance.
- [Video implementation guide](https://developers.google.com/youtube/v3/guides/implementation/videos) — processing status and update examples.
- [Video categories list](https://developers.google.com/youtube/v3/docs/videoCategories/list) — dynamic category lookup.
- [Thumbnail upload](https://developers.google.com/youtube/v3/docs/thumbnails/set) — custom thumbnail upload operation.
- [Playlist items insert](https://developers.google.com/youtube/v3/docs/playlistItems/insert) — add a video to a playlist.
- [Playlist items delete](https://developers.google.com/youtube/v3/docs/playlistItems/delete) — remove a video from a playlist.
- [Captions resource](https://developers.google.com/youtube/v3/docs/captions) — caption-track operations and constraints.
- [captions.insert](https://developers.google.com/youtube/v3/docs/captions/insert) — upload a caption track.
- [captions.update](https://developers.google.com/youtube/v3/docs/captions/update) — update draft state or replace a timed caption file.
- [API quota calculator](https://developers.google.com/youtube/v3/determine_quota_cost) — current method costs and quota buckets.

### Identity, security, and compliance

- [YouTube API authorization](https://developers.google.com/youtube/v3/guides/authentication) — available scopes and OAuth flows.
- [Google OAuth 2.0 for web server applications](https://developers.google.com/identity/protocols/oauth2/web-server) — server-side authorization and token lifecycle.
- [Google OAuth 2.0 for browser-based applications](https://developers.google.com/identity/oauth2/web/guides/overview) — browser client architecture; verify current recommended GIS model.
- [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy) — limited-use, transparency, and data-handling obligations.
- [OAuth app verification](https://support.google.com/cloud/answer/9110914) — consent-screen verification research; determine the applicable requirements for the exact scopes and deployment model.

### ViewTube internal authorities

- `docs/governance/YOUTUBE_STUDIO_PUBLISHER_SPEC.md` — current product and interface contract.
- `docs/prototypes/youtube-studio-publisher.html` — standalone design prototype; not production code.
- `scripts/audit/youtube-studio-publisher-prototype.test.mjs` — static prototype coverage and design-contract assertions.
- `src/studio-ui` — canonical production Studio Controls exports; inspect actual export paths before implementation.
- `docs/governance/VERIFICATION.md` — repository verification expectations.
- `docs/governance/TASK_INDEX_OPERATING_GUIDE.md` — task and continuity operating process.

## 7. Architecture resources required before live publishing

The implementation design must resolve these concerns before code is approved.

### Authentication and account connection

- Use OAuth 2.0 with the narrowest scope that supports the approved features.
- Begin with `youtube.upload` only if upload and supported upload metadata are the entire approved scope. Add broader scopes only when a documented feature requires them.
- Keep refresh tokens and client secrets server-side. Never place secrets in the browser bundle, source control, logs, or local prototype.
- Show the connected Google identity and channel identity separately; require explicit channel selection if an account manages multiple channels.
- Provide disconnect/revoke behavior and explain what stored metadata is retained or deleted.
- Complete applicable Google OAuth verification and YouTube API compliance review before public rollout.

### Upload job and recovery model

Model upload as a durable job, not a single request:

1. Validate selected file, MIME type, size, and required metadata.
2. Create a local upload record with an idempotency key.
3. Start resumable upload and persist the resumable session URI securely.
4. Transfer chunks with progress, retry transient failures with bounded exponential backoff, and resume after network interruption.
5. Record the returned YouTube video ID immediately.
6. Poll `videos.list` for processing state; distinguish uploaded, processing, succeeded, failed, and unknown.
7. Apply separate operations (thumbnail, playlist association, captions) with their own retry/result state.
8. Read the final resource back and compare with the intended metadata.
9. Require explicit final user action for public/unlisted/scheduled release.
10. Record an immutable operation receipt with channel ID, video ID, requested changes, response summary, timestamps, and failure details (never tokens).

A successful HTTP response is not equivalent to a processed video or a publicly visible video.

### Metadata update safety

- Use a typed mapping layer between UI draft state and API resource fields.
- Keep untouched values distinguishable from explicit false, empty string, null, and omitted values.
- Fetch current state before updates.
- Build a per-part diff and preserve unedited fields.
- Warn before any operation that clears or resets an existing value.
- Apply separate endpoint operations in a dependency-aware sequence.
- Reconcile partial failures; never restart an upload merely because a later thumbnail or playlist operation failed.

### Data handling

- Keep local file bytes transient unless the user explicitly chooses durable storage.
- Avoid storing video files in the application database.
- Encrypt refresh tokens and resumable upload session URIs at rest.
- Limit access to upload records by user/account ownership.
- Redact OAuth tokens, session URIs, and private video metadata from logs.
- Define retention/deletion behavior for upload history and disconnect.
- Document privacy, data use, and support diagnostics.

## 8. Studio Controls design and prototype resources

### Design authority

- Reuse the canonical Studio Controls primitives and their actual size-tier behavior.
- Use the existing 12-hue primary/secondary pair system; do not introduce YouTube's brand palette as the ViewTube UI theme.
- Use full-width intermodules. Each main workflow group is a Supreme collapsible intermodule; each subgroup is an interior Standard collapsible section.
- Use Standard 44px controls by default, canonical split geometry, 3px perimeter, 6px radius, flat surfaces, Inter/system weight 1000, uppercase labels, and canonical icon sizing.
- Preserve full browser width at every size tier. No shrinking content column, permanent narrow sidebar, or two-column segmented navigation.
- Use shared canonical input, text area, dropdown, toggle, checkbox, radio, slider, split button, badge, and icon-button families.
- Ensure visible focus, keyboard access, reduced-motion behavior, validation, disabled state, error state, and touch target behavior.

### Prototype-specific research

The standalone HTML may contain temporary CSS translations, but every translation must be mapped to an actual canonical primitive or a documented missing primitive. The design review must inspect:

- Workflow step navigation and responsive behavior.
- Supreme intermodule / Standard inner-section hierarchy.
- Details form density and full-width alignment.
- Upload/thumbnail preview and media controls.
- Tokenized tags, counters, searchable dropdowns, and conditional groups.
- Date/location fields and advanced settings.
- Timeline-like video-element editors.
- Checks and eligibility/status displays.
- Visibility and schedule controls.
- Loading, error, disabled, empty, and success states.

Do not add prototype-only primitives to CPL as if they were production imports. The eventual CPL representatives must import real production components.

## 9. Delivery plan and gates

| Phase | Work | Required output | Exit gate |
|---|---|---|---|
| 0. Baseline | Re-fetch current branch, spec, prototype, tests, package scripts, and relevant Studio Controls files | Baseline note with commit SHA and verified file list | No stale-branch assumptions |
| 1. UI evidence | Capture complete current Studio workflow and conditional states | Dated screen inventory and redacted reference captures | All visible sections accounted for; unknowns listed |
| 2. API matrix | Map every field to resource, method, scope, write/read status, limits, and omission behavior | Field/API matrix with source URLs | No unsupported write claims; all high-risk fields reviewed |
| 3. Prototype reconciliation | Compare prototype against screen inventory; add missing fields/states and correct structure | Updated standalone HTML and inventory audit | User reviews complete workflow before CPL work |
| 4. Studio Controls validation | Verify each visual region against canonical primitives and responsive tiers | Screenshots and primitive mapping checklist | Full-width and canonical primitive contract passes |
| 5. Architecture design | Design OAuth, upload job, metadata merge, separate operations, audit and recovery | Architecture decision record and threat/data-flow review | Security and API capability approval |
| 6. Sandbox implementation | Implement only approved API-writable capabilities against a test channel | Feature branch, integration tests, operation receipts | Upload, resume, readback, partial failure, and safe privacy tests pass |
| 7. Studio-only handoff | Build explicit handoff/status for unsupported settings | UI handoff states and manual completion checklist | No false success or hidden manual work |
| 8. Release readiness | Compliance, OAuth verification, quota, accessibility, responsive, and failure testing | Release checklist and evidence bundle | Explicit owner approval; no auto-publish |
| 9. CPL integration | Import real primitives and add reviewed component representatives | CPL entries with production imports and tests | Standalone review approved first |

### Immediate next actions

1. Capture the user's current YouTube Studio workflow screenshots, including all advanced sections and conditional choices.
2. Create the durable screen inventory and evidence folder.
3. Expand the API matrix from the baseline in §5 using the current API schema and method docs.
4. Audit the existing HTML against that inventory; record each missing, present, or unverified field.
5. Review the prototype visually at mobile and desktop widths using the canonical Studio Controls system.
6. Stop for user approval before CPL integration or live API work.

## 10. Verification and acceptance checklist

### Research completeness

- [ ] Every visible Studio section is captured or explicitly marked unavailable.
- [ ] Every field has a stable inventory ID.
- [ ] Every field has a source, evidence label, and checked date.
- [ ] Every field is classified as API writable, API readable, Studio-only/manual, conditional, deprecated, or unverified.
- [ ] API mappings identify exact resource paths and methods.
- [ ] Update omission/reset behavior is documented for every writable part.
- [ ] OAuth scopes and quota implications are documented.
- [ ] Policy-sensitive controls link to current official policy/help sources.

### Prototype completeness

- [ ] All Details and advanced settings are represented.
- [ ] Conditional Education, paid promotion, scheduling, and other states are represented where observed.
- [ ] Video elements, checks, and visibility are represented.
- [ ] Empty, pending, disabled, error, and success states are represented.
- [ ] No control falsely claims live API functionality.
- [ ] Prototype remains disconnected from YouTube.
- [ ] Automated static tests pass against the exact committed file.
- [ ] Browser visual review is recorded separately; static tests are not called visual verification.

### Design-system compliance

- [ ] Full-width responsive layout at all size tiers.
- [ ] Supreme main intermodules and Standard inner sections.
- [ ] Canonical Studio Controls primitives and split geometry.
- [ ] Correct icon sizing and focus treatment.
- [ ] No parallel production component family.
- [ ] Keyboard, reduced-motion, and touch behavior verified.

### Live implementation readiness

- [ ] User-approved scope and explicit publishing confirmation.
- [ ] OAuth architecture and token security reviewed.
- [ ] Upload resumability and idempotency tested.
- [ ] Partial failure and retry paths tested.
- [ ] Metadata merge prevents accidental field clearing/reset.
- [ ] Readback confirms server state.
- [ ] Unsupported settings show an honest Studio handoff.
- [ ] Test channel and test media used before any real channel rollout.
- [ ] Compliance and release approvals recorded.

## 11. Evidence ledger template

Use one row per field or behavior. Keep this ledger in the screen inventory/API matrix rather than relying on chat history.

| ID | Studio section | Field / behavior | UI evidence | Official Help source | API resource/path | Method | Scope | Capability label | Caveat / omission behavior | Checked date | Reviewer |
|---|---|---|---|---|---|---|---|---|---|---|---|
| YSP-001 | Details | Title | Pending capture | Video resource | `snippet.title` | insert/update | Verify | API writable | 100 chars; update part requirements | 2026-12-23 | Pending |
| YSP-002 | Details | Description | Pending capture | Video resource | `snippet.description` | insert/update | Verify | API writable | 5,000 chars; omission can clear on update | 2026-12-23 | Pending |
| YSP-003 | Visibility | Privacy | Pending capture | Upload help | `status.privacyStatus` | insert/update | Verify | API writable | Set explicit safe value; do not rely on API default | 2026-12-23 | Pending |

## 12. Risks and decisions to preserve

1. **UI/API parity risk:** Studio exposes controls that the public Data API may not expose. The product must represent the gap honestly.
2. **Destructive update risk:** `videos.update` can clear/reset omitted properties in included parts. Read-merge-diff-confirm is mandatory.
3. **Publication risk:** API insert can default privacy to public when omitted. Explicit privacy selection and confirmation are mandatory.
4. **Partial completion risk:** Upload, processing, thumbnail, playlist, captions, and scheduling can succeed/fail independently. Track each operation separately.
5. **Feature eligibility risk:** Monetization, Shorts, related video, brand partner, and Education options can vary by channel/video.
6. **Policy drift risk:** Help Center behavior and disclosure requirements change. Keep source URLs and checked dates.
7. **Visual drift risk:** A faithful workflow must still use ViewTube Studio Controls, not YouTube's visual styling.
8. **Prototype confidence risk:** Static assertions do not prove browser fidelity. Require real viewport screenshots and user review.
9. **Security/compliance risk:** OAuth scopes, refresh tokens, user data, and YouTube API Services policies must be reviewed before a live connection.

### Decisions already established

- The current deliverable is a disconnected design prototype and reference plan.
- The user wants the complete YouTube Studio publishing module represented before API implementation.
- Studio Controls primitives and visual rules are mandatory.
- Standalone prototype review precedes CPL integration.
- No PR merge or production publishing is authorized by this document.

---

## 13. Maintenance

Review this document whenever YouTube changes the upload workflow, the Data API schema/methods, OAuth requirements, or the ViewTube Studio Controls contract.

At each review:
1. Update the `Prepared/Last reviewed` date and document version.
2. Re-check official source URLs and changed method behavior.
3. Update affected matrix rows and the evidence ledger.
4. Record breaking changes and migration implications.
5. Re-run the prototype audit and relevant repository tests.
6. Keep the spec, prototype, inventory, API matrix, and this plan aligned.

**This document is a plan and evidence contract. It is not proof that the research, screenshots, API implementation, or release gates have been completed.**
