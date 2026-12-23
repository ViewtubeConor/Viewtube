# Brain Home + Chat Interface — Design and Implementation Plan

**Status:** Design exploration plan; implementation not started  
**Date:** 2026-12-23  
**Repository:** `ViewtubeConor/Viewtube`  
**Base branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Plan branch:** `docs/brain-home-chat-design-plan-2026-12-23`

## 1. Goal

Rebuild the entire user-facing AI Brain frontend as one coherent, creator-facing workspace. This is not a navigation layer that links to old Brain pages, and it is not a wrapper that embeds the old pages. The new frontend replaces the old Brain UI while reusing the existing Brain runtime, services, registries, evidence, context, conversation persistence, and governed learning systems.

The first deliverable is a visual design decision: five full-page home/chat layout directions, built as a standalone interactive HTML prototype using the Studio Controls visual contract. The prototype is exploratory and must not be mistaken for production implementation.

## 2. Current source facts and constraints

### Existing Brain frontend building blocks

The current default branch contains `src/components/brain/BrainChatPrimitives.tsx`. Its existing exports include:

- `BrainChatStatusBadge`
- `BrainChatMessageShell`
- `BrainResponseLayout`
- `BrainResponseSectionHeader`
- `BrainChatActionButtonGroup`
- `BrainPromptLibraryItem`
- `BrainComposerAccessoryRow`
- `ChatConversationViewport`
- `BrainComposerShell`

These are existing partial foundations, not proof that the complete new experience already exists. Inspect their current styles, imports, callers and tests before deciding which are retained, adapted, or retired.

The historical Brain overhaul plan identifies existing runtime and UI owners including the primary Brain interface, BrainRuntime, conversation storage, context snapshots, capability registry/browser, evidence drawer, context rail, runtime panel, answer modules, prompt registry, and Studio Controls. Reconfirm each exact current owner and API on the implementation branch before wiring the new frontend. Do not create a second runtime, evidence schema, memory store, prompt resolver, capability registry, analytics engine, or conversation store.

### Studio Controls authority

Use these source references in this order:

1. `docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md`
2. `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md`
3. `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md`
4. `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md`
5. Current production tokens, primitives, public exports, and styles:
   - `src/studio-ui/tokens.ts`
   - `src/studio-ui/primitives/StudioControls.tsx`
   - `src/studio-ui/index.ts`
   - `src/styles/studio-control-system.css`

Important current visual override: VT12 semantic palette pairs own control text/glyphs, borders, strokes and focus outlines. Do not use black widget text, strokes, or borders. Resting fields use a very light active-pair tint with a more saturated colored border and colored caret. Focused fields use white fill, bright palette-colored outline, soft outer glow, and colored caret. Flat shells have no shadow, lift, translation, or geometry movement by default.

The canonical size vocabulary is Supreme 60px, Standard 44px, Compact 28px, Mini 20px, Micro 12px. Global Studio controls use Inter, weight 1000, uppercase labels, and the established pair variables. Full-row width is the default. Internal split gaps are zero; 4px is an external spacing unit. Respect family-specific supported sizes and exceptions.

The standalone prototype may approximate the palette with representative color pairs for visual exploration, but must label itself as a concept. Production values must be read from live tokens and styles; do not promote prototype hex values to source-of-truth tokens.

## 3. Product and interaction principles

- New frontend replaces old Brain pages; do not link users into old Brain page routes or embed old page components as the new page architecture.
- Existing backend and domain services remain canonical.
- One conversation transcript owns vertical scrolling. The page shell uses a three-row structure: header, minmax conversation viewport, composer.
- Composer remains anchored at the bottom and stays usable with the mobile keyboard and safe-area insets.
- Navigation is compact, collapsible, or hidden until requested. It must not consume a permanently oversized column.
- At narrow widths, use a single-column conversation and accessible sheet/drawer for secondary navigation or inspectors. Never squeeze desktop columns into a narrow left rail of tiny content.
- User and Brain turns are clearly differentiated by full-width colored metadata dividers/modules, with badges and real metadata where available.
- Distinguish context available, context selected for a turn, and evidence actually used in an answer.
- Distinguish missing, stale, blocked, not queried, and queried-with-no-results.
- Execution labels such as requested, running, completed, saved, approved, and published must map to real runtime states and receipts.
- No decorative or dead controls. Every control in production must call an existing, verified action.
- Keyboard access, visible focus, reduced motion, screen-reader labels/status announcements, long content, zoom, mobile orientation, and responsive widths are part of acceptance.

