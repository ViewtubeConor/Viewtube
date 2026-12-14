# Creator Onboarding Migration Map

**Status:** Active migration contract
**Date:** 2026-12-14

## Canonical owners

| Concern | Owner |
|---|---|
| Question definitions and stage | `src/context/channelContextQuestions.ts` |
| Profile shape | `src/context/ChannelContextProfile.ts` |
| Required-field completion | `src/context/ChannelContextScoring.ts` |
| Existing local profile persistence and compatibility | `src/services/aiBrainContext.ts` |
| First-run wizard | `src/views/AIBrainCommandInterface.tsx` |
| Full profile editor | `src/views/settings/ChannelContextSettingsSection.tsx` |
| Creator-answer evidence projection | `src/services/brain/CreatorAnswerEvidence.ts` |

## Legacy field mapping

| Legacy field | Canonical field | Rule |
|---|---|---|
| channelDescription | identity.description | Direct |
| mainTopicFocus | identity.niche | Direct |
| audienceDescription | audience.idealViewer | Direct |
| successDefinition | goals.successDefinition | Direct |
| mainYoutubeGoal | goals.primaryGoal | Direct |
| recurringSeriesName | content.recurringSeriesName | Preserve as legacy optional profile data |
| recurringSeriesDescription | content.recurringSeriesDescription | Preserve as legacy optional profile data |
| biggestWeakness | content.biggestWeakness | Preserve as legacy optional profile data |
| mostSuccessfulVideo | content.mostSuccessfulVideo | Preserve as creator-stated claim, not measured proof |
| signupReason | intelligence.signupReason | Preserve as creator-stated context |
| whatNext | No automatic canonical mapping | Ambiguous; do not copy into both goal fields |
| audienceNiche | No automatic canonical mapping | Historical fallback only when explicit niche field is absent |

## Migration rules

1. Existing storage key `vt_ai_brain_context_v1` and channel-scoped variants remain unchanged in this phase.
2. Do not clear global or channel-scoped legacy records.
3. Existing `normalizeContext` behavior remains the compatibility entry point.
4. Legacy fields are projected only when explicitly supplied or when a canonical field is absent under the existing preservation rule.
5. Do not overwrite a non-empty canonical answer with an unchanged stale legacy alias.
6. Do not migrate a profile to a different channel. Preserve existing channel-label identity checks.
7. Do not merge profiles across channels based only on account-level identity.
8. Preserve goal targets, completion/defer timestamps and existing source metadata.
9. Keep compatibility fields until all consumers are proven migrated.
10. Any future server migration must be separately versioned, reversible and observable.

## Current compatibility code

`AiBrainCreatorProfile` remains a legacy compatibility shape. `LEGACY_CREATOR_PROFILE_FIELDS` is a list of field keys for controlled projection, not a second question registry. The canonical question definitions no longer live in `aiBrainContext.ts`.

## Verification required before deleting compatibility

- Search active source, route and test callers.
- Confirm no persisted data reader depends on legacy-only fields.
- Test old and partially completed profiles.
- Test canonical values against stale legacy aliases.
- Test stable YouTube channel ID and handle migration.
- Test cross-channel isolation.
- Maintain a documented rollback path.
