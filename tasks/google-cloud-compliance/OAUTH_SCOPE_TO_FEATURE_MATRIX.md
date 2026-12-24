# OAuth Scope-to-Feature-to-Endpoint Matrix

**Class:** AUDIT MATRIX  
**Status:** PARTIAL — source-derived; runtime reachability and Google Console classifications pending  
**Repository source baseline:** `eeef3af25c356f71c8efce41f6c61ba5c00a6ec6`  
**Related merged PRs:** [#308](https://github.com/ViewtubeConor/Viewtube/pull/308) (compliance evidence), [#309](https://github.com/ViewtubeConor/Viewtube/pull/309) (Simple Auth route ownership), and [#316](https://github.com/ViewtubeConor/Viewtube/pull/316) (method-specific YouTube scope policy).

## Authorization path inventory

| Path | Source | Scope set | Callback / selection |
|---|---|---|---|
| Account server OAuth | `server/account-auth.mjs` | openid, profile, email, youtube.readonly, youtube.force-ssl, youtube.upload, yt-analytics.readonly, yt-analytics-monetary.readonly; conditional youtubepartner | `/api/account/auth/start` → `/api/account/auth/callback`; client env `GOOGLE_OAUTH_CLIENT_ID` |
| Simple-auth server OAuth | `server/simple-auth.mjs` | openid, profile, email, youtube.readonly, youtube.force-ssl, yt-analytics.readonly, yt-analytics-monetary.readonly | `/api/auth/google/start` alias → `/api/auth-callback` in production; client env `GOOGLE_OAUTH_CLIENT_ID` |
| Legacy browser OAuth | `src/services/auth/authSession.ts` | openid/profile/email and YouTube read, force-SSL, upload, Analytics read, monetary Analytics | Legacy implicit flow code remains; production reachability not proven |

## Scope matrix

| Exact scope | Source request evidence | Feature / endpoint evidence | Preliminary disposition |
|---|---|---|---|
| `openid` | Account-auth, simple-auth, legacy auth | Google identity token validation and account identity | KEEP — identity sign-in |
| `profile` | Account-auth, simple-auth, legacy auth | Profile claims used by account identity; exact field use still needs consumer trace | KEEP / verify fields |
| `email` (console may display userinfo.email URI) | Account-auth, simple-auth, legacy auth | Account identity/contact display; exact field use still needs consumer trace | KEEP / reconcile exact URI form |
| `https://www.googleapis.com/auth/userinfo.email` | User-reported Console entry; source uses short alias `email` | No explicit full-URI request found in searched source | UNKNOWN — reconcile normalized scope returned by Google |
| `https://www.googleapis.com/auth/userinfo.profile` | User-reported Console entry; source uses short alias `profile` | No explicit full-URI request found in searched source | UNKNOWN — reconcile normalized scope returned by Google |
| `https://www.googleapis.com/auth/youtube.readonly` | Account-auth, simple-auth, legacy auth | `channels.list(mine=true)`, `videos.list`, `playlistItems.list`; Video Manager, channel/profile, analytics dashboard context | KEEP pending endpoint-level tests |
| `https://www.googleapis.com/auth/youtube.force-ssl` | Account-auth, simple-auth, legacy auth | Comment threads/replies, comment update/moderation, captions upload, playlist item insert/delete, video update, thumbnail set in account-auth; typed comment routes and some playlist/video management in simple YouTube router | KEEP provisionally; broad operation inventory and feature reachability required |
| `https://www.googleapis.com/auth/youtube.upload` | Account-auth and legacy browser auth; absent from simple-auth CORE_SCOPES | Resumable upload routes `/api/account/youtube/uploads` and `/uploads/:session`; Data API `videos.insert` | KEEP only if account-auth upload path is production active; reconcile missing scope in simple-auth |
| `https://www.googleapis.com/auth/yt-analytics.readonly` | Account-auth, simple-auth, legacy auth | Analytics API v2 `reports.query`; `POST /api/youtube/analytics/query`; bulk Reporting API job/report routes use this scope in capability registry | KEEP; exact Google classification conflict must be resolved |
| `https://www.googleapis.com/auth/yt-analytics-monetary.readonly` | Account-auth, simple-auth, legacy auth | Analytics API v2 reports with monetary metrics (e.g. estimatedRevenue); `server/simple-analytics.mjs` explicitly gates monetary metric requests on this scope | KEEP if revenue/monetization feature remains user-facing |
| `https://www.googleapis.com/auth/youtubepartner` | Conditional in Account Auth only when `YOUTUBE_CONTENT_OWNER_DISCOVERY_ENABLED=true` | `youtube/partner/v1/contentOwners?fetchMine=true` for content-owner discovery; also an alternative accepted by the local `captions.list` scope policy alongside `youtube.force-ssl`. Reporting API routes are currently mapped to `yt-analytics.readonly`; do not cite Reporting as evidence for `youtubepartner`. | BLOCKED/UNKNOWN — confirm production flag, actual content-owner workflow, caption feature reachability and demo before retaining |
| `https://www.googleapis.com/auth/youtube` | User-reported Console entry; no exact scope request found in the audited auth arrays | No exact source use found in initial source search; some legacy API operations may be gated by force-ssl instead | REMOVE CANDIDATE — must run exhaustive repo search and confirm live granted-scope/client configuration |
| `https://www.googleapis.com/auth/youtube.download` | User-reported Console entry; no exact source request found in initial source search | No matching endpoint or product feature found in initial source search | REMOVE CANDIDATE — prove no external/client config dependency before removal |
| `https://www.googleapis.com/auth/webmasters.readonly` | Not in the supplied scope list or GOOGLE_SCOPES; account-auth capability projection recognizes it | Search Console capability projection only; actual request builder/API call not yet found | OUT OF SCOPE / legacy residue — audit separately; do not add to current YouTube scope justification |

## Confirmed structural discrepancies

1. **Two server scope arrays differ.** `GOOGLE_SCOPES` includes `youtube.upload` and conditional `youtubepartner`; `CORE_SCOPES` does not.
2. **Legacy browser auth still contains an implicit-flow implementation and token/localStorage code.** The source comments label it a legacy opt-in/non-production path, and the account-server transport performs localStorage credential cleanup. Production reachability remains unknown.
3. **Multiple API surfaces coexist.** Typed `/api/youtube/*` routes and legacy `/api/account/youtube/*` routes are both present; generic `/api/account/google-proxy` remains referenced by VT Sync and the YouTube read transport.
4. **The capability registry is not the complete API inventory.** It identifies core read, comment, upload, analytics and Reporting capabilities but does not enumerate all account-auth operations such as captions, playlist mutations, video update and thumbnails.
5. **Privacy text is inconsistent with the server-owned OAuth direction.** See `PHASE_0_PRODUCTION_AND_REVIEW_BASELINE.md`.

## Required next checks before scope decisions

- Exhaustively search all repository paths and deployment config for every exact scope URI, including generated files, tests, environment variables and historical active entry points.
- Trace each `server/simple-youtube.mjs` operation to its Google method, authorization scope check and user-facing screen/action.
- Inspect exact auth route dispatch and determine which OAuth flow is active in production.
- Verify Google-normalized scopes returned by token exchange and compare them with the live Data Access page.
- Confirm whether the console's `youtube` and `youtube.download` entries are actually attached to the production OAuth client or are stale/unused entries.
- Verify the current Google classification of `yt-analytics.readonly` directly in the live project; do not infer from memory or a prior screenshot.
- Confirm the partner discovery environment flag and all content-owner UI paths.
- Run focused tests for every retained scope and endpoint before proposing scope changes.

## Source references

- [server/account-auth.mjs](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/server/account-auth.mjs)
- [server/simple-auth.mjs](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/server/simple-auth.mjs)
- [src/services/auth/authSession.ts](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/src/services/auth/authSession.ts)
- [src/services/youtube/apiCapabilityRegistry.ts](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/src/services/youtube/apiCapabilityRegistry.ts)
- [api/youtube/_route.mjs](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/api/youtube/_route.mjs)
- [server/simple-youtube.mjs](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/server/simple-youtube.mjs)
- [server/simple-analytics.mjs](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/server/simple-analytics.mjs)
- [server/simple-reporting.mjs](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/server/simple-reporting.mjs)
- [public/privacy.html](https://github.com/ViewtubeConor/Viewtube/blob/eeef3af25c356f71c8efce41f6c61ba5c00a6ec6/public/privacy.html)


## Historical route enforcement finding — superseded

The initial audit at source baseline `08170d7` found that several typed YouTube handlers did not enforce a local per-operation scope check. That finding is historical and must not be read as the current implementation state.

The shared token helper and `server/google-scope-policy.mjs` now enforce a resolved scope requirement before token use/refresh for typed Google API calls; Account Auth routes retain explicit scope guards. See **Current-head enforcement reconciliation** below for the current guard map and the remaining method-level certification work.

## Historical Google reviewer snapshots — 2026-12-23

See [GOOGLE_REVIEW_FINDING_DISPOSITION.md](./GOOGLE_REVIEW_FINDING_DISPOSITION.md) for full reviewer text mapping and remediation.

| Historical snapshot | Code scopes reported by Google | Console scopes reported by Google |
|---|---|---|
| A | `youtube.force-ssl`, `youtube.readonly`, `yt-analytics-monetary.readonly`, `yt-analytics.readonly` | `yt-analytics-monetary.readonly`, `youtube.upload`, `youtube.readonly`, `youtubepartner`, `youtube`, `youtube.force-ssl`, `youtube.third-party-link.creator`, `youtube.channel-memberships.creator` |
| B | `youtube.force-ssl`, `yt-analytics-monetary.readonly`, `youtube.readonly` | `youtube.force-ssl`, `yt-analytics-monetary.readonly`, `youtube.readonly`, `youtube.upload`, `youtubepartner`, `youtube` |

These are historical review snapshots, not verified current state. Snapshot A includes `yt-analytics.readonly` in code; Snapshot B does not. This variation is consistent with the multiple OAuth scope arrays and flows identified in source, but does not by itself prove which path Google inspected.

The final submission must use one verified production scope set (or separate, clearly documented client-specific sets if Google supports and the product genuinely needs them), with exact URI matching between all active authorization requests and the Data Access configuration for each relevant client/project. Remove unneeded scopes only after a complete feature/endpoint audit and deployment validation.


## Runtime auth-route ownership reconciliation — updated after PR #309

The earlier topology audit found that Vercel and the monolithic server dispatched public compatibility aliases differently. PR [#309](https://github.com/ViewtubeConor/Viewtube/pull/309) is merged and corrected the monolithic alias ownership.

| Frontend / route | Vercel function path | Monolithic server path | Scope set |
|---|---|---|---|
| Flat Simple Auth routes (`/api/auth-start`, `/api/auth-session`, `/api/auth-logout`) | `api/auth.mjs` → `routeSimpleAuth` | `routeSimpleAuth` | `CORE_SCOPES` |
| Public compatibility aliases (`/api/auth/google/start`, `/api/auth/session`, `/api/auth/logout`) | Rewritten to Simple Auth | Simple Auth owns the aliases after PR #309 | `CORE_SCOPES` |
| Unified account-intent `POST /api/account/auth/start` | Account API/server route | `handleAccountRoute` | `GOOGLE_SCOPES` |

Additional caller evidence remains:
- `src/auth/AuthProvider.tsx` calls `fetchSimpleSession()`; `src/auth/session.ts` starts the flat Simple Auth login route.
- `src/context/GlobalDataContext.tsx` and `src/services/auth/authSession.ts` can initiate account intent.
- `src/services/account/accountCoordinator.ts` calls `POST /api/account/auth/start`.
- `src/services/youtube/googleReadTransport.ts` and VT Sync still call the generic `/api/account/google-proxy`.

**Current conclusion:** the public compatibility aliases no longer have deployment-dependent ownership. The Simple Auth and Account Auth consent builders and scope arrays remain distinct; the separate account-intent flow and its additional upload/conditional partner permissions still require feature/client mapping. Do not union the arrays or remove the account-intent flow based on route ownership alone.

**No OAuth scope or production configuration change is implied by this route reconciliation.**

## Current-head enforcement reconciliation — 2026-12-23

**Inspected default-branch head:** `eeef3af25c356f71c8efce41f6c61ba5c00a6ec6`.

The earlier section titled “Additional route enforcement finding” is historical and its claim that the typed route family has no application-side scope enforcement is superseded by the following current-source evidence:

| Route family / operation | Current guard | Source evidence | Remaining verification |
|---|---|---|---|
| Typed YouTube API calls using `googleJson` | URL + HTTP-method requirement resolved centrally; stored grant checked before token use | `server/simple-google-client.mjs`, `server/google-scope-policy.mjs` | Verify every endpoint/method mapping against Google method docs and the shipped UI action. |
| Typed YouTube direct-fetch playlist removal | Explicit `youtube.force-ssl` requirement passed to token helper | `server/simple-youtube.mjs` | Add/confirm focused route-level missing-scope test. |
| Typed thumbnail upload | Accepts `youtube.upload` or `youtube.force-ssl` | `server/simple-youtube.mjs`, `server/google-scope-policy.mjs` | Confirm exact minimum scope supported by current Google method and chosen product behavior. |
| Standard Analytics | `yt-analytics.readonly` checked by shared URL policy | `server/simple-analytics.mjs`, `server/simple-google-client.mjs` | Route-level negative test and endpoint/metric matrix. |
| Monetary Analytics | Explicitly requires both Analytics read and monetary Analytics scopes, then shared read-scope guard runs | `server/simple-analytics.mjs` | Confirm every monetary metric is classified correctly and test each route path. |
| Reporting API list/create/read | Shared URL policy requires `yt-analytics.readonly`; the handlers do not use `youtubepartner` as their scope requirement | `server/simple-reporting.mjs`, `server/simple-google-client.mjs` | Verify content-owner account-context semantics separately; do not treat Reporting as source evidence for retaining `youtubepartner`. |
| Reporting downloads / job deletion | Explicit Analytics-read requirement passed to token helper | `server/simple-reporting.mjs` | Verify download URL host and token audience/security behavior; add negative tests. |
| Account-scoped YouTube routes | `requireGoogleScope` checks the saved credential before direct fetch | `server/account-auth.mjs` | Confirm every direct Google fetch is behind the appropriate exact guard, including resumable upload continuation. |
| Account Google proxy | Destination allow-list + resolved GET scope check before forwarding | `server/account-auth.mjs` | Ensure no new methods or destinations bypass this route contract. |

### Shared policy details

- The access-token helper rejects calls without an explicit, non-empty requirement and checks saved granted scopes before returning a cached token or refreshing credentials.
- Unknown destinations fail closed with `GOOGLE_SCOPE_POLICY_UNMAPPED`.
- Unit tests exist for YouTube read/write/upload, thumbnail alternative scopes, Analytics read, Reporting, all-of/any-of grant assertions, and unknown-destination rejection.
- The capability registry remains useful metadata, but the source inspected does not show it as the single executable owner for all route authorization.

### Scope decisions still blocked

1. `CORE_SCOPES` and `GOOGLE_SCOPES` are still different. The Simple Auth public flow requests YouTube read, force-SSL, Analytics read and monetary Analytics (plus identity scopes); the Account Auth intent flow additionally requests upload and conditionally partner access.
2. The generic YouTube policy uses HTTP verb as the primary distinction for Data API methods. This is a useful fail-closed baseline, not a proven complete method-level map.
3. Account Auth retains direct-fetch operations such as captions, playlist mutation, video update, thumbnail upload and resumable upload. Their explicit `requireGoogleScope` guards must be included in the final feature/scope matrix.
4. The conditional `youtubepartner` grant is requested only when `YOUTUBE_CONTENT_OWNER_DISCOVERY_ENABLED === "true"`; live production flag state and feature reachability remain unknown.
5. No live Cloud Console scope list or production token-granted scope response has been verified. No scope should be removed or added based on source-only inference.

### Test execution status

PR #309 was merged, but its release-gates run (51439191569) failed overall. The new `account:test` step was skipped after an earlier Studio Controls focused-contract job failed. The dedicated `server/google-scope-policy.test.mjs` suite is present in `npm run account:test`, but this run does not establish that it passed. A dedicated run of `npm run account:test` and route-level negative tests is still required.


### Google method-reference cross-check — 2026-12-23

A targeted check of Google's current YouTube Data API method documentation found a concrete exception to the generic HTTP-verb policy:

- `comments.list` requires `youtube.force-ssl`, including GET requests: https://developers.google.com/youtube/data/reference/rest/v3/comments/list
- `commentThreads.list` requires `youtube.force-ssl`, including GET requests: https://developers.google.com/youtube/data/reference/rest/v3/commentThreads/list
- `captions.list` requires either `youtube.force-ssl` or `youtubepartner`: https://developers.google.com/youtube/data/reference/rest/v3/captions/list
- Google's authentication guide says to request the narrowest scope that supports the feature: https://developers.google.com/youtube/data/guides/authentication

The generic GET → `youtube.readonly` rule misclassified comment reads and did not express the documented captions alternatives. PR [#316](https://github.com/ViewtubeConor/Viewtube/pull/316) is now merged (merge commit `fbb09259486d00f1ba98ccd6780cc5399ae3ab97`). The current policy requires `youtube.force-ssl` for `comments.list` and `commentThreads.list`, and accepts `youtube.force-ssl` OR `youtubepartner` for `captions.list`. Regression tests were added to `server/google-scope-policy.test.mjs`; a verified CI execution of the focused `npm run account:test` suite is still required before marking the tests as passed.
