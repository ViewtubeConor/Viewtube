import { readFileSync, existsSync } from "node:fs"
import { resolve } from "node:path"

const read = (path) => {
  const fullPath = resolve(process.cwd(), path)
  if (!existsSync(fullPath)) {
    console.error("Missing file:", path)
    process.exitCode = 1
    return ""
  }
  return readFileSync(fullPath, "utf8")
}

const entry = read("src/styles/studio-control-entry.css")
const splitInput = read("src/styles/studio-control-fields.css")
const splitInputComponent = read("src/studio-ui/primitives/StudioControls.tsx")
const overrides = read("src/styles/studio-control-distill-overrides.css")
const recovery = read("src/styles/studio-control-recovery-overrides.css")
const catalog = read("src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx")
const specimenGrid = read("src/components/studio-hub/ConfirmedSpecimenGrid.tsx")
const libraryAuthority = read("docs/ui/STUDIO_HUB_COMPONENT_LIBRARY_SOURCE_OF_TRUTH.md")
const controls = read("src/studio-ui/primitives/StudioControls.tsx")
const index = read("src/studio-ui/index.ts")
const moduleFile = read("src/components/studio-hub/ConfirmedCatalogModules.tsx")
const catalogStyles = read("src/styles/studio-confirmed-catalog-modules.css")
const brain = read("src/views/AIBrainCommandInterface.tsx")
const fields = read("src/styles/studio-control-fields.css")
const system = read("src/styles/studio-control-system.css")

const checks = [
  ["distill overrides imported after field/parity styles", entry.indexOf('./studio-control-distill-overrides.css') > entry.indexOf('./studio-field-parity.css')],
  ["focused field text is black", fields.includes("color: #000;") && fields.includes("-webkit-text-fill-color: #000;") && system.includes("--vt-field-text-focus: #000;")],
  ["focused field keeps black glyph stroke with black text fill", fields.includes("-webkit-text-stroke-color: #000;") && system.includes("--vt-field-text-stroke-focus: #000;") && fields.includes("-webkit-text-fill-color: #000;")],
  ["focus fill uses primary at 15 percent", system.includes("--vt-field-fill-focus: color-mix(in srgb, white 85%, var(--vt-field-primary) 15%);") && fields.includes("background-color: var(--vt-field-fill-focus,")],
  ["single-line labels clip instead of ellipsis", overrides.includes("text-overflow: clip") && !overrides.includes("text-overflow: ellipsis")],
  ["square icon group uses content width", overrides.includes(".vt-studio-square-icon-button-group") && overrides.includes("width: max-content")],
  ["bar toggle uses 50% primary fill, black active bars, and a 2.5:1 height/width ratio", overrides.includes(".vt-studio-value-toggle__bar") && overrides.includes("--vt-bar-height: var(--vt-studio-control-font-size") && overrides.includes("aspect-ratio: 2 / 5") && overrides.includes("color-mix(in srgb, #fff 50%, var(--vt-studio-control-accent, var(--pair-a, #36e0f6)) 50%)") && overrides.includes('data-active="true"') && overrides.includes("background: #000 !important")],
  ["stacked toggle divider is centered", read("src/styles/studio-side-rail-unify.css").includes(".vt-studio-value-toggle__arrow-stack::after") && read("src/styles/studio-side-rail-unify.css").includes("top: 50%") && read("src/styles/studio-side-rail-unify.css").includes("translateY(-50%)")],
  ["side-toggle rails reuse Side Counter arrow metrics", read("src/styles/studio-side-rail-unify.css").includes(".vt-studio-side-counter__actions,") && read("src/styles/studio-side-rail-unify.css").includes(".vt-studio-value-toggle__arrow-stack") && read("src/styles/studio-side-rail-unify.css").includes("width: var(--vt-studio-control-height, 44px)")],
  ["side-toggle arrow stack has one horizontal divider owner", !read("src/styles/studio-side-rail-unify.css").includes(".vt-studio-value-toggle__arrow + .vt-studio-value-toggle__arrow") && read("src/styles/studio-side-rail-unify.css").includes(".vt-studio-value-toggle__arrow-stack::after")],
  ["split text inputs reuse StudioSplitShell, shared square rails, and the SideTextCounter field contract", splitInputComponent.includes("export const StudioSplitTextInput") && splitInputComponent.includes("export const StudioSplitLeftTextInput") && splitInputComponent.includes("export const StudioSplitRightTextInput") && splitInputComponent.includes("export const StudioDoubleSplitTextInput") && splitInput.includes(".vt-studio-split-text-input input.vt-studio-side-text-counter__input") && splitInput.includes("--vt-field-fill-rest") && splitInput.includes("--vt-field-fill-focus")],
  ["catalog uses canonical StudioTopSplitModule", catalog.includes("StudioTopSplitModule") && controls.includes("StudioTopSplitModule")],
  ["catalog uses canonical StudioSquareIconButtonGroup", catalog.includes("StudioSquareIconButtonGroup") && controls.includes("StudioSquareIconButtonGroup")],
  ["Brain Status Badge has its own production representative row", catalog.includes('data-vt-library-component="StudioBrainStatusBadge"') && catalog.includes('<StudioBrainStatusBadge label="READY" tone="green" appearance="tinted" />')],
  ["Brain feedback uses canonical icon-button group", brain.includes("BrainFeedbackControls") && brain.includes("<StudioSquareIconButtonGroup")],
  ["primitive specimen sections use collapsed disclosures by default and keep counter specimens expanded", catalog.includes('data-vt-confirmed-primitive="true"') && catalog.includes('className="vt-confirmed-primitive-summary"') && catalog.includes("defaultOpen = false") && !/const Family:[\s\S]*?<details[^>]*\bopen\s*=\s*\{true\}/.test(catalog) && ["StudioCounter", "StudioSideCounter", "StudioDoubleSplitSlider", "StudioLeftWordCounter", "StudioDoubleSplitWordCounter", "StudioLeftWordSlider"].every((name) => new RegExp(`<Family\\s+title="${name}[^"]*"\\s+defaultOpen`).test(catalog))],
  ["global defaults is collapsed by default", catalog.includes('data-vt-confirmed-family="defaults"') && !/data-vt-confirmed-family="defaults"[^>]*\bopen=/.test(catalog)],
  ["catalog imports disclosure styles", catalog.includes('import "../../styles/studio-confirmed-catalog-modules.css"') && catalogStyles.includes(".vt-confirmed-primitive-summary")],
  ["module components are exported", moduleFile.includes("ConfirmedFamilyModule") && moduleFile.includes("ConfirmedPrimitiveModule") && index.includes("ConfirmedDefaultsModule")],
  ["all six requested family groups are declared", [
    "Text Fields", "Buttons & Badges", "Dropdowns", "Controls",
    "Modules & Frames", "Compositions",
  ].every((family) => catalog.includes(`"${family}"`)) && !catalog.includes('"Counters & Sliders"') && catalog.includes("CONFIRMED_CATALOG_FAMILIES")],
  ["global defaults render before the six family groups", catalog.indexOf("{defaults}") >= 0 && catalog.indexOf("{defaults}") < catalog.indexOf("vt-confirmed-family-grid")],
  ["unknown catalog families fail closed instead of falling back to Compositions", catalog.includes("Unclassified family") && catalog.includes("Add an explicit category rule")],
  ["dropdown menus and value controls are classified by their owning family", /Dropdown/.test(catalog) && /StudioCounter[\s\S]*return "Controls"/.test(catalog) && /StudioDoubleSplitSlider[\s\S]*return "Controls"/.test(catalog)],

  ["retired CLEAN COMPOSITION specimen is absent from confirmed catalog", !/CLEAN COMPOSITION|Confirmed Specimen Grid\s*[·-]\s*Layout Contract/i.test(catalog)],
  ["side text counter has exactly one standard representative", (catalog.match(/data-vt-library-component="StudioSideTextCounter"/g) ?? []).length === 1],
  ["all four SideTextCounter-based split text inputs have one Standard representative each", ["StudioSplitTextInput", "StudioSplitLeftTextInput", "StudioSplitRightTextInput", "StudioDoubleSplitTextInput"].every((name) => catalog.includes('data-vt-library-component="' + name + '" '))],
  ["specimen grid supports the complete five-tier global size vocabulary", specimenGrid.includes('export type SpecimenTier = "supreme" | "standard" | "compact" | "mini" | "micro"') && specimenGrid.includes('const SPECIMEN_TIERS = ["supreme", "standard", "compact", "mini", "micro"] as const')],
  ["confirmed library owns canonical production representatives while legacy tracks remain comparison-only", libraryAuthority.includes("The **Confirmed Primitive Library**") && libraryAuthority.includes("not evidence that a control is part of the public API") && libraryAuthority.includes("must not silently override the Confirmed catalog's ownership")],
]

