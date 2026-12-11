import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { CONFIRMED_COUNTER_SPECIMENS, ConfirmedCounterSpecimen } from "./confirmedCounterSpecimens"
import { StudioHubConfirmedPrimitiveCatalog } from "./StudioHubConfirmedPrimitiveCatalog"

describe("confirmed counter specimen source", () => {
  it("defines the canonical five size tiers, three layouts, and bounded numeric contract", () => {
    expect(CONFIRMED_COUNTER_SPECIMENS.sizes).toEqual(["supreme", "standard", "compact", "mini", "micro"])
    expect(CONFIRMED_COUNTER_SPECIMENS.layouts).toEqual(["left", "right", "double"])
    expect(CONFIRMED_COUNTER_SPECIMENS.min).toBe(0)
    expect(CONFIRMED_COUNTER_SPECIMENS.max).toBe(100)
    expect(CONFIRMED_COUNTER_SPECIMENS.step).toBe(1)
    expect(CONFIRMED_COUNTER_SPECIMENS.nonDefaultSettings.length).toBeGreaterThan(0)
    expect(CONFIRMED_COUNTER_SPECIMENS.provenance.tsx).toBe("src/studio-ui/primitives/StudioControls.tsx")
  })

  it.each(["left", "right", "double"] as const)("renders the %s layout through the shared production counter", (layout) => {
    const markup = renderToStaticMarkup(
      <ConfirmedCounterSpecimen
        layout={layout}
        size="standard"
        value={24}
        onValueChange={() => {}}
        min={0}
        max={100}
        ariaLabel={layout + " counter specimen"}
      />,
    )
    expect(markup).toContain('data-vt-library-component="StudioCounter"')
    expect(markup).toContain('data-vt-counter-layout="' + layout + '"')
    expect(markup).toContain('data-variant="' + layout + '"')
    expect(markup).toContain('data-size="standard"')
  })
})

describe("confirmed catalog counter reuse", () => {
  it("uses the shared specimen renderer for representatives and all 15 family specimens", () => {
    const source = readFileSync(resolve(process.cwd(), "src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx"), "utf8")
    const catalog = renderToStaticMarkup(<StudioHubConfirmedPrimitiveCatalog />)
    expect(source).not.toMatch(/<StudioCounter\b/)
    expect(source.match(/<ConfirmedCounterSpecimen\b/g)).toHaveLength(21)
    expect(catalog.match(/data-vt-library-component="StudioCounter"/g)).toHaveLength(21)
  })
})
