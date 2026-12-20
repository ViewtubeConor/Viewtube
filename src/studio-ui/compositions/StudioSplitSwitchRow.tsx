import React from "react"
import { StudioButton, StudioSplitShell } from "../primitives/StudioControls"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-split-switch-row.css"

export type StudioSplitSwitchSide = "left" | "right"

export interface StudioSplitSwitchRowProps {
  label: string
  /** Optional icon rail opposite the switch rail. Omit it for a two-part (switch + face) row. */
  icon?: React.ReactNode
  /** Which edge carries the rectangle switch rail. Default: left. */
  switchSide?: StudioSplitSwitchSide
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  sizeVariant?: StudioControlSize
  className?: string
  "aria-label"?: string
}

/**
 * Split-geometry switch row: the rectangle switch is the START (or END) rail of a Studio split shell.
 * The whole shell is the switch (role="switch"), so the hit target is the full row.
 * Parts: StudioButton (shell + focus contract) + StudioSplitShell (grid, rails, divider).
 * Registered exception: the switch rail is 1.72 x control height instead of 1:1 (see the CSS sheet).
 */
export const StudioSplitSwitchRow: React.FC<StudioSplitSwitchRowProps> = ({
  label,
  icon,
  switchSide = "left",
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled = false,
  sizeVariant = "compact",
  className,
  "aria-label": ariaLabel,
}) => {
  const [local, setLocal] = React.useState(defaultChecked)
  const controlled = checked !== undefined
  const isOn = controlled ? Boolean(checked) : local
  const toggle = () => {
    if (disabled) return
    const next = !isOn
    if (!controlled) setLocal(next)
    onCheckedChange?.(next)
  }

  const switchRail = (
    <span data-vt-switch-rail="true">
      <span className="vt-studio-split-switch-row__handle" />
    </span>
  )
  const layout: "left" | "right" | "double" = icon ? "double" : switchSide
  const switchOnStart = switchSide === "left"

  return (
    <StudioButton
      sizeVariant={sizeVariant}
      faceLayout="split"
      role="switch"
      aria-checked={isOn}
      aria-label={ariaLabel ?? label}
      disabled={disabled}
      onClick={toggle}
      data-vt-studio-split={layout}
      data-vt-switch-layout={layout}
      data-vt-switch-side={switchSide}
      data-vt-library-component="StudioSplitSwitchRow"
      className={["vt-studio-split-switch-row", className].filter(Boolean).join(" ")}
    >
      <StudioSplitShell
        layout={layout}
        sizeVariant={sizeVariant}
        faceOnly
        iconLeft={switchOnStart ? undefined : icon}
        iconRight={switchOnStart ? icon : undefined}
        leftRailContent={switchOnStart ? switchRail : undefined}
        rightRailContent={switchOnStart ? undefined : switchRail}
        leftRailProps={switchOnStart ? { "aria-hidden": true } : undefined}
        rightRailProps={switchOnStart ? undefined : { "aria-hidden": true }}
      >
        {label}
      </StudioSplitShell>
    </StudioButton>
  )
}
StudioSplitSwitchRow.displayName = "StudioSplitSwitchRow"