## 4. Five full-page design directions

The standalone HTML explorer should present five complete page concepts, switchable without reloading:

### Concept 1 — Studio Desk
A persistent but compact left navigation rail, a broad central conversation, and a fixed composer. The primary mode for creators who move between chat, capability discovery, knowledge, prompts, and evidence. The nav should collapse at medium widths and become an overlay on mobile.

### Concept 2 — Context Dock
Conversation-first layout with an optional right-side context dock. The dock shows active channel/project, context availability, context used in the current answer, evidence sources, and Brain status. It collapses entirely on mobile and must not steal transcript width.

### Concept 3 — Signal Rail
A narrow icon-only navigation rail, wide chat surface, and evidence/provenance inspector. Designed for frequent users who need access to source traceability and execution status without a permanently open full navigation list.

### Concept 4 — Launchpad
A creator-facing home with a useful greeting, four or fewer high-value task launchers, recent work, and then the ongoing conversation. It must not become a generic analytics dashboard or an unnecessary card grid. The launchers must be registry-backed and only expose real capabilities.

### Concept 5 — Focus Thread
A full-width, centered reading surface. Navigation is reduced to a compact top-level menu and appears only when requested. The message stream has strong user/Brain divider modules; the composer is pinned to the viewport bottom. Designed for deep conversation and mobile-first use.

The five directions must differ in information architecture and spatial composition, not merely color changes or alternate card skins.

## 5. Conversation and message composition

Design and then verify a consistent message grammar:

- User turn: full-width role divider with identity, time, and optional scope/context badges; body below.
- Brain turn: full-width role divider with status, time, model/provider only when genuinely exposed, evidence count, and confidence only when defined by the evidence contract.
- Response body: prose and typed structured modules, not a single unstructured markdown blob.
- Response actions: copy, save, retry/regenerate, inspect evidence, show context used, create follow-up/task, and feedback only where a verified API exists.
- Tool activity: explicit queued/running/completed/failed/blocked states based on actual tool receipts.
- Evidence: inline badge and expandable evidence/provenance path with stable source references.
- Structured answers: tables, charts, comparison cards, and mini visuals must preserve units, scope, time window, source, null-vs-zero, and missingness.

## 6. Composer design

The composer is a first-class Studio composition, not a plain browser textarea with arbitrary decoration.

Required anatomy:
- Studio TextArea-based multiline input, with floating-label treatment only if the canonical field primitive supports it.
- Fixed bottom dock with safe-area handling.
- Compact accessory row for attachment, prompt selection, context scope, capability/tool selection, and evidence controls when supported.
- Send/stop state based on real runtime lifecycle.
- IME-safe Enter-to-send behavior; Shift+Enter inserts a newline.
- Mobile keyboard behavior and focus retention.
- No duplicate scroll container; transcript scrolls independently of the composer.

## 7. Brain-specific compositions to audit before building

The Brain redesign documentation names the following candidate compositions. They are candidates, not permission to create duplicate implementations:

