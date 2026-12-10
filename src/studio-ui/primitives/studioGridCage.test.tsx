import React from "react"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { StudioGridCage, StudioGridCageCell } from "./StudioGridCage"

const cageCss = readFileSync(resolve(process.cwd(), "src/styles/studio-control-grid-cage.css"), "utf8")

const renderCage = (props: Partial<React.ComponentProps<typeof StudioGridCage>> = {}, cells = 4) =>
  renderToStaticMarkup(
    <StudioGridCage size="standard" rows={2} columns={2} ariaLabel="Test cage" {...props}>
      {Array.from({ length: cells }, (_, index) => (
        <StudioGridCageCell key={index} row={Math.floor(index / 2) + 1} column={(index % 2) + 1}>
          <span>{`cell-${index}`}</span>
        </StudioGridCageCell>
      ))}
    </StudioGridCage>,
  )

describe("Studio layout stack · skeleton grid cage", () => {
  it("renders an invisible substrate with no border, radius, padding or shadow of its own", () => {
    const html = renderCage()
    expect(html).toContain('data-vt-grid-cage="true"')
    expect(html).toContain('role="group"')
    expect(html).toContain('aria-label="Test cage"')

    const cageRule = cageCss.slice(cageCss.indexOf(".vt-studio-grid-cage {"), cageCss.indexOf(".vt-studio-grid-cage__cell"))
    expect(cageRule).toContain("border: 0;")
    expect(cageRule).toContain("border-radius: 0;")
    expect(cageRule).toContain("padding: 0;")
    expect(cageRule).toContain("box-shadow: none;")
    expect(cageRule).toContain("gap: 0;")
    expect(cageRule).toContain("background: transparent;")
    expect(cageRule).not.toMatch(/background:\s*var\(/)
  })

  it("takes its stroke and track geometry from the tier contract", () => {
    const supreme = renderCage({ size: "supreme" })
    expect(supreme).toContain("--vt-cage-stroke:3px")
    expect(supreme).toContain("--vt-cage-columns:2")
    expect(supreme).toContain("--vt-cage-overhang:3px")

    const micro = renderCage({ size: "micro" })
    expect(micro).toContain("--vt-cage-stroke:1px")
    expect(micro).toContain("--vt-cage-overhang:1px")
  })

  it("clamps the matrix to four rows and four columns", () => {
    const html = renderCage({ rows: 9, columns: 7 })
    expect(html).toContain('data-vt-grid-cage-rows="4"')
    expect(html).toContain('data-vt-grid-cage-columns="4"')
  })

  it("offsets every non-leading cell by exactly one stroke so borders coincide", () => {
    expect(cageCss).toContain('.vt-studio-grid-cage__cell[data-vt-cage-column-start="false"] {\n  margin-left: calc(-1 * var(--vt-cage-stroke));')
    expect(cageCss).toContain('.vt-studio-grid-cage__cell[data-vt-cage-row-start="false"] {\n  margin-top: calc(-1 * var(--vt-cage-stroke));')
    // A seam is never drawn as an independent bar that could double the stroke.
    expect(cageCss).not.toContain("box-shadow: inset")
    expect(cageCss).not.toContain("outline:")
  })

  it("marks spans and places each cell on its declared track", () => {
    const html = renderToStaticMarkup(
      <StudioGridCage size="standard" rows={2} columns={3} ariaLabel="Span cage">
        <StudioGridCageCell row={1} column={1} columnSpan={2}><span>wide</span></StudioGridCageCell>
        <StudioGridCageCell row={1} column={3} rowSpan={2}><span>tall</span></StudioGridCageCell>
      </StudioGridCage>,
    )
    expect(html).toContain("grid-column:1 / span 2")
    expect(html).toContain("grid-row:1 / span 2")
    expect(html).toContain('data-vt-cage-column-span="2"')
    expect(html).toContain('data-vt-cage-row-span="2"')
  })

  it("removes corner radius and the secondary focus outline stroke inside the cage", () => {
    const html = renderCage()
    expect(html).toContain('data-vt-cage-member="true"')
    expect(cageCss).toContain("--vt-studio-control-radius: 0px;")
    expect(cageCss).toContain("--vt-studio-focus-outline-stroke: 0px;")
    expect(cageCss).toContain("outline-width: 0 !important;")
    expect(cageCss).toContain("border-radius: 0 !important;")
  })

  it("stretches only single-row members so a spanning member keeps its tier height", () => {
    expect(cageCss).toContain('.vt-studio-grid-cage__cell[data-vt-cage-stretch="true"][data-vt-cage-row-span="1"]')
    const html = renderCage({ rows: 2, columns: 2, rowHeights: [31.5, 31.5], stretchRows: true })
    expect(html).toContain('data-vt-cage-stretch="true"')
    expect(html).toContain("--vt-cage-row-h:31.5px")
  })

  it("compensates the cage width so the outer members fill the container exactly", () => {
    expect(cageCss).toContain("width: calc(100% + var(--vt-cage-overhang));")
    expect(cageCss).toContain("margin-right: calc(-1 * var(--vt-cage-overhang));")
  })

  it("lets menus escape the cage", () => {
    expect(cageCss).toContain('z-index: 40;')
  })
})
