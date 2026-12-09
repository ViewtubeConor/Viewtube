import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

const source = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8")

describe("retired split stepper primitives", () => {
  it("no longer ships a stepper in the confirmed library or the public Studio barrel", () => {
    const catalog = source("src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx")
    const publicApi = source("src/studio-ui/index.ts")

    for (const retired of ["SubToolboxSplitStepper", "StudioSplitStepper", "StudioInlineStepper", "ConfirmedStepperFamily"]) {
      expect(catalog).not.toContain(retired)
      expect(publicApi).not.toContain(retired)
    }
  })

  it("replaces the retired stepper module with the canonical counter and slider families", () => {
    const catalog = source("src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx")
    const taxonomy = source("src/components/studio-hub/confirmedCatalogTaxonomy.ts")

    expect(catalog).toContain('data-vt-library-component="StudioCounter"')
    expect(catalog).toContain('data-vt-library-component="StudioSlider"')
    expect(taxonomy).toContain("Studio Counter")
    expect(taxonomy).toContain("Studio Slider")
  })
})

describe("confirmed floating and fixed field-label variants", () => {
  it("shows standard floating-label examples followed by compact A/B rows for inputs and textareas", () => {
    const catalog = source("src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx")

    expect(catalog).toContain("Floating label · 44px standard · A")
    expect(catalog).toContain("Floating label · 28px compact · A")
    expect(catalog).toContain("Floating label · 28px compact · B · reverse colors")
    expect(catalog).toContain("Fixed label box · 28px compact · A")
    expect(catalog).toContain("Fixed label box · 28px compact · B · reverse colors")
    expect(catalog).toContain('aria-label="Studio floating-label textarea compact B reverse colors"')
    expect(catalog).toContain('aria-label="Studio fixed-label textarea compact B reverse colors"')
  })

  it("implements reverse pair colors and the compact B focus stroke for both native field types", () => {
    const css = source("src/styles/studio-control-system.css")
    const textArea = source("src/studio-ui/primitives/StudioTextArea.tsx")

    expect(css).toContain(".vt-studio-floating-field.is-reverse-colors")
    expect(css).toContain(".vt-studio-fixed-label-field.is-reverse-colors")
    expect(css).toContain('> :is(input, textarea)[data-size="compact"]:is(:focus, :focus-visible)')
    expect(textArea).toContain('floatingLabelVariant?: "a" | "b"')
    expect(textArea).toContain("data-vt-floating-variant={floatingLabelVariant}")
  })

  it("documents the non-default size, label, palette, focus, and textarea settings", () => {
    const catalog = source("src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx")

    expect(catalog).toContain("Floating labels use 80% of the input font size")
    expect(catalog).toContain("fixed-label mode reserves a separate label box matching the multi-select dropdown")
    expect(catalog).toContain("Textarea exception: 18px Standard / 14px Compact text")
  })
})
