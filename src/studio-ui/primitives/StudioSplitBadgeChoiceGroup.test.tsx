import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, it } from "vitest"
import { StudioSplitBadgeChoiceGroup } from "./StudioSplitBadgeChoiceGroup"

describe("StudioSplitBadgeChoiceGroup", () => {
  const options = [
    { value: "all", label: "All", icon: <span>◎</span> },
    { value: "video", label: "Video", icon: <span>▶</span> },
    { value: "image", label: "Image", icon: <span>▧</span> },
    { value: "audio", label: "Audio", icon: <span>♫</span> },
    { value: "document", label: "Docs", icon: <span>▤</span> },
  ]

  it("renders accessible pressed buttons and marks only the selected option", () => {
    const html = renderToStaticMarkup(
      <StudioSplitBadgeChoiceGroup options={options} value="video" onValueChange={() => {}} ariaLabel="Vault asset type" />,
    )
    expect(html).toContain('role="group"')
    expect(html).toContain('aria-label="Vault asset type"')
    expect((html.match(/aria-pressed="true"/g) || []).length).toBe(1)
    expect(html).toContain('data-selected="true"')
    expect(html).toContain('data-vt-studio-split="left"')
    expect(html).toContain('data-vt-studio-choice-group="split-badge"')
    for (const option of options) expect(html).toContain(option.label)
  })

  it("inherits global primary/secondary colors and wraps choices onto additional rows", () => {
    const css = readFileSync(resolve(process.cwd(), "src/styles/studio-split-badge-choice-group.css"), "utf8")
    expect(css).toContain("flex-wrap: wrap")
    expect(css).toContain("var(--vt-studio-control-accent, var(--pair-a")
    expect(css).toContain("var(--vt-studio-control-secondary, var(--pair-b")
    expect(css).toContain("color-mix(in srgb, #fff 50%")
  })

  it("defaults to compact sizing and supports disabled options", () => {
    const html = renderToStaticMarkup(
      <StudioSplitBadgeChoiceGroup options={[{ ...options[0], disabled: true }]} value="all" onValueChange={() => {}} ariaLabel="Vault asset type" />,
    )
    expect(html).toContain('data-size="compact"')
    expect(html).toContain('disabled=""')
  })

  it("renders the selected option with pressed semantics", () => {
    const html = renderToStaticMarkup(
      <StudioSplitBadgeChoiceGroup options={options} value="all" onValueChange={() => {}} ariaLabel="Types" />,
    )
    expect(html).toContain('aria-pressed="true"')
  })
})
