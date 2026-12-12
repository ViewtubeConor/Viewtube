# Studio Controls Domain Authority

**Production Date:** 2026-12-08  
**Last Edited:** 2026-12-12  
**Class:** DOMAIN_AUTHORITY  
**Status:** ACTIVE — implementation certification remains evidence-gated  
**Concern:** studio-controls-primitives-tokens-catalog-and-visual-certification  
**Owner:** Studio Controls  
**Registry ID:** DOC-DOMAIN-STUDIO-CONTROLS  
**Last Audited Main SHA:** null  
**Supersedes:** None  
**Related Authorities:** docs/governance/DOCUMENTATION.md; docs/governance/CONVERGENCE.md; docs/governance/TASK_AUTHORITY.md; docs/governance/VERIFICATION.md; docs/architecture/VIEWTUBE_TOOLBOX_UI_MASTER_RESOURCE.md; docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md; docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md; docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md; docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md

## Purpose

This is the bounded domain authority for ViewTube Studio Controls: the reusable control primitives, public APIs, tokens, control-owned CSS, catalog specimens, interaction-state contracts, and their source-level and rendered verification.

Studio Controls is an independent sibling domain under the ViewTube Sovereign Master System. It inherits the Master System's governance; it does not create a second governance, task, evidence, or agent-coordination system.

## Ownership boundary

Studio Controls owns:

- The semantic primitive family, public props/exports, variants, sizes, and interaction states.
- The Studio token contract and control-owned styling, including focus, selected, disabled, hover, motion, and reduced-motion behavior.
- The production-backed Confirmed Primitive Library and its provenance/coverage evidence.
- Studio-specific authoring procedures, audits, tests, and bounded work receipts.

Studio Controls does not own:

- The general Toolbox/SubToolbox shell or Toolbox-wide layout/token authority.
- Studio Hub tool workflows, Brain behavior, Project workflows, Vault behavior, or beta-release readiness.
- Canonical application-wide task lifecycle or status; those remain with Task Authority and the Task Index.
- A separate cross-domain governance or integration framework.

## Canonical implementation and references

| Concern | Canonical source |
|---|---|
| Token definitions | `src/studio-ui/tokens.ts` |
| Core primitives and public props | `src/studio-ui/primitives/StudioControls.tsx` |
| Public exports | `src/studio-ui/index.ts` |
| Control-owned CSS | `src/styles/studio-control-system.css` |
| Authoring procedure | `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md` |
| Historical authoring donor | `docs/Studio-Controls-Authoring-Guide.md` (preserved; non-authoritative) |
| Values/token/style precedence | `docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md` |
| Global defaults and exceptions | `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md` |
| Component Library source of truth | `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md` |
| Domain work instructions and receipts | `docs/ui/studio-work/README.md`, `AGENT_PROMPT.md`, and `receipts/` |
| Canonical steward skill | `.claude/skills/viewtube-studio-design/SKILL.md` |
| Codex skill entry | `.codex/skills/viewtube-studio-design/SKILL.md` (pointer only; edit the canonical Claude skill) |
| Specialist plugin procedures | `docs/plugins/viewtube-studio-design/` (versioned skill snapshot; subordinate to this authority) |
| CSS-focused Grok helper | `.grok/skills/css-ui-system-organizer/SKILL.md` (specialist helper; subordinate to this authority) |
| Work protocol | `docs/ui/studio-work/README.md` and `AGENT_PROMPT.md` |

The authoring guide and global defaults index are subordinate specifications. This domain authority defines ownership and routing; it does not copy their detailed component contracts.

The Studio work workbook is a bounded execution aid. It does not replace canonical Task Index IDs or Task Authority lifecycle state.

## Authoring invariants

1. Extend the existing canonical primitive or variant when semantics match; do not create a look-alike implementation.
2. Production primitives and control styling remain in the canonical Studio source paths above.
3. The Component Library demonstrates production exports; it is not a parallel runtime implementation.
4. Toolbox/SubToolbox compatibility wrappers may remain, but must delegate rather than fork Studio behavior or duplicate control CSS.
5. New and changed controls must preserve documented API, size, accessibility, state, keyboard, and reduced-motion contracts.
6. Do not remove, rename, or archive source material until consumers, provenance, unique contributions, and regression coverage have been reconciled.

## Beta button design exception

`StudioBetaButtonDesignModule` (`src/studio-ui/primitives/StudioBetaButtonDesignModule.tsx`, `src/styles/studio-beta-button-design-module.css`) is a presentation module, not a new control. It renders the canonical Button, Split Button, Square Icon Button and Circle Icon Button at the 44px standard tier inside one opt-in scope, `.vt-studio-beta-button-design`.

Inside that scope only, `src/styles/studio-beta-button-design.css` re-enables shadow and travel:

