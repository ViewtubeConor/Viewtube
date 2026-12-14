import React from "react"
import type { StudioControlSize } from "../tokens"

export interface StudioSplitBadgeChoiceOption {
  value: string
  label: string
  icon: React.ReactNode
  disabled?: boolean
}

export interface StudioSplitBadgeChoiceGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  options: StudioSplitBadgeChoiceOption[]
  value: string
  onValueChange: (value: string) => void
  ariaLabel: string
  sizeVariant?: StudioControlSize
  disabled?: boolean
}

/**
 * Responsive, mutually-exclusive choice group built from the Studio split-left
 * badge anatomy. Each choice is a real button; the icon rail and text face are
 * independently colored by the global Studio primary/secondary pair.
 */
export const StudioSplitBadgeChoiceGroup = React.forwardRef<
  HTMLDivElement,
  StudioSplitBadgeChoiceGroupProps
>(({
  options,
  value,
  onValueChange,
  ariaLabel,
  sizeVariant = "compact",
  disabled = false,
  className,
  ...props
}, ref) => (
  <div
    ref={ref}
    className={["vt-studio-split-badge-choice-group", className].filter(Boolean).join(" ")}
    role="group"
    aria-label={ariaLabel}
    data-vt-studio-control="true"
    data-vt-studio-choice-group="split-badge"
    data-size={sizeVariant}
    {...props}
  >
    {options.map(option => {
      const selected = value === option.value
      const optionDisabled = disabled || Boolean(option.disabled)
      return (
        <button
          key={option.value}
          type="button"
          className="vt-studio-split-badge-choice"
          data-selected={selected ? "true" : "false"}
          data-vt-studio-control="true"
          data-vt-studio-button="true"
          data-vt-studio-split="left"
          data-size={sizeVariant}
          aria-pressed={selected}
          disabled={optionDisabled}
          onClick={() => {
            if (!optionDisabled && !selected) onValueChange(option.value)
          }}
        >
          <span className="vt-studio-split-badge-choice__rail" data-vt-studio-split-rail="true" data-rail="start">
            <span className="vt-studio-split-badge-choice__icon" aria-hidden="true">{option.icon}</span>
          </span>
          <span className="vt-studio-split-badge-choice__label">{option.label}</span>
        </button>
      )
    })}
  </div>
))
StudioSplitBadgeChoiceGroup.displayName = "StudioSplitBadgeChoiceGroup"
