# OAuth Scope-to-Feature-to-Endpoint Matrix

**Class:** AUDIT MATRIX  
**Status:** PARTIAL — source-derived; runtime reachability and Google Console classifications pending  
**Repository source baseline:** `08170d714d0b2422107973e90c569669696abff7`  
**Related PR:** https://github.com/ViewtubeConor/Viewtube/pull/308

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
| `https://www.googleapis.com/auth/youtubepartner` | Conditional in account-auth only when `YOUTUBE_CONTENT_OWNER_DISCOVERY_ENABLED=true` | `youtube/partner/v1/contentOwners?fetchMine=true`; content-owner discovery and Reporting API content-owner capability | BLOCKED/UNKNOWN — confirm production flag, actual partner APIs, user-facing workflow and demo before retaining |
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

- [server/account-auth.mjs](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2422107973e90c569669696abff7/server/account-auth.mjs)
- [server/simple-auth.mjs](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2422107973e90c569669696abff7/server/simple-auth.mjs)
- [src/services/auth/authSession.ts](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2422107973e90c569669696abff7/src/services/auth/authSession.ts)
- [src/services/youtube/apiCapabilityRegistry.ts](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2422107973e90c569669696abff7/src/services/youtube/apiCapabilityRegistry.ts)
- [api/youtube/_route.mjs](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2422107973e90c569669696abff7/api/youtube/_route.mjs)
- [server/simple-youtube.mjs](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2422107973e90c569669696abff7/server/simple-youtube.mjs)
- [server/simple-analytics.mjs](https://github.com/ViewtubeConor/Viewtube/blob/4a50faf067a05d6d77d6c230fcaa7e20cf94a42a/server/simple-analytics.mjs)
- [server/simple-reporting.mjs](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2427973d8f9f31a0a06e15f67a2/server/simple-reporting.mjs)
- [public/privacy.html](https://github.com/ViewtubeConor/Viewtube/blob/08170d714d0b2422107973e90c569669696abff7/public/privacy.html)


## Additional route enforcement finding

The typed route family has inconsistent local scope enforcement:

- `server/simple-youtube.mjs`: route handlers require a signed-in ViewTube session, but the inspected operations do not perform a per-scope grant check before calling YouTube.
- `server/simple-analytics.mjs`: explicitly checks the monetary scope for monetary metrics; it does not explicitly check the base Analytics read scope at the route boundary.
- `server/simple-reporting.mjs`: requires a ViewTube session but does not explicitly enforce Analytics scope or content-owner context before Reporting API operations.
- `server/simple-google-client.mjs`: refreshes/sends the user's Google credential but does not enforce a capability-to-scope policy.
- `src/services/youtube/apiCapabilityRegistry.ts` contains required-scope/account-context metadata, but the inspected route files do not import/use it.

Therefore the registry is not yet evidence that each route enforces its declared permission. Google upstream authorization errors may reject requests, but they do not replace application-side least-privilege authorization. This is a code-level finding requiring focused tests and a route-to-policy reconciliation before final scope approval.


## Historical Google reviewer snapshots — 2026-12-23

See [GOOGLE_REVIEW_FINDING_DISPOSITION.md](./GOOGLE_REVIEW_FINDING_DISPOSITION.md) for full reviewer text mapping and remediation.

| Historical snapshot | Code scopes reported by Google | Console scopes reported by Google |
|---|---|---|
| A | `youtube.force-ssl`, `youtube.readonly`, `yt-analytics-monetary.readonly`, `yt-analytics.readonly` | `yt-analytics-monetary.readonly`, `youtube.upload`, `youtube.readonly`, `youtubepartner`, `youtube`, `youtube.force-ssl`, `youtube.third-party-link.creator`, `youtube.channel-memberships.creator` |
| B | `youtube.force-ssl`, `yt-analytics-monetary.readonly`, `youtube.readonly` | `youtube.force-ssl`, `yt-analytics-monetary.readonly`, `youtube.readonly`, `youtube.upload`, `youtubepartner`, `youtube` |

These are historical review snapshots, not verified current state. Snapshot A includes `yt-analytics.readonly` in code; Snapshot B does not. This variation is consistent with the multiple OAuth scope arrays and flows identified in source, but does not by itself prove which path Google inspected.

The final submission must use one verified production scope set (or separate, clearly documented client-specific sets if Google supports and the product genuinely needs them), with exact URI matching between all active authorization requests and the Data Access configuration for each relevant client/project. Remove unneeded scopes only after a complete feature/endpoint audit and deployment validation.


## Runtime auth-route ownership reconciliation — 2026-12-23

The authorization path table above describes source declarations, but it must not be read as proof that all routes share one runtime owner.

| Frontend / route | Vercel function path | Monolithic server path | Scope set |
|---|---|---|---|
| `AuthProvider` session + flat `/api/auth-start` | `api/auth.mjs` → `routeSimpleAuth` | `routeSimpleAuth` | `CORE_SCOPES` |
| Unified account intent `POST /api/account/auth/start` | Account API/server route | `handleAccountRoute` | `GOOGLE_SCOPES` |
| Compatibility `/api/auth/google/start` | Rewritten to Simple Auth | Alias intercepted by Account Auth before Simple Auth router | Topology-dependent |
| Compatibility `/api/auth/session` | Rewritten to Simple Auth | Alias intercepted by Account Auth | Topology-dependent |
| Compatibility `/api/auth/logout` | Rewritten to Simple Auth | Alias intercepted by Account Auth | Topology-dependent |

Additional confirmed caller evidence:
- `src/auth/AuthProvider.tsx` calls `fetchSimpleSession()`; `src/auth/session.ts` starts the flat Simple Auth login route.
- `src/context/GlobalDataContext.tsx` calls `beginAccountIntent(...)`.
- `src/services/auth/authSession.ts` invokes `beginAccountIntent('connect_channel')` when the selected transport is server.
- `src/services/account/accountCoordinator.ts` calls `POST /api/account/auth/start`.
- `src/services/youtube/googleReadTransport.ts` and VT Sync still call the generic `/api/account/google-proxy`.

**New blocker:** the same compatibility URL can reach different OAuth/session implementations depending on deployment topology. `SIMPLE_AUTH_V1.md` currently overstates alias equivalence. Treat the flat Simple Auth endpoints as the explicit Simple Auth contract, but do not remove account-intent routes or aliases until all callers and compatibility behavior are migrated and tested.

**Scope consequence:** do not simply union `CORE_SCOPES` and `GOOGLE_SCOPES`. First establish whether account-intent operations remain necessary, which user-facing capabilities require upload or partner access, and whether each deployment actually uses the same OAuth client configuration. The exact final consent scope set must be based on reachable features and the live client configuration.

**No implementation changes:** this is a source audit record only. Route behavior, scopes, credentials, privacy text and production configuration are unchanged.