1. `BrainMessageSurface` — message layout, streaming, error, partial, structured content, and response actions.
2. `BrainEvidenceBadge` — evidence/confidence indicator backed by canonical Studio badges and real evidence metadata.
3. `BrainMiniVisual` — compact metric trend/comparison using canonical analytics payloads.
4. `BrainEvidenceDiagram` — source-to-signal-to-analysis-to-claim provenance path.
5. `BrainCapabilityLauncher` — capability entry point backed by the capability registry.
6. `BrainPromptStudio` — prompt-family discovery and selection backed by the prompt registry.
7. `BrainContextEvidencePanel` — available/selected/used context and evidence visibility.
8. `BrainExecutionTimeline` — creator-friendly execution trace based on actual runtime receipts.
9. `BrainAutonomyControls` — governed controls only where current policy/storage/writer owners support them.
10. `BrainOutcomeLearningCard` — outcome feedback and learning status based on canonical learning records.

Before creating any of these, inspect the existing Brain components and Studio composition catalog. Classify each as implemented, partial, absent, retired, or blocked by missing backend capability. Reuse and extend the narrowest canonical owner. Do not create an item merely because the plan names it.

## 8. Implementation phases after design approval

0. **Source and behavior audit** — map current routes, page owners, Brain services, state transitions, component imports, tokens, tests, and all navigation destinations. Record which old frontend elements are replaced and which backend owners remain.
1. **Shell and navigation** — build the new page shell, compact nav, responsive drawer, header, and route-level replacement.
2. **Conversation renderer** — user/Brain turns, full-width colored dividers, status metadata, structured response modules, streaming/partial/error states.
3. **Composer** — Studio TextArea and accessories, pinned dock, keyboard/IME behavior, mobile safe area, cancellation/retry only when supported.
4. **Service integration** — connect to existing conversation/runtime/context/capability/prompt/evidence APIs. No parallel domain stores.
5. **Trust and activity surfaces** — evidence, context-used, capability activity, receipts, provenance, and governed learning.
6. **Responsive and accessibility certification** — desktop, tablet, mobile portrait/landscape, zoom, keyboard-only, focus, screen-reader semantics, reduced motion.
7. **Visual verification and reconciliation** — compare screenshots to Studio Controls source contracts; remove duplicate/legacy CSS; run focused tests, typecheck, production build, and relevant CI.

## 9. Acceptance criteria

- Five full-page layout directions can be reviewed independently in a standalone HTML prototype.
- Final chosen direction is approved before production implementation.
- Production controls use canonical Studio primitives and tokens; no local lookalike button/input/dropdown systems.
- No black control/widget text, strokes, or borders.
- No dark-mode-first visual direction; default exploration is a bright, light Studio surface.
- The transcript is the only primary vertical scroll owner.
- Composer remains pinned and usable at all tested viewport sizes.
- Navigation can collapse and does not create a permanent narrow content column.
- User and Brain turns are visually distinct through colored full-width metadata modules.
- All evidence, confidence, tool, and execution metadata is sourced from canonical services.
- No old Brain page is embedded or linked as a substitute for the rebuilt frontend.
- All visible actions are functional and connected to verified APIs.
- Tests, typecheck, build, and browser screenshots are recorded before a production PR is considered complete.

## 10. Explicit exclusions

- No backend/runtime rewrite.
- No second conversation store, memory store, prompt resolver, capability registry, or evidence schema.
- No independent Echo UI or Lumen UI theme layered over Studio Controls. Those tools may inform interaction/design critique only; Studio Controls remains the visual authority.
- No dark dashboard as the default.
- No new Studio primitive without searching the production exports and Confirmed Primitive Library first.
- No claim that a mockup is production-ready or that a backend feature exists merely because the mockup displays it.

## 11. Sources inspected

- `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md`
- `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md`
- `docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md`
- `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md`
- `docs/brain/AI_BRAIN_TOOLBOX_CHAT_REDESIGN_AND_IMPLEMENTATION_PLAN_2026-10-19.md`
- `src/components/brain/BrainChatPrimitives.tsx`
- `src/studio-ui/tokens.ts`
- `docs/studio/component-library/library.html`

**Important:** Documentation is a design and process authority, not proof that every current runtime implementation already conforms. Production source and rendered browser evidence must be checked during implementation.