- Rest: `translate(-3px, -3px)` with a `3px 3px` hard cast of `color-mix(secondary 50%, transparent)` in the button's standard location.
- Hover: `translate(-1.5px, -1.5px)` with a `1.5px 1.5px` cast.
- Press: seated at `0 0` with no cast.
- Transition: `120ms cubic-bezier(.2,.8,.2,1)` on `translate` and `box-shadow`, removed for `prefers-reduced-motion`.

Canonical Studio buttons stay flat: the global flat-shell policy is untouched, and `scripts/audit/studio-beta-button-scope.test.mjs` fails if any other Studio sheet gives a button a shadow or travel, or if a beta rule is not scoped to the beta class. Promoting this design to canonical defaults requires a new user confirmation and a status change on STUDIO-14.

## Verification contract

A control change is not complete merely because source code or a specimen exists.

Required evidence is appropriate to the change and includes:

- Focused primitive and governance tests.
- Relevant Studio audit scripts and regression tests.
- Typecheck and production build.
- Browser verification of default, focus, selected, disabled, responsive, and reduced-motion states when visually relevant.
- An analyzed screenshot or equivalent rendered evidence for visual changes.
- A work receipt that records exact branch/commit, paths, checks, observed result, and remaining gaps.

Use the repository's current Verification authority and the existing Studio work procedure. Do not mark a Task Index item complete without its acceptance evidence.

## Current reconciliation evidence

This authority is being registered from the current integration branch, not certified against production `main`.

- PR #1, **Consolidate beta launch and Studio Controls work**, is open from `fix/studio-controls-regression-recovery-2026-10-31` to `main`. GitHub metadata observed 2026-12-09 reports 1,677 changed files, 8,961 commits, 402,134 additions, 7,890 deletions, and `mergeable=false`. The changed-file listing contains 1,677 paths; 528 match Studio, control, toolbox, beta, or Sovereign governance search terms. This is a search-filter count, not 528 verified unique features.
- The PR description reports a passing build and two focused checks, but also five remaining full-focus-audit failures and no browser/screenshot verification. These are PR-reported results, not tests rerun by this domain-registration change.
- A branch-name search for `studio` returned a broad candidate pool (the prior inventory recorded 563 names). The query intentionally includes Brain, Vault, calendar, test, audit, and other branches that mention Studio; it is not a validated count of Studio Controls source branches or proof that candidates contain unique, unmerged work.
- The Beta Branch Collection currently has file-level overlap with this domain in the Studio defaults index, component-library source of truth, token hierarchy, confirmed primitive catalog and tests, StudioPanelModule, and Studio control CSS. Route each overlapping file to its owning domain and preserve its branch/commit provenance. This is a specific coordination need, not justification for a permanent cross-domain system.

No Studio branch has been merged or deleted by this registration.



The PR #1 Studio/Controls/Toolbox path triage is recorded in [`PR1_STUDIO_SOURCE_DISPOSITION.md`](studio-controls/PR1_STUDIO_SOURCE_DISPOSITION.md) (registry ID `DOC-AUDIT-STUDIO-PR1-PATHS`). It classifies 461 lexical path matches into source families and existing owners; it is not a feature count, import list, or runtime certification.


## Comprehensive system audit — 2026-12-12

