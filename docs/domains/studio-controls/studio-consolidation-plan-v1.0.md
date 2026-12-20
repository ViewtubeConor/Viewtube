# Studio Controls Consolidation — Implementation Plan v1.0

**Status:** Locked for execution. Supersedes v0.2 and the v0.1 taxonomy plan.
**Basis:** `fix/studio-controls-regression-recovery-2026-10-31` (analysis `fcc0d90`, tip `18d97097a`).
**Evidence boundary:** planning from the supplied documents. Nothing here has been run against the branch. Phase 0 produces the first measured baseline.

---

## 1. Goal

Reduce the Studio Control System to the fewest import sources, each exporting styles, settings and designs to the most components. The Confirmed Primitive Library (CPL) becomes a certification surface generated from one registry, and a standalone HTML component library grows alongside the work so every design is visible and approved before code is deleted.

## 2. Locked decisions

| # | Decision |
|---|---|
| D1 | `StudioSplitButton` absorbs `StudioButton`: one component, `split: "none" \| "left" \| "right" \| "double"`. `StudioButton`, `StudioSplitLeftButton` and `StudioDoubleSplitButton` are deleted. |
| D2 | No compatibility facade and no deprecated aliases. The barrel exports registry entries directly. A one-shot codemod migrates consumers and a hard grep audit proves nothing is left. |
| D3 | Skins are `solid`, `color-swap`, `black`, `white` in both code and UI. The `black-indicator` / `white-indicator` keys are renamed. |
| D4 | Word, arrow, side, vertical and bar toggle families are not binary controls. They stay, as ordinary registry entries on the split shell. |
| D5 | Tri-state switch (`TripleStateSwitch`) removed for now. |
| D6 | `StudioTextBox` removed (consumers move to `StudioTextInput`). `StudioTagEditorBox` gets no catalog module for now. |
| D7 | `StudioSplitLeftBadgeSwitch` is renamed `StudioSplitBadgeSwitch` (`side` prop), kind compound, rehomed to `compounds/`. |
| D8 | Right-split overflow mirrors left. Double split has three zones (left cell, center content, right cell); text aligns to the center divider with margin tokens. |
| D9 | Kind is a per-version field on a registry entry. Kind purity is not an enforcement goal; audits only require that every entry declares one. |

