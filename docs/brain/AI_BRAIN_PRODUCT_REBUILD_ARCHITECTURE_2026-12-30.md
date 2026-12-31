# ViewTube AI Brain — Product Rebuild Architecture

**Status:** Phase 0 product architecture and interactive reference  
**Date:** 2026-12-30  
**Implementation branch:** `feature/ai-brain-product-rebuild-2026-12-30`  
**Scope:** Rebuild the creator-facing AI Brain experience while preserving canonical Brain services, evidence governance, permissions, persistence, and content workflows.

## 1. Product direction

AI Brain is a creator intelligence workspace: an intelligent creative partner that understands a creator's channel, explains what the available evidence supports, identifies useful opportunities, helps create content, and improves through explicit creator feedback and measured outcomes.

The rebuild is not a new chatbot skin and not a backend rewrite. It replaces the fragmented creator-facing information architecture with one coherent product. Existing services remain the source of truth unless a separate audited change proves they are defective.

### Product promise

- Understand my channel and the audience it serves.
- Explain what is happening and why, with inspectable evidence.
- Help me choose the next best action for my stated goals.
- Turn a decision into a project and finished creator assets.
- Learn from my corrections and real outcomes without silently promoting guesses into facts.

### Non-negotiable information classes

Every surface must distinguish:

1. **Verified evidence** — data actually present in canonical sync, YouTube reads, analytics, or other governed producers.
2. **Creator-confirmed context** — answers, preferences, goals, corrections, and instructions explicitly supplied by the creator.
3. **AI hypotheses** — inferred patterns or suggestions that remain provisional until confirmed or supported.

Never present permission as proof of data readiness. Never present a snapshot count as proof that all expected sources were ingested. Never turn an AI-generated statement into creator-confirmed memory without the governed promotion path.

## 2. Primary information architecture

The creator-facing Brain workspace has six primary destinations:

| Destination | Purpose | Primary outcome |
|---|---|---|
| Home | A useful daily briefing and the entry point to Brain | Know what matters and what to do next |
| Onboarding | A guided, resumable conversation that teaches Brain about the creator | A confirmed creator profile and starter plan |
| Channel Intelligence | A navigable, evidence-backed model of the channel | Understand channel identity, audience, content and performance |
| Opportunities | Prioritized recommendations synthesized from available evidence | Choose and act on a meaningful opportunity |
| Content Studio | Turn an opportunity or idea into real creator work | A project-linked content package |
| Learning & Memory | Review what Brain has learned, what is pending, and what outcomes say | Correct and improve future Brain behavior |

A persistent **Ask Brain** entry point is available throughout the workspace. It opens the full conversation when needed and preserves project/channel context. Conversation is a cross-cutting interaction, not a seventh disconnected tool page.

### Secondary destinations

- **Brain Settings:** saved permission gates, personalization, evidence visibility, learning intake, communication capture, and external-action approval.
- **Advanced / Administration:** capability diagnostics, capability registry inspection, prompt registry inspection, model/runtime diagnostics, and developer-only tools. These are not primary creator navigation.
- **Prompt Library:** remains governed by `docs/specifications/PROMPTS.md` and `docs/specifications/prompt-registry.json`; do not create a second resolver or move prompt authority into UI state.

## 3. Navigation and route strategy

Preferred canonical routes for the rebuilt workspace:

| Canonical destination | Proposed route |
|---|---|
| Home | `/brain` |
| Onboarding | `/brain/onboarding` |
| Channel Intelligence | `/brain/channel` |
| Opportunities | `/brain/opportunities` |
| Content Studio | `/brain/content` |
| Learning & Memory | `/brain/learning` |
| Settings | `/brain/settings` |
| Advanced | `/brain/advanced` |

These routes are a target architecture, not a claim that every route already exists. Before adding them, inspect the actual router and route registry on the implementation branch.

### Compatibility requirements

Preserve existing URLs and deep links. Add explicit redirects or compatibility wrappers only after confirming their current semantics:

- `/ai-brain` — current full conversation surface.
- `/brain/toolbox` — current user-facing toolbox.
- `/brain/toolbox/capabilities` — current capability discovery.
- `/brain/toolbox/knowledge` — current knowledge and memory workspace.
- `/brain-controls` — current Brain controls.
- `/tools/brain-command-center` — current command-center destination.

Do not redirect a route to a page that loses its core task. In particular, keep full Brain conversation reachable, preserve saved settings behavior, and retain access to memory review and capability diagnostics.

Update the route registry, route governance tests, aliases, navigation, and route tests together. Do not leave dead routes or duplicate visible entry points.

## 4. Shared workspace shell

All six destinations use one shared shell:

