import React from "react"
import { StudioProgressBar } from "../primitives/StudioProgressBar"
import type { StudioControlSize } from "../tokens"

export interface StudioMeterRowProps {
  label: string
  value: number
  total: number
  /** Pass state="attention" when the metric needs work; the LED rail flips to the secondary fill. */
  state?: "ok" | "attention"
  /** Bars in the meter. Default 10. */
  segments?: number
  sizeVariant?: StudioControlSize
  className?: string
}

/**
 * One health metric per row: LED rail, label cell, segmented bars, count cell.
 * Parts: StudioProgressBar (segments + labelPlacement="cell") with a square LED lamp as the start rail glyph.
 */
export const StudioMeterRow: React.FC<StudioMeterRowProps> = ({
  label, value, total, state, segments = 10, sizeVariant = "compact", className,
}) => {
  const resolved = state ?? (value / (total || 1) >= 0.7 ? "ok" : "attention")
  return (
    <StudioProgressBar
      aria-label={`${label}: ${value} of ${total}`}
      value={value}
      max={total}
      segments={segments}
      label={label}
      labelPlacement="cell"
      valueLabel={`${value}/${total}`}
      icon={<span className="vt-studio-led" data-state={resolved} />}
      sizeVariant={sizeVariant}
      className={className}
      data-vt-library-component="StudioMeterRow"
      data-vt-meter-state={resolved}
    />
  )
}
StudioMeterRow.displayName = "StudioMeterRow"