Earlier rules that conflict with these (v0.1 alias allowance, the audit's facade recommendation, one-kind-per-record) no longer apply.

## 3. Architecture: four sources

| Source | Owns |
|---|---|
| `tokens.ts` → generated vars | Size tiers (supreme 60, standard 44, compact 28, mini 20, micro 12), fills, focus, motion, skin colors, divider and margin tokens. Already exists; keep. |
| One layered stylesheet | `@layer studio.tokens, base, family, corrections`, driven by `data-split`, `data-size`, `data-skin`, `data-state`. Replaces the 27 ordered imports. |
| `StudioFace` + `StudioSplitShell` | One face for skin/state/size. One shell for split axis, dividers, mirroring, divider alignment, overflow→two-line. |
| `defineStudio()` registry | One entry per control: anatomy, slots, defaults, per-version kind, specimens. Generates the barrel, catalog, inventory and audits. |

Naming: `Studio[Split|DoubleSplit]<Base>`; `side` selects left/right; `variant` selects design variants such as `play-pause`. `StudioSplitModule` renders none/left/right/double.

## 4. Binary Controls contract

Five forms, four skins, twenty specimens: Switch round (4), Switch rect (4), Checkbox check (4), X Checkbox (4), Radio (4). Split 8 switch / 8 checkbox / 4 radio. Canonical components: `StudioSwitch(shape)`, `StudioCheckbox`, `StudioXCheckbox`, `StudioRadio`, all on the `StudioChoice` face. One `Binary Controls` module in the Controls group. All other switch/checkbox/radio implementations are deleted (explicit name list, not a pattern match, so D4 toggles are untouched). Size tiers remain unless separately limited.

## 5. Phases

Each phase lands as small PRs on feature branches and ends with a **Library checkpoint**: the standalone HTML library is updated, reviewed and its stage marked complete before the next phase begins.

### Phase 0 — Baseline
- Run `typecheck`, `confirmedCatalogRecovery.test`, `build`; record `test:studio-controls` and `lint:runtime` results as the baseline.
- Capture responsive CPL screenshots including open dropdown and selector panels.
- Split the ~40-command `test:studio-controls` chain into targets: `css`, `split`, `fields`, `catalog`, `tokens`, `binary`.
- Write the STUDIO-07 successor decision record (that task was closed with empty notes).
- **Library checkpoint L0:** library skeleton with tokens, tiers and the six-kind table.

### Phase 1 — Registry and audits (additive)
- Build `defineStudio()` and per-version `kind` + `kindEvidence`.
- Resolve classification by exact registry record before any regex fallback.
- Replace hand-kept counts with an AST-based extractor.
- Add the token-parity test (derived size values equal base values).
- Add the grep audit for removal targets in report-only mode and produce the consumer inventory.
- **L1:** registry panel and live audit panel in the library.

### Phase 2 — CSS foundation
- Introduce the `@layer` order; remove the duplicate corrections import from the barrel.
- Merge the 111 duplicate selectors in `studio-control-system.css`.
- Retire correction sheets oldest-first, deleting each only with browser evidence.
- Narrow catalog CSS so specimens render production styling.
- Convert one family at a time to `data-*` styling.
- **L2:** library styling switches to the same attribute contract.

### Phase 3 — Shell, face and replacements (additive)
- `StudioSplitShell` with `split: none/left/right/double`, divider alignment default, overflow→two-line as opt-in (CSS-first detection).
- `StudioSplitButton` (including `variant="play-pause"`), double-split internal layout, `StudioSplitModule`, `StudioSplitWordCounter` / `StudioDoubleSplitWordCounter`.
- Binary Controls module and shared four-skin renderer.
- Representatives and modules render from one specimen definition; a test fails on prop divergence.
- **L3:** all split versions and the 20 binary specimens approved in the library.

### Phase 4 — Migrate consumers
- Codemod: `StudioButton`, `StudioSplitLeftButton`, `StudioDoubleSplitButton`, Action Button, `StudioPlayPauseButton`, `ResourceLibrarySplitButton` → `StudioSplitButton`.
- `StudioInput` / `Studioarea` / `StudioTextBox` → `StudioTextInput` / `StudioTextArea`.
- SubToolbox switch/radio/checkbox, `TokyoPopSwitch`, `BrainSettingsSwitch`, `TripleStateSwitch`, compat aliases → canonical four.
- Checkbox Card moves to `StudioCheckbox`; Badge Switch renamed per D7.
- Before removing SubToolbox primitives, move the shared token module so `tokens.ts` no longer imports from the subtoolbox folder.
- **L4:** compounds and compositions (Checkbox Card, Badge Switch, Video Catalog Dropdown, Interactive Checklist) shown in the library on registry entries.

### Phase 5 — Overflow rule, elements, coverage
- Enable overflow→two-line across single-row primitives with per-family screenshot diffs.
- Reclassify elements into an Elements module; direct section holds only public design exports.
- Add modules for `StudioNumberInput`, `StudioTwoLineInterModule`, `StudioBrainStatusIndicator`; make `StudioSplitAccordion` and `StudioMultiSectionModule` render the production primitive; resolve `StudioSimpleDropdown` ownership.
- **L5:** overflow demos and the Elements module in the library.

### Phase 6 — Deletions
- Delete every removal target, the two-line primitives, `StudioCounterSideToggleDesign.tsx` and CSS, retired binary modules, lowercase-word aliases (`Studiotoggle`, `Studioswitch`, `Studioradio`, `Studiocheck`, `Studioxbox`).
- Grep audit becomes a hard failure, including dynamic imports and CSS class names.
- **L6:** library shows only surviving designs; removed designs listed in a "Retired" panel.

### Phase 7 — Enforcement and docs
- Tests: exactly one Binary Controls module; 20 specimens (8/8/4); shape, mark and skin audits; retired-module absence; every entry declares a kind; every split family exports single and double versions; every public `Studio*` export has a direct representative.
- Update the master resource doc, the taxonomy plan, and the component inventory (add Compounds; retitle split families).
- **L7:** library regenerated from the registry and frozen as the certification reference.

## 6. Standalone component library

A single self-contained HTML file with no external dependencies.
- **Now (L0 draft):** token tiers, split button in four versions, play-pause variant, double-split zones, overflow behavior, split counters and module header, the 20 binary specimens, Badge Switch compound, six-kind table, registry panel and live audits.
- **As we go:** each phase checkpoint replaces hand-written specimens with registry output until the file is generated.
- Colors, tier heights, strokes and radii are placeholders to be replaced by the generated token values in L2.

## 7. Risks

- Registry escape hatches: allow a `render` override, cap their number with a test.
- Global rules (overflow, divider alignment) touch every family: gate with screenshots.
- `data-*` styling loses to old overrides until Phase 2 removes them.
- Hand-kept counts drift (68 vs 65 records, 99 vs 103 exports in earlier analyses): re-measure before using as acceptance criteria.
- No compat layer means a missed consumer fails the build: the codemod and grep audit are the safety net.
- Keep open PRs few; each preview branch provisions a database branch with a plan cap.