- Persistent Brain identity and selected channel/project context.
- Six-item primary navigation with clear active state.
- Page title, concise purpose statement, and contextual actions.
- A compact readiness strip showing only meaningful source state.
- Persistent Ask Brain composer / launch action.
- Shared evidence drawer and source provenance presentation.
- Shared loading, empty, stale, partial, blocked, and error states.
- Mobile navigation that remains reachable without consuming the conversation viewport.
- Desktop layout that uses space intentionally without requiring a permanently visible developer rail.

The selected channel and project must be explicit. Changing channel clears or reloads channel-scoped content; no stale response may leak across channel changes.

### Visual system

Use ViewTube's existing Studio Controls and established product tokens rather than introducing a parallel component library.

- White / light neutral page canvas; black ink and clear borders.
- ViewTube lime as a restrained primary accent, not a full-page flood.
- Inter typography, concise labels, strong hierarchy and readable body copy.
- Consistent module geometry, split controls, focus states, disabled states and text formatting from Studio Controls.
- No decorative emoji icons, arbitrary icon dots, gradients, glass effects, or duplicated CSS control primitives.
- Prefer structured cards, evidence tables, concise charts, and clear editorial sections.
- Mobile-first responsive behavior; avoid tiny three-column layouts on phones.
- Respect reduced motion and keyboard navigation.

## 5. Page specifications

### 5.1 Home

**Question answered:** What matters on my channel, and what should I do next?

Sections, ordered by decision value:

1. **Welcome / selected channel** — channel name, profile status, active project, and concise Brain status.
2. **Today's focus** — one recommended priority, why it matters, evidence links, confidence, and one primary action.
3. **Channel signals** — a small set of recent verified changes or useful stable signals, with freshness and coverage.
4. **Best opportunity** — one high-value recommendation with a clear path to act.
5. **Continue working** — active projects, content builds, unfinished drafts and recent Brain tasks.
6. **Recent learning** — important creator corrections or outcomes, only when present.

Do not fill empty sections with fabricated sample data. Explain when no evaluation or outcome is waiting. A recommendation must show whether it is evidence-backed, creator-confirmed, or a hypothesis.

### 5.2 Guided Creator Onboarding

Reuse the existing first-run state machine, guided conversation, question registry, evidence packet, profile builder, validation and persistence. PR #373 is merged and already connects the guided conversation to connected-channel first run; this is the baseline to verify and expose.

The experience should:
- Start automatically at first run when eligible and be manually resumable from the workspace.
- Explain what Brain will read and ask for consent before optional comment ingestion.
- Show sync readiness separately from saved permissions.
- Ask a small adaptive opening set, then follow up only where useful.
- Support free text, optional answer chips, skip, back/edit, pause, resume and cross-device recovery.
- Separate creator-provided answers from verified channel evidence.
- Generate an evidence-validated creator profile, confidence/unknowns, and a 3–5 step starter plan.
- Show an initial intelligence report and allow corrections before marking setup complete.
- Defer community-post ingestion unless a supported permissioned producer exists; do not imply it was collected.

The page is not a static 15-question form. The existing 15-question context coverage checklist may remain as a progress/coverage aid, but it must not replace the conversational flow.

### 5.3 Channel Intelligence

Provide navigable sections:
- Channel overview and identity.
- Content pillars and topic clusters.
- Audience and viewer promise.
- Formats and packaging patterns.
- Top performers and repeatable patterns.
- Recent uploads and consistency.
- Performance and analytics trends.
- Evidence coverage and missing inputs.

Every numeric metric includes its date range, source, freshness, and scope. Every inference has a confidence/uncertainty treatment and a way to inspect evidence. Empty data is represented as unavailable or insufficient, never zero unless zero is verified.

### 5.4 Opportunities

Recommendations are grouped by strategic intent, not by internal capability ID.

Each recommendation contains:
- A plain-language title and proposed outcome.
- Why now.
- Supporting evidence and source references.
- Confidence and unresolved assumptions.
- Expected creator effort and review window when supported.
- One clear action (ask Brain, start a project, draft a package, or dismiss).
- Feedback controls: helpful, not useful, inaccurate, save for later.

Synthesize existing capabilities such as analytics diagnosis, top performer mining, audience promise, SEO opportunity, goal coach, daily oracle, anomaly intelligence and niche knowledge. Do not expose the capability registry as the primary product.

No external action or publishing action bypasses existing approval boundaries.

### 5.5 Content Studio

A creator-facing workspace to move from an idea to a canonical ViewTube content artifact.

Primary workflow:
1. Select an opportunity, existing project, or new idea.
2. Confirm the viewer payoff and creative direction.
3. Create or attach a project.
4. Create a ContentBuild.
5. Generate and refine the canonical Video Package.
6. Create Asset Engine variants (script, hook, title, description, tags, thumbnail direction, etc.).
7. Review the Publishing Package and approval requirements.
8. Preserve lineage back to source evidence and creator decisions.

Respect the established system: Project → one ContentBuild → one canonical Video Package → many Asset Engine assets/variants → Publishing Package → YouTube binding → analytics/history.