const requiredP0 = [
  "StudioTextInput", "StudioTextArea", "StudioTextBox", "StudioButton", "StudioSideTextCounter", "StudioSideTextCounterIcon", "StudioSplitTextInput", "StudioSplitLeftTextInput", "StudioSplitRightTextInput", "StudioDoubleSplitTextInput",
  "StudioActionButton", "StudioSquareIconButtonGroup", "StudioTopSplitModule", "StudioCollapsingTwoLineModule",
  "StudioUploadFrame", "StudioDropdown", "StudioLegendMultiDropdown", "StudioSplitLeftDropdown", "StudioSplitTextInput", "StudioSplitLeftTextInput", "StudioSplitRightTextInput", "StudioDoubleSplitTextInput",
  "StudioSwitch", "StudioChoice", "StudioRadio", "StudioCheckbox", "StudioXCheckbox", "StudioSplitRightButton",
  "StudioWordToggle", "StudioArrowToggle", "StudioSideToggle", "StudioDoubleSideToggle",
  "StudioBarToggle", "StudioSplitAccordion", "StudioPublishingCard", "StudioBrainStatusBadge",
  "StudioCounter", "StudioSideCounter", "StudioLeftCounter", "StudioDoubleSplitSlider", "StudioSpectrumTag", "StudioCloseableBadge", "StudioTagEditor", "StudioCalendarEventChip", "StudioCalendarMediaRail",
]
const missingP0 = requiredP0.filter((name) => !catalog.includes(name))
checks.push(["P0 canonical specimen coverage", missingP0.length === 0])

let failed = false
for (const [label, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"} ${label}`)
  if (!ok) failed = true
}
if (missingP0.length) console.error("Missing P0 specimens:", missingP0.join(", "))
if (failed) process.exit(1)
console.log("Static wiring checks passed. Six-family grouping and browser verification remain release gates.")
