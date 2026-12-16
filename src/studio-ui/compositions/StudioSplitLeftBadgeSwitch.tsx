import React from "react"
import { StudioSplitLeftBadge, StudioSwitch } from "../primitives/StudioControls"
import type { StudioControlSkin } from "../primitives/StudioControls"

export interface StudioSplitLeftBadgeSwitchProps {
  /** Text shown in the standard split-left badge's label section. */
  label: string
  /** Accessible name for the compact switch. Defaults to the badge label. */
  switchLabel?: string
  /** Initial switch state for uncontrolled use. */
  defaultChecked?: boolean
  /** Controlled switch state. */
  checked?: boolean
  /** Called whenever the switch changes. */
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
}

/**
 * Standard split-left text badge paired with a compact round color-swap switch.
 * The badge is informational; only the trailing switch is interactive.
 */
export const StudioSplitLeftBadgeSwitch: React.FC<StudioSplitLeftBadgeSwitchProps> = ({
  label,
  switchLabel = label,
  defaultChecked = false,
  checked,
  onCheckedChange,
  disabled = false,
  className,
}) => {
  const [localChecked, setLocalChecked] = React.useState(defaultChecked)
  const isControlled = checked !== undefined
  const isChecked = isControlled ? checked : localChecked

  const handleClick = () => {
    if (disabled) return
    const next = !isChecked
    if (!isControlled) setLocalChecked(next)
    onCheckedChange?.(next)
  }

  const skin: StudioControlSkin = "color-swap"

  return (
    <div
      className={["vt-studio-split-left-badge-switch", className].filter(Boolean).join(" ")}
      data-vt-studio-composition="StudioSplitLeftBadgeSwitch"
      data-vt-library-component="StudioSplitLeftBadgeSwitch"
      role="group"
      aria-label={label}
    >
      <StudioSplitLeftBadge sizeVariant="standard">{label}</StudioSplitLeftBadge>
      <StudioSwitch
        sizeVariant="compact"
        shape="round"
        skin={skin}
        checked={isChecked}
        disabled={disabled}
        aria-label={switchLabel}
        onClick={handleClick}
      />
    </div>
  )
}

StudioSplitLeftBadgeSwitch.displayName = "StudioSplitLeftBadgeSwitch"
