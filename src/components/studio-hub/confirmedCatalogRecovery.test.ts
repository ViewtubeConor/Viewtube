import { describe, expect, it } from "vitest"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import {
  CONFIRMED_CATALOG_MODULE_INVENTORY,
  CONFIRMED_CATALOG_REQUIRED_EXPORTS,
  classifyConfirmedCatalogTitle,
} from "./confirmedCatalogTaxonomy"

const catalogSource = readFileSync(resolve(process.cwd(), "src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx"), "utf8")

describe("Confirmed Primitive Library recovery", () => {
  it("registers restored public primitives in the canonical inventory", () => {
    const expected = [
      "StudioSideTextCounter", "StudioSideTextCounterIcon", "StudioInlineStepper", "StudioSplitStepper",
      "StudioPanelAccordion", "StudioSpectrumIcon", "StudioIconBadge", "StudioMetricIcon",
      "StudioAccentRailModule", "StudioIconTitleModule", "StudioVideoModule", "StudioVideoSelector", "StudioVideoCatalogDropdown", "StudioTagInputEditor",
      "StudioDataVisualModule", "StudioTooltip", "StudioPopover", "StudioModal", "StudioDrawer", "StudioAlert", "StudioToastStack", "StudioVideoStandIn",
      "StudioResponseMetaRow", "StudioChatResponseShell", "StudioCalendarMultiDayBar", "StudioCalendarThumbnailEventChip",
    ]
    for (const name of expected) expect(CONFIRMED_CATALOG_REQUIRED_EXPORTS).toContain(name)
  })

  it("classifies every restored family under its canonical category", () => {
    expect(classifyConfirmedCatalogTitle("StudioSideTextCounter · Editable Text + Numeric Stepper · Five Sizes")).toBe("split-text-fields")
    expect(classifyConfirmedCatalogTitle("StudioSideTextCounterIcon · Editable Text + Single Icon Rail · Five Sizes")).toBe("split-text-fields")
    expect(classifyConfirmedCatalogTitle("Studio Numeric Steppers · Inline + Split")).toBe("steppers-sliders")
    expect(classifyConfirmedCatalogTitle("Panel Accordion · StudioPanelAccordion · Standard + Compact")).toBe("accordions-layout")
    expect(classifyConfirmedCatalogTitle("Chat Response Shell + Response Metadata Row")).toBe("chat-meta")
    expect(classifyConfirmedCatalogTitle("Calendar Event Chips + Multi-day Bars + Thumbnail Events")).toBe("calendar")
    expect(classifyConfirmedCatalogTitle("Studio Spectrum + Metric Icons · Semantic Icon System")).toBe("tags-status")
    expect(classifyConfirmedCatalogTitle("Accent Rail + Icon Title Information Modules")).toBe("modules-frames")
    expect(classifyConfirmedCatalogTitle("Studio Video Module · Thumbnail + Text Anatomy")).toBe("modules-frames")
    expect(classifyConfirmedCatalogTitle("Studio Video Selector · Searchable Split-left Menu")).toBe("dropdowns")
  })

  it("keeps the restored representatives and family specimens in the active nested catalog", () => {
    for (const name of [
      "StudioSideTextCounter", "StudioSideTextCounterIcon", "StudioInlineStepper", "StudioSplitStepper",
      "StudioPanelAccordion", "StudioSpectrumIcon", "StudioMetricIcon", "StudioAccentRailModule",
      "StudioIconTitleModule", "StudioVideoModule", "StudioVideoSelector", "StudioVideoCatalogDropdown", "StudioTagInputEditor",
    "StudioDataVisualModule", "StudioResponseMetaRow",
      "StudioChatResponseShell", "StudioCalendarMultiDayBar", "StudioCalendarThumbnailEventChip",
    ]) {
      expect(catalogSource).toContain(name)
    }
    expect(CONFIRMED_CATALOG_MODULE_INVENTORY.some(item => item.title.includes("Studio Numeric Steppers"))).toBe(true)
  })


  it("imports every icon used by restored catalog specimens", () => {
    const lucideImport = catalogSource.match(/import\\s*\\{([^}]+)\\}\\s*from\\s*["']lucide-react["']/)
    expect(lucideImport?.[1].split(",").map((name) => name.trim())).toContain("Search")
  })

  it("registers the split text input families under split-text-fields", () => {
    const splitInputs = CONFIRMED_CATALOG_MODULE_INVENTORY.filter(item => /Studio(?:Double)?Split(?:Left|Right)?TextInput/.test(item.title))
    expect(splitInputs.length).toBeGreaterThanOrEqual(4)
    for (const item of splitInputs) expect(item.family).toBe("split-text-fields")
  })

  it("classifies wrapper-component families that carry no title prop", () => {
    for (const name of [
      "ConfirmedStudioSideTextCounterFamily", "ConfirmedStudioSideTextCounterIconFamily", "ConfirmedStudioSplitTextInputFamily",
      "ConfirmedStudioSplitLeftTextInputFamily", "ConfirmedStudioSplitRightTextInputFamily", "ConfirmedStudioDoubleSplitTextInputFamily",
    ]) expect(classifyConfirmedCatalogTitle("", name), name).toBe("split-text-fields")
  })

  it("sorts every catalog family title and keeps the inventory one-to-one with the catalog", () => {
    const titles = [...catalogSource.matchAll(/<Family\s+(?:[^>]*?\s)?title="([^"]+)"/g)].map(match => match[1])
    for (const title of titles) expect(classifyConfirmedCatalogTitle(title), title).not.toBe("unsorted")
    expect(CONFIRMED_CATALOG_MODULE_INVENTORY.map(item => item.title).sort()).toEqual([...new Set(titles)].sort())
  })

  it("keeps the inventory aligned with the classifier and the representatives complete", () => {
    for (const item of CONFIRMED_CATALOG_MODULE_INVENTORY) expect(classifyConfirmedCatalogTitle(item.title), item.title).toBe(item.family)
    const start = catalogSource.indexOf('data-vt-confirmed-representatives="true"')
    const representatives = catalogSource.slice(start, catalogSource.indexOf("</Family>", start))
    for (const name of CONFIRMED_CATALOG_REQUIRED_EXPORTS) expect(representatives, name).toContain(`data-vt-library-component="${name}"`)
  })
})