The active comprehensive audit is [PR #81](https://github.com/ViewtubeConor/Viewtube/pull/81), branch `audit/studio-controls-system-complete-2026-12-11`, based on `fix/studio-controls-regression-recovery-2026-10-31`.

Scope includes the complete design/export/variant inventory; component, consumer and CSS dependency mapping; catalog/taxonomy source-of-truth boundaries; duplicate and conflicting code/rules; override and specificity analysis; API/state/type integrity; bugs and regressions; accessibility; responsive behavior; performance; test coverage; and justified system reduction.

Committed audit deliverables include:
- Comprehensive audit charter and 20 workstreams.
- Catalog architecture decision and duplication/consolidation register.
- System/dependency map, source-of-truth analysis, CSS cascade/override baseline, and CI defect baseline.
- Reconnected required specimen coverage for the Bar Toggle Tooltip, Tag Editor Box, and Labeled Double Side Toggle.
- Split-field shell transparency repair and Tag Editor Box compound-marker ownership repair with a focused regression test.
- Expanded TypeScript AST/PostCSS registry for declarations, public export-chain resolution, consumers, stylesheet imports, CSS declarations, `!important`, at-rule context, and selector/property collision candidates.
- Removed the duplicate split-badge perimeter from the family stylesheet so StudioSplitShell remains the single perimeter owner.
- Aligned StudioChatComposerDock's action API with its layouts: inline-actions requires the dock action; toolbar-actions can omit it when the composition owns the action inside the field.
- Task Index evidence links on existing task IDs `vt-2657`, `vt-2662`–`vt-2666`, `vt-2680`, `vt-2708`, `vt-2720`, `vt-2847`, and `vt-2855`. Only detail text was changed; no lifecycle/status fields were changed.

**Certification state:** PR #81 is open and unmerged. CI and browser verification remain required. The CSS report's duplicate selector/property rows are investigation candidates, not confirmed computed-style conflicts. No default/production branch changes are claimed. This audit does not close the domain's completion gates.

See:
- `docs/studio/audit/STUDIO_CONTROLS_COMPREHENSIVE_AUDIT.md`
- `docs/studio/audit/CATALOG_ARCHITECTURE_DECISION.md`
- `docs/studio/audit/DUPLICATION_AND_CONSOLIDATION_REGISTER.md`
- `docs/studio/audit/CI_AND_DEFECT_BASELINE_REGISTER.md`

## Completion gates

- [ ] Current canonical source paths and all production consumers reconciled.
- [ ] Studio-related branch and PR sources inventoried with commit-level provenance.
- [ ] Unique features classified and preserved; duplicates and superseded work mapped without silent deletion.
- [ ] PR #1 conflicts and all Studio Controls changes reviewed against the intended base.
- [ ] Five PR-reported focus-audit failures resolved or explicitly dispositioned with evidence.
- [ ] Browser/screenshot verification completed for relevant visual contracts.
- [ ] Authoring guide, global defaults, catalog, skills, and work receipts point to this authority without duplicating it.
- [ ] Task Index and Task Authority records reconciled through their authorized process.

## Master System relationship

This domain is a sibling of every other registered domain. It inherits shared governance directly from the Master Sovereign System. Domain-to-domain integration is not presumed; record only concrete dependencies at the relevant interface, task, or plan when they actually exist.


## User-confirmed visual contract and implementation gap

The current visual contract is the colorful neo-brutalist ViewTube system using the existing VT12 palette and semantic color pairs. For widget surfaces and Studio Controls used within them:

- **No black widget text, strokes, or borders.** Use the active VT12 semantic palette pair for foreground, border, inline stroke, and focus outline. Do not introduce raw black as a default or fallback.
- Resting text inputs use a very light tint of the active widget/pair color with a slightly more saturated palette-colored border and caret.
- Focused text inputs use a white fill, a bright palette-colored outline, a soft outer glow beyond the edge, and a palette-colored cursor/caret. Focus must not shift layout.
- Mobile widget/control surfaces fill the available width; do not shrink established title typography to solve layout problems.
- Any deliberate black treatment requires a separately named, explicitly user-approved exception; legacy documentation or current code is not approval.

**Known implementation gap:** current source snapshots still contain black field borders/text/glyph rules in `src/styles/studio-control-fields.css` and related primitive styles. The documentation and skill updates establish the target contract; they do not claim the runtime migration is complete. Track the source changes, generated token output, catalog specimens, regression tests, and browser screenshots as a separate bounded Studio Controls implementation workstream.

## Branch-level feature preservation

The initial 12-candidate branch inventory is recorded in [`docs/domains/studio-controls/BRANCH_PRESERVATION_MATRIX.md`](studio-controls/BRANCH_PRESERVATION_MATRIX.md) (registry ID `DOC-AUDIT-STUDIO-BRANCH-MATRIX`). A fully paginated `studio` search returned 563 unique names; 12 high-signal branches have been compared against the current recovery base. Three historical candidates are ancestors with no unique commits; four focused/divergent branches contain unique implementation work requiring selective review; broader integration branches contain audit/handoff documents that need owner reconciliation.

The calendar/global-primitive donor includes some explicit black text/stroke/focus changes. Those conflict with the current ViewTube requirement for palette-driven colored outlines and no black widget text/strokes/borders. Such changes must be excluded or adapted, not imported wholesale. The current base already has canonical Resource Split Button and Panel Module primitives, so their old donor implementations must not be reintroduced.


## Preserved Master–Studio donor resources

The historical Master–Studio audit package is preserved and routed through [`docs/domains/studio-controls/DONOR_RESOURCE_INDEX.md`](studio-controls/DONOR_RESOURCE_INDEX.md). It includes the 113-path ledger, capability-home and source audits, calendar/resource-library/analytics/Brain consumer audits, backend/Vault/Brain branch audits, a historical Calendar plan, and the archived Master–Studio handoff. All are registered as `NEEDS_REVIEW` references; none supersedes this domain authority or the owning domain for cross-domain capabilities.


## Current PR #4 lineage check — 2026-12-09

The active domain-registration PR is [#4](https://github.com/ViewtubeConor/viewtube/pull/4), head `agent/sovereign-domain-registration-studio-controls-beta-refresh-2026-12-09`, based on `fix/studio-controls-regression-recovery-2026-10-31`. The comparison snapshot against default-branch head `5dadc3ea068969b86bc8885eaea79b1e1d8a6c1f` was 97 commits ahead / 78 behind, status `diverged`; GitHub reports `mergeable=false`. This is branch drift, not evidence that the domain documentation is wrong. Refresh from the latest base before merge; preserve the existing domain inventory and re-check conflicts. No merge is authorized by this record.
