import { describe, expect, it } from "vitest"
import { resolveStudioSliderInputValue, studioSliderInputFieldLabel } from "./StudioSliderInput"

describe("resolveStudioSliderInputValue", () => {
  const bounds = { min: -100, max: 100, step: 1 }
  it("accepts negative values inside the range", () => {
    expect(resolveStudioSliderInputValue("-71", bounds)).toBe(-71)
  })
  it("snaps values to the step grid anchored at min", () => {
    expect(resolveStudioSliderInputValue("2.6", { min: 0, max: 10, step: 0.5 })).toBe(2.5)
  })
  it("clamps values at both bounds", () => {
    expect(resolveStudioSliderInputValue("222", bounds)).toBe(100)
    expect(resolveStudioSliderInputValue("-222", bounds)).toBe(-100)
  })
  it("keeps incomplete numeric drafts uncommitted", () => {
    expect(resolveStudioSliderInputValue("-", bounds)).toBeNull()
    expect(resolveStudioSliderInputValue(".", bounds)).toBeNull()
    expect(resolveStudioSliderInputValue("", bounds)).toBeNull()
  })
  it("accepts comma decimals and rejects non-finite input", () => {
    expect(resolveStudioSliderInputValue("1,5", { min: 0, max: 10, step: 0.5 })).toBe(1.5)
    expect(resolveStudioSliderInputValue("Infinity", bounds)).toBeNull()
  })
})

describe("studioSliderInputFieldLabel", () => {
  it("never repeats the word value", () => {
    expect(studioSliderInputFieldLabel("Hue")).toBe("Hue number input")
    expect(studioSliderInputFieldLabel("Hue value")).toBe("Hue number input")
  })
})
