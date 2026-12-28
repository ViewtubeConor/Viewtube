# Studio Controls design-system foundation — source audit

- Receipt: R-2026-12-28-01
- Status: OPEN
- Tasks: STUDIO-02, STUDIO-55
- Branch/Commit: `docs/studio-controls-design-system-foundation-v1` @ `0c9b83c0a392c275d1ae6900ff3dc619efe7a555`

## Pre-work / scope record

This receipt was added after the first draft commit to record the source audit and reconcile its findings. It is intentionally transparent that the receipt was not present before the initial documentation edits.

Prompt: “Go” — continue the Studio Controls design-system foundation work using the repository's existing documentation, skills, tokens, styles, components, and source references.

Target:
- Inventory the full tracked repository tree and relevant Studio documentation/skills.
- Reconcile the foundation draft against actual Studio tokens, generated CSS, shared focus/split styles and production primitives.
- Preserve existing source authorities and work governance; do not create a parallel token system or task ledger.
- Keep this slice documentation-only.

## Existing authorities and evidence inspected

- `docs/domains/STUDIO_CONTROLS.md`
- `docs/ui/STUDIO_VALUES_TOKENS_STYLES_SETTINGS_HIERARCHY.md`
- `docs/ui/STUDIO_CONTROLS_GLOBAL_DEFAULTS_AND_EXCEPTION_INDEX.md`
- `docs/ui/STUDIO_CONTROLS_AUTHORING_GUIDE.md`
- `docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md`
- `docs/ui/STUDIO_DESIGN_INTELLIGENCE_AND_PRIMITIVE_REGISTRY.md`
- `docs/ui/STUDIO_DESIGN_SYSTEM_REFERENCE_MAP.md`
- `docs/domains/studio-controls/SCILL.md` (path correction: canonical skill is `docs/domains/studio-controls/SKILL.md`)
- `docs/domains/studio-controls/studio-creative-designer.skill`
- `docs/domains/studio-controls/system-dna.md`
- `docs/domains/studio-controls/building-blocks.md`
- `docs/domains/studio-controls/creative-moves.md`
- `docs/domains/studio-controls/variant-protocol.md`
- `docs/domains/studio-controls/output-formats.md`
- `.claude/skills/viewtube-studio-design/SKILL.md`
- `docs/plugins/viewtube-studio-design/skills/viewtube-primitive-engine/SKILL.md`
- `docs/plugins/viewtube-studio-design/skills/viewtube-design-token-inspector/SKILL.md`
- `docs/plugins/viewtube-studio-design/skills/viewtube-component-relationship-explorer/SKILL.md`
- `src/studio-ui/tokens.ts`, `palette.ts`, `StudioControls.tsx`
- `src/styles/studio-control-vars.generated.css`, `studio-control-shared-focus-contract.css`, `studio-control-fields.css`, `studio-split-foundation.css`, `studio-split-icon-section.css`, and the main Studio control stylesheet.

## Repository inventory

Recursive tree:
- Ref: `fix/studio-controls-regression-recovery-2026-10-31`
- Tree SHA: `16e8dc5500a632bf9f2f3a3991cdac4fbfa0ddd`
- 4,514 tracked files total; 904 under `docs/`; recursive response not truncated.
- Scoped inventory: 39 Studio domain files; 87 matching Studio/design/component/primitive/token docs and work records under `docs/ui/`; 51 skill/reference candidates; 105 files under `src/studio-ui/`; 72 Studio stylesheets/tests; 53 Studio Hub/Studio-related component files.

The inventory is complete for tracked paths at that ref. Content review was targeted to the governing documents and source owners above; it does not claim every repository file was opened line-by-line.

## Findings and convergence decisions

1. The implemented token/public type/generated CSS source defines five tiers: Supreme, Standard, Compact, Mini and Micro. The known eight-tier target roster adds Medium, Macro and Titanic. Their order, values and family support remain unspecified; no values were invented.
2. STUDIO-49 records zero tracking as done; the active token and tier entries use `letterSpacing: 0`. The normative defaults index and hierarchy still say `-0.02em`; reconcile those references to the completed zero-tracking decision.
3. The Studio domain authority and STUDIO-55 audit record correct the scope of the no-black rule: it applies to dashboard/widget CSS, not Studio Controls. Preserve black where Studio family contracts intentionally use it. The global-defaults index and hierarchy retain stale overbroad wording that should be corrected.
4. Field fill remains unresolved: current tokens/CSS encode 50% primary rest and 15% primary focus; normative defaults describe a very light rest tint and white focus. No production values were changed.
5. Shared focus tokens/CSS implement a secondary outline at 65% of the tier border width and zero offset. The three-mode outline/glow selector is a target capability, not currently exposed globally. The closed STUDIO-38 receipt records toggles using counter focus behavior (secondary outline, black active text, no added fill, resting fill unchanged).
6. The canonical split icon rail is square (1:1). `splitSwitchRail` is a registered 1.72:1 exception. Split foundation owns shell grid/perimeter/divider placement; split icon-section CSS owns icon rail geometry. Square icon-group selector/cascade history still needs deeper consolidation.
7. The active authoring guide has stale 32px/14px type values; current tokens and defaults index define 38px/24px for Standard/Compact. The Micro row in the defaults index also conflicts with the token source (1.5px/3px vs 1px/2px).

## Files changed

- `docs/ui/STUDIO_CONTROLS_DESIGN_SYSTEM_FOUNDATION.md` — initial foundation plus audit corrections and reconciliation register.
- `docs/registry.json` — registers the foundation as a subordinate DRAFT specification.
- This receipt — audit/work record.

No production tokens, CSS, components, public exports or runtime behavior were changed.

## Verification

- Re-fetched the foundation document and confirmed its key audit sections and tier roster.
- Re-fetched `docs/registry.json` and confirmed the document registry entry.
- No tests, typecheck, build, browser run, computed-style inspection or screenshot capture were performed. This was a documentation-only change; no runtime/visual certification is claimed.

## Remaining

- Confirm the ordered eight-tier ladder and values for Medium, Macro and Titanic.
- Resolve field rest/focus fill values and field foreground behavior.
- Update stale no-black wording in the global-defaults index/hierarchy so it no longer governs Studio Controls.
- Update the active authoring guide's stale size/type and color scope references.
- Reconcile the Micro row and focus-outline value discrepancies in the defaults index.
- Complete the no-loss lineage review of remaining HTML libraries, archived plans, references, specialist skills and donor materials before declaring Studio Creative Designer fully harvested.
- Build the broader Studio Controls Intelligence skill system only after the foundation contracts and source authority are accepted.

## Blocked / at risk

- The GitHub connector cannot run repository scripts, tests, typecheck, build or browser screenshots.
- The three new tier values and field-fill contract cannot be safely invented from the current sources.
- Existing global docs contain contradictory/stale statements; they must be reconciled without silently changing production behavior.

## Exact next action

Obtain the approved ordered eight-tier dimensions and the final field rest/focus behavior, then reconcile the stale normative documents in a separate documentation-only change before implementing any token migration.