Do not introduce a competing content data model or store duplicate canonical packages in Brain page state.

### 5.6 Learning & Memory

One coherent review surface with separate subsections:

- Confirmed knowledge and creator preferences.
- Pending learning candidates / evaluation inbox.
- Decisions and corrections.
- Accepted / completed outcomes.
- Declined / corrected outcomes.
- Asset-specific decisions.
- Learning history and lineage.

Clearly label source, scope, confidence, created/updated time, status, and whether a record is durable. Promotion remains governed and explicit. A missing local ledger is not evidence that durable services have no records.

## 6. Settings and advanced administration

Settings is a secondary destination and should use progressive disclosure:

- Brain master gate.
- Personalization.
- Learn from interactions.
- Analytics, project, comments, vault and publisher access.
- External-action approval boundary.
- Creator communication capture (off by default; preserve prerequisite gates).
- De-identified research contribution (off by default).
- Explain that permissions are not data-readiness checks.

Advanced administration contains:
- Capability inventory and availability diagnostics.
- Prompt registry inspection.
- Runtime/model diagnostics.
- Data readiness and producer health.
- Developer and governance tools.

Keep technical inventories out of the creator's main path.

## 7. Data and service integration boundaries

Reuse the current canonical systems and adapters. UI components must not independently reconstruct evidence, resolve prompts, duplicate profile persistence, or bypass permission gates.

Before implementation, map each page section to:
- Existing source service / API.
- Canonical record type.
- Scope key (account, channel, project, video, turn).
- Freshness/readiness contract.
- Permission and consent requirements.
- Existing tests.
- Missing integration, if any.

Preserve exact channel identity checks. Channel-scoped caches, evidence, memory and async responses must be invalidated or rejected when the selected channel changes.

### Existing source areas identified in the repository

- `src/views/AIBrainCommandInterface.tsx` — full Brain conversation/runtime surface.
- `src/views/BrainUserToolbox.tsx` — current Brain destination launcher.
- `src/views/BrainCapabilityWorkspace.tsx` — capability discovery.
- `src/views/BrainKnowledgeMemoryWorkspace.tsx` — knowledge and memory review.
- `src/views/BrainControlsPage.tsx` — user settings and permissions.
- `src/views/BrainCommandCenter.tsx` — command-center / developer-oriented surface.
- `src/components/onboarding/GuidedCreatorConversation.tsx` — guided creator conversation.
- `src/components/onboarding/FirstRunOnboardingHost.tsx` — first-run host.
- `src/components/brain/*` — reusable chat, evidence, context, status and learning components.
- `src/services/brain/*` and `src/services/aiBrain*` — canonical Brain behavior and persistence.

These are an initial source map, not an exhaustive ownership audit.

## 8. Accessibility, responsiveness and quality

Acceptance criteria:
- All navigation and primary actions are keyboard accessible.
- Every form control has a visible or programmatic label.
- Focus is visible and follows logical order.
- Status is not conveyed by color alone.
- Charts have text summaries and accessible labels.
- Mobile layouts work at 320px, 375px, 402px and 430px widths.
- Desktop layouts work at 1280px and 1440px without awkward whitespace or clipped panels.
- Async loading, partial data, empty states, permission denial, stale data and errors are all designed.
- No page claims an action succeeded before the service confirms it.
- No page invents evidence, source freshness, metrics or ingestion status.

## 9. Delivery strategy

Deliver in controlled phases on a feature branch and PRs:

1. **Architecture + reference:** this document, route map, interaction model and standalone HTML reference.
2. **Shared shell + navigation:** route compatibility, responsive shell, global Ask Brain entry point.
3. **Home + onboarding:** daily briefing and accessible, resumable guided creator experience.
4. **Channel Intelligence + Opportunities:** evidence-backed views and recommendation cards.
5. **Content Studio + Learning:** canonical content handoffs and governed learning review.
6. **Settings + advanced:** move technical controls out of primary creator navigation.
7. **Certification:** route tests, focused component tests, state/channel-isolation tests, typecheck, lint, production build, and browser verification.

Each phase must have focused tests before implementation (RED → GREEN → REFACTOR). Use the repository's documented scripts; do not claim local test or browser verification when only GitHub source inspection was possible.

## 10. Explicit non-goals

- Do not rewrite Brain runtime, model gateway, prompt resolver, capability registry, evidence pipeline, account context, or durable stores as part of a UI-only phase.
- Do not remove working controls before an equivalent destination exists.
- Do not create a second onboarding state machine.
- Do not silently enable comments, communications capture, external actions, or research contribution.
- Do not make the UI treat saved permissions as proof of data availability.
- Do not merge directly to the default branch or deploy without explicit authorization.
- Do not modify ViewTubeBUILD production source from this branch; reconcile and port only after the development change is reviewed and its production-only differences are audited.
