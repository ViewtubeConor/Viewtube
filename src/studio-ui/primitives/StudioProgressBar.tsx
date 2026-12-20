import React from "react"
import { StudioSplitIconSection } from "./StudioControls"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-control-entry.css"
import "../../styles/studio-progress-bar.css"

export interface StudioProgressBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  value: number
  max?: number
  /** Required: the bar has no mandatory visible label, so it always carries an accessible one. */
  "aria-label": string
  /** Start rail glyph. Omit for a rail-less bar. */
  icon?: React.ReactNode
  label?: React.ReactNode
  /** "inside" draws the label over the track; "cell" gives it its own cell (use with segments). */
  labelPlacement?: "inside" | "cell"
  /** Text for the end value cell. Defaults to a rounded percent. Pass false to hide the cell. */
  valueLabel?: React.ReactNode | false
  /** Number of discrete bars. Omit for one smooth fill. */
  segments?: number
  sizeVariant?: StudioControlSize
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

/**
 * StudioProgressBar: read-only progress or meter in split geometry.
 * Parts: StudioSplitIconSection (start rail) + track/fill + value cell.
 * Role: progressbar. For metric rows with a LED lead use StudioMeterRow.
 */
export const StudioProgressBar: React.FC<StudioProgressBarProps> = ({
  value,
  max = 100,
  icon,
  label,
  labelPlacement = "inside",
  valueLabel,
  segments,
  sizeVariant = "compact",
  className,
  style,
  ...rest
}) => {
  const safeMax = max > 0 ? max : 1
  const now = clamp(Number.isFinite(value) ? value : 0, 0, safeMax)
  const pct = (now / safeMax) * 100
  const hasRail = icon != null
  const hasLabelCell = label != null && (labelPlacement === "cell" || (segments ?? 0) > 0)
  const showValue = valueLabel !== false
  const valueText = valueLabel === undefined ? `${Math.round(pct)}%` : valueLabel

  const cols = [
    hasRail ? "var(--vt-studio-control-height, 44px)" : null,
    hasLabelCell ? "var(--vt-progress-label-w)" : null,
    "minmax(0, 1fr)",
    showValue ? "var(--vt-progress-value-w)" : null,
  ].filter(Boolean).join(" ")

  const lit = segments ? Math.round((pct / 100) * segments) : 0

  return (
    <div
      data-vt-library-component="StudioProgressBar"
      {...rest}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={now}
      data-vt-studio-control="true"
      data-vt-studio-progress="true"
      data-vt-studio-split={hasRail ? "left" : undefined}
      data-vt-studio-exception="progress-cells"
      data-size={sizeVariant}
      className={["vt-studio-progress", className].filter(Boolean).join(" ")}
      style={{ gridTemplateColumns: cols, ...style }}
    >
      {hasRail ? <StudioSplitIconSection side="start">{icon}</StudioSplitIconSection> : null}
      {hasLabelCell ? <span className="vt-studio-progress__label">{label}</span> : null}
      <span className="vt-studio-progress__track">
        {segments ? (
          <span className="vt-studio-progress__bars" aria-hidden="true">
            {Array.from({ length: segments }, (_, i) => (
              <i key={i} className="vt-studio-progress__bar" data-on={i < lit ? "true" : "false"} />
            ))}
          </span>
        ) : (
          <>
            <span
              className="vt-studio-progress__fill"
              data-edge={pct <= 0 ? "empty" : pct >= 100 ? "full" : undefined}
              style={{ width: `${pct}%` }}
            />
            {label != null && !hasLabelCell ? <span className="vt-studio-progress__inside-label">{label}</span> : null}
          </>
        )}
      </span>
      {showValue ? <span className="vt-studio-progress__value">{valueText}</span> : null}
    </div>
  )
}
StudioProgressBar.displayName = "StudioProgressBar"
