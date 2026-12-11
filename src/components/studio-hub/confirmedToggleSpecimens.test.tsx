import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import {
  CONFIRMED_TOGGLE_SPECIMENS,
  ConfirmedWordToggleSpecimen,
  ConfirmedVerticalWordToggleSpecimen,
} from "./confirmedToggleSpecimens"
import { StudioHubConfirmedPrimitiveCatalog } from "./StudioHubConfirmedPrimitiveCatalog"

describe("confirmed toggle specimen source", () => {
  it("defines the complete five-tier horizontal and vertical toggle contracts", () => {
    expect(CONFIRMED_TOGGLE_SPECIMENS.word.sizes).toEqual(["60", "44", "28", "20", "12"])
    expect(CONFIRMED_TOGGLE_SPECIMENS.word.skins.map((item) => item.skin)).toEqual(["solid", "color-swap", "white-indicator", "black-indicator"])
    expect(CONFIRMED_TOGGLE_SPECIMENS.word.nonDefaultSettings).toHaveLength(2)
    expect(CONFIRMED_TOGGLE_SPECIMENS.word.provenance.tsx).toBe("src/studio-ui/primitives/StudioControls.tsx")
    expect(CONFIRMED_TOGGLE_SPECIMENS.verticalWord.sizes).toEqual(["supreme", "standard", "compact", "mini", "micro"])
    expect(CONFIRMED_TOGGLE_SPECIMENS.verticalWord.variants.map((item) => item.variant)).toEqual([
      "primary-secondary", "black-fill", "primary-white-handle", "white-fill",
    ])
    expect(CONFIRMED_TOGGLE_SPECIMENS.verticalWord.nonDefaultSettings).toHaveLength(2)
    expect(CONFIRMED_TOGGLE_SPECIMENS.verticalWord.provenance.css).toBe("src/styles/studio-control-system.css")
  })

  it("renders a horizontal specimen from the shared canonical source", () => {
    const markup = renderToStaticMarkup(
      <ConfirmedWordToggleSpecimen size="44" skin="solid" value={false} onValueChange={() => {}} aria-label="Representative word toggle" />,
    )
    expect(markup).toContain('data-vt-word-toggle-size="44"')
    expect(markup).toContain('data-size="standard"')
    expect(markup).toContain('data-variant="solid"')
    expect(markup).toContain('aria-label="Representative word toggle"')
    expect(markup).toContain("WRITE")
    expect(markup).toContain("CREATE")
  })

  it("renders a vertical specimen from the shared canonical source", () => {
    const markup = renderToStaticMarkup(
      <ConfirmedVerticalWordToggleSpecimen size="compact" variant="primary-secondary" value={false} onValueChange={() => {}} aria-label="Representative vertical toggle" />,
    )
    expect(markup).toContain('data-size="compact"')
    expect(markup).toContain('data-vertical-word-toggle-variant="primary-secondary"')
    expect(markup).toContain('data-variant="primary-secondary"')
    expect(markup).toContain('aria-label="Representative vertical toggle"')
    expect(markup).toContain("WRITE")
    expect(markup).toContain("CREATE")
  })
})

describe("confirmed catalog toggle reuse", () => {
  it("renders both toggle representatives and family galleries through the same specimen exports", () => {
    const catalog = readFileSync(resolve(process.cwd(), "src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx"), "utf8")
    const wordFamilyStart = catalog.indexOf("const CanonicalWordToggleFamily")
    const wordFamilyEnd = catalog.indexOf("const Provenance", wordFamilyStart)
    const wordFamily = catalog.slice(wordFamilyStart, wordFamilyEnd)
    const representativesStart = catalog.indexOf('data-vt-library-component="StudioWordToggle"')
    const representativesEnd = catalog.indexOf('data-vt-library-component="StudioCounter"', representativesStart)
    const representatives = catalog.slice(representativesStart, representativesEnd)

    expect(representatives).toContain("<ConfirmedWordToggleSpecimen")
    expect(representatives).toContain("<ConfirmedVerticalWordToggleSpecimen")
    expect(wordFamily).toContain("<ConfirmedWordToggleSpecimen")
    expect(wordFamily).toContain("<ConfirmedVerticalWordToggleSpecimen")
    expect(wordFamily).toContain("CONFIRMED_TOGGLE_SPECIMENS.word.skins")
    expect(wordFamily).toContain("CONFIRMED_TOGGLE_SPECIMENS.verticalWord.variants")
    expect(wordFamily).toContain("CONFIRMED_TOGGLE_SPECIMENS.word.nonDefaultSettings")
    expect(wordFamily).toContain("CONFIRMED_TOGGLE_SPECIMENS.verticalWord.nonDefaultSettings")
    expect(wordFamily).toContain("CONFIRMED_TOGGLE_SPECIMENS.word.provenance")
    expect(wordFamily).toContain("CONFIRMED_TOGGLE_SPECIMENS.verticalWord.provenance")
    expect(representatives).not.toMatch(/<Studio(?:Vertical)?WordToggle\b/)
    expect(wordFamily).not.toMatch(/<Studio(?:Vertical)?WordToggle\b/)
  })
})

it("keeps every word-toggle gallery specimen registered for the parity probe", () => {
  const markup = renderToStaticMarkup(<StudioHubConfirmedPrimitiveCatalog />)
  expect(markup.match(/data-vt-library-component="StudioWordToggle"/g)).toHaveLength(21)
  expect(markup.match(/data-vt-library-component="StudioVerticalWordToggle"/g)).toHaveLength(21)
})
