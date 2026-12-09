import React from "react"
import { describe, expect, it } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import {
  STUDIO_METRIC_ICON_SET,
  StudioMetricIcon,
  StudioSpectrumIcon,
} from "./StudioDashboardPrimitives"

describe("Studio dashboard-derived primitives", () => {
  it("keeps a complete, stable semantic metric icon registry", () => {
    expect(Object.keys(STUDIO_METRIC_ICON_SET)).toHaveLength(12)
    expect(STUDIO_METRIC_ICON_SET.views.label).toBe("Views")
    expect(STUDIO_METRIC_ICON_SET.revenue.spectrum).toBe("lime")
  })

  it("renders spectrum and metric icons with accessible semantics", () => {
    const html = renderToStaticMarkup(
      <div>
        <StudioSpectrumIcon icon={<span>i</span>} spectrum="cyan" label="Information" />
        <StudioMetricIcon metric="views" />
      </div>,
    )
    expect(html).toContain('data-vt-studio-spectrum-icon="true"')
    expect(html).toContain('aria-label="Information"')
    expect(html).toContain('data-spectrum="rose"')
    expect(html).toContain('aria-label="Views"')
  })
})
