# Unified Creator Onboarding Specification

**Status:** Canonical specification — initial implementation
**Date:** 2026-12-14
**Owner:** Brain / Creator Context
**Implementation:** `src/context/channelContextQuestions.ts`

## Product behavior

One registry and one profile support three ways to enrich context:
- Opening onboarding: eight short questions needed to start useful personalization.
- Progressive setup: twelve additional questions in the existing Channel Context Settings screen.
- Ongoing corrections: creators edit the same profile through settings or supported Brain correction flows.

There is no separate legacy ten-question intake definition. Legacy fields are compatibility projections only.

## Canonical question order

| # | Stage | ID | Question | Profile field |
|---:|---|---|---|---|
| 1 | Opening | channel_name | What is your channel name? | identity.name |
| 2 | Opening | channel_description | What does your channel make, and what is it about? | identity.description |
| 3 | Opening | primary_niche | What is your channel's main topic or niche? | identity.niche |
| 4 | Opening | ideal_viewer | Who is your ideal viewer? | audience.idealViewer |
| 5 | Opening | viewer_problem | What does that viewer come to your channel to learn, experience, or accomplish? | audience.problem |
| 6 | Opening | primary_goal | What is your main goal for the next 90 days? | goals.primaryGoal |
| 7 | Opening | content_types | What content do you publish, and what format should we prioritize? | content.types |
| 8 | Opening | brand_voice | What should your channel's voice and presentation feel like? | brand.voice |
| 9 | Progressive | success_definition | What would success look like for your channel in 12 months? | goals.successDefinition |
| 10 | Progressive | transformation | What transformation should viewers experience after watching? | audience.transformation |
| 11 | Progressive | experience_level | What experience level best describes your core audience? | audience.experienceLevel |
| 12 | Progressive | best_formats | Which content formats have worked best, or do you want to develop? | content.bestFormats |
| 13 | Progressive | publish_frequency | How often can you realistically publish? | content.frequency |
| 14 | Progressive | priority_themes | Which subjects and themes should Brain prioritize? | content.priorityThemes |
| 15 | Progressive | blocked_themes | Which subjects, themes, or treatments should Brain avoid? | content.blockedThemes |
| 16 | Progressive | goal_priority_order | Rank your priorities: views, subscribers, retention, watch time, revenue, engagement, and consistency. | goals.priorityRanking |
| 17 | Progressive | competitors | Which channels are useful competitors, collaborators, or creative references? | identity.competitors |
| 18 | Progressive | offers | Do you have products, services, memberships, or other offers? | goals.offers |
| 19 | Progressive | cta | What should viewers ideally do after watching? | goals.primaryCTA |
| 20 | Progressive | creativity_scale | How much creative freedom should AI use, from 1 to 10? | brand.creativity |

## Answer interpretation and evidence rules

Every answer is creator-provided context. It may be useful evidence of the creator's stated preferences, intentions, goals, boundaries or beliefs, but it is not independent verification of channel performance or audience demographics.

- Preserve the original value and profile field.
- Evidence projections must retain `USER_PROVIDED` epistemic status and channel scope.
- Do not derive numeric analytics from free-text answers.
- Do not treat creator estimates as measured metrics.
- A creator's preferred/representative video is not automatically the best-performing video.
- A creator-stated audience description is not verified demographic data.
- A goal is intent, not a forecast or commitment.
- A source/capability preference is not a permission grant.
- Derived interpretations must remain separately labeled as inferred and retain their supporting source references.
- If measured analytics conflict with a creator's performance claim, present the discrepancy respectfully; do not overwrite the creator's statement.
- Revisions supersede current profile values but must not silently rewrite historical evidence.

## Required opening profile

Opening completion is based on the eight required fields above. Progressive questions are optional and do not block first use. A skipped opening flow remains deferrable under existing product behavior.

## Existing profile fields intentionally retained

The profile schema contains optional fields not represented in this 20-question onboarding set, including series metadata and some historical intelligence preferences. They are retained to avoid destructive schema changes. Their removal or promotion into later specialist workflows requires separate usage analysis.

## UX and lifecycle

- First run: show eight questions, one at a time.
- Settings: expose all twenty questions grouped by category.
- Later: prompt for progressive questions only when useful, with dismiss/defer controls.
- Editing: update the same ChannelContextProfile.
- Completion: measure required opening-field completion, not creator quality or evidence confidence.
