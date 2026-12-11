import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { CONFIRMED_LEFT_WORD_COUNTER_SPECIMENS, ConfirmedLeftWordCounterSpecimen } from "./confirmedLeftWordCounterSpecimens"
import { StudioHubConfirmedPrimitiveCatalog } from "./StudioHubConfirmedPrimitiveCatalog"

describe("confirmed left word-counter specimen source", () => {
  it("defines the canonical four-state cycle and all five Studio size tiers", () => {
    expect(CONFIRMED_LEFT_WORD_COUNTER_SPECIMENS.sizes).toEqual(["supreme", "standard", "compact", "mini", "micro"])
    expect(CONFIRMED_LEFT_WORD_COUNTER_SPECIMENS.states).toEqual([
      { value: 1, label: "ONE · PRIMARY" },
      { value: 2, label: "TWO · SECONDARY" },
      { value: 3, label: "THREE · BLACK / PRIMARY TEXT" },
      { value: 4, label: "FOUR · WHITE / PRIMARY TEXT" },
    ])
    expect(CONFIRMED_LEFT_WORD_COUNTER_SPECIMENS.representative).toEqual({ size: "standard", initialValue: 1 })
    expect(CONFIRMED_LEFT_WORD_COUNTER_SPECIMENS.nonDefaultSettings).toHaveLength(3)
    expect(CONFIRMED_LEFT_WORD_COUNTER_SPECIMENS.provenance.tsx).toBe("src/studio-ui/primitives/StudioControls.tsx")
  })

  it("renders the production primitive with its state represented as semantic variant metadata", () => {
    const markup = renderToStaticMarkup(
      <ConfirmedLeftWordCounterSpecimen size="standard" value={3} onValueChange={() => {}} ariaLabel="Three word counter" />,
    )
    expect(markup).toContain('data-vt-library-component="StudioLeftWordCounter"')
    expect(markup).toContain('data-vt-studio-word-index="3"')
    expect(markup).toContain('data-variant="word-3"')
    expect(markup).toContain('data-size="standard"')
    expect(markup).toContain("THREE")
  })
})

describe("confirmed catalog left word-counter reuse", () => {
  it("uses one shared renderer for the representative and all nine family specimens", () => {
    const source = readFileSync(resolve(process.cwd(), "src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx"), "utf8")
    const catalog = renderToStaticMarkup(<StudioHubConfirmedPrimitiveCatalog />)
    expect(source).not.toMatch(/<StudioLeftWordCounter\\b/)
    expect(source.match(/<ConfirmedLeftWordCounterSpecimen\\b/g)).toHaveLength(10)
    expect(catalog.match(/data-vt-library-component="StudioLeftWordCounter"/g)).toHaveLength(10)
  })
})
