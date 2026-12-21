import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { StudioSliderInput } from "./StudioSliderInput"

describe("StudioSliderInput rendering", () => {
  const html = renderToStaticMarkup(
    <StudioSliderInput ariaLabel="Hue" value={71} min={-180} max={180} resetValue={0} onValueChange={() => {}} />,
  )
  it("renders the reset + counter double-split slider and the number field in one wrapper", () => {
    expect(html).toContain('data-vt-studio-slider-input="true"')
    expect(html).toContain('data-vt-library-component="StudioSliderInput"')
    expect(html).toContain('data-vt-studio-slider-left-controls="reset"')
    expect(html).toContain('data-vt-studio-slider-right-controls="counter"')
    expect(html).toContain('aria-label="Hue number input"')
    expect(html).toContain('value="71"')
  })
  it("does not repeat the word value in the field name when the slider label already ends with it", () => {
    const labelled = renderToStaticMarkup(<StudioSliderInput ariaLabel="Brightness value" value={0} onValueChange={() => {}} />)
    expect(labelled).toContain('aria-label="Brightness number input"')
    expect(labelled).not.toContain("value value")
  })
  it("carries the size tier on the wrapper", () => {
    const compact = renderToStaticMarkup(<StudioSliderInput size="compact" value={0} onValueChange={() => {}} />)
    expect(compact).toContain('class="vt-studio-slider-input"')
    expect(compact).toContain('data-size="compact"')
  })
})

describe("studio-slider-input.css", () => {
  const css = readFileSync(resolve(process.cwd(), "src/styles/studio-slider-input.css"), "utf8")
  it("joins the field to the slider with no gap and no second left border", () => {
    expect(css).toMatch(/gap:\s*0/)
    expect(css).toMatch(/__field\s*\{[^}]*border-left:\s*0/)
  })
})
