import React from "react"
import { describe, expect, it, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { renderToStaticMarkup } from "react-dom/server"
import { StudioSplitLeftBadgeSwitch } from "./StudioSplitLeftBadgeSwitch"

describe("StudioSplitLeftBadgeSwitch composition", () => {
  it("composes a standard split-left text badge with a compact round color-swap switch", () => {
    const html = renderToStaticMarkup(<StudioSplitLeftBadgeSwitch label="AUTO SAVE" />)
    expect(html).toContain('data-vt-studio-composition="StudioSplitLeftBadgeSwitch"')
    expect(html).toContain('data-vt-library-component="StudioSplitLeftBadgeSwitch"')
    expect(html).toContain('data-size="standard"')
    expect(html).toContain('data-size="compact"')
    expect(html).toContain("vt-studio-split-left-badge")
    expect(html).toContain("is-round")
    expect(html).toContain("is-color-swap")
    expect(html).toContain("AUTO SAVE")
    expect(html).toContain('role="switch"')
  })

  it("toggles independently and reports the next checked state", () => {
    const onCheckedChange = vi.fn()
    render(<StudioSplitLeftBadgeSwitch label="AUTO SAVE" onCheckedChange={onCheckedChange} />)
    const control = screen.getByRole("switch", { name: "AUTO SAVE" })
    expect(control).toHaveAttribute("aria-checked", "false")
    fireEvent.click(control)
    expect(control).toHaveAttribute("aria-checked", "true")
    expect(onCheckedChange).toHaveBeenLastCalledWith(true)
  })

  it("respects controlled state and disabled state", () => {
    const onCheckedChange = vi.fn()
    render(<StudioSplitLeftBadgeSwitch label="SYNC" checked disabled onCheckedChange={onCheckedChange} />)
    const control = screen.getByRole("switch", { name: "SYNC" })
    expect(control).toHaveAttribute("aria-checked", "true")
    fireEvent.click(control)
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
