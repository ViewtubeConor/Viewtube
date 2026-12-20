import React from "react"
import { ChevronDown, Grid3x3, Keyboard, Lock, Settings2, Tag } from "lucide-react"
import {
  StudioCollapsingSplitModule,
  StudioCounter,
  StudioSplitLeftBadge,
} from "../primitives/StudioControls"
import { StudioSegmentedButton } from "../primitives/StudioSegmentedControls"
import { StudioComponentGrid, StudioComponentGridCell } from "../primitives/StudioComponentGrid"
import { StudioSplitSwitchRow } from "./StudioSplitSwitchRow"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-module-count.css"

export interface StudioVaultSettings {
  showHints: boolean
  protectFinals: boolean
  autoTag: boolean
  columns: number
  tier: Extract<StudioControlSize, "compact" | "mini" | "standard">
}

export interface StudioSettingsPanelProps {
  settings: StudioVaultSettings
  onChange: (patch: Partial<StudioVaultSettings>) => void
  /** Settings start closed so they never cover the working area. */
  defaultOpen?: boolean
  sizeVariant?: StudioControlSize
}

/**
 * Settings module: StudioCollapsingSplitModule (double split head, count badge in the title)
 * over split-geometry switch rows, a counter cell pair and a tier segmented control.
 */
export const StudioSettingsPanel: React.FC<StudioSettingsPanelProps> = ({
  settings, onChange, defaultOpen = false, sizeVariant = "compact",
}) => (
  <StudioCollapsingSplitModule
    split="double"
    sizeVariant={sizeVariant}
    defaultOpen={defaultOpen}
    startIcon={<Settings2 aria-hidden="true" />}
    endIcon={<ChevronDown aria-hidden="true" />}
    title={<span className="vt-studio-module-title">SETTINGS<span className="vt-studio-module-count" data-vt-studio-exception="count-badge">4</span></span>}
    data-vt-library-component="StudioSettingsPanel"
  >
    <div className="vt-studio-settings-panel__body" style={{ display: "grid", gap: 4 }}>
      <StudioSplitSwitchRow label="Show hints" icon={<Keyboard aria-hidden="true" />} checked={settings.showHints} onCheckedChange={showHints => onChange({ showHints })} sizeVariant={sizeVariant} />
      <StudioSplitSwitchRow label="Protect finals" icon={<Lock aria-hidden="true" />} checked={settings.protectFinals} onCheckedChange={protectFinals => onChange({ protectFinals })} sizeVariant={sizeVariant} />
      <StudioSplitSwitchRow label="Auto-tag by type" icon={<Tag aria-hidden="true" />} checked={settings.autoTag} onCheckedChange={autoTag => onChange({ autoTag })} sizeVariant={sizeVariant} />
      <StudioComponentGrid cols={2} rows={1} size={sizeVariant} aria-label="Columns">
        <StudioComponentGridCell>
          <StudioSplitLeftBadge icon={<Grid3x3 aria-hidden="true" />} sizeVariant={sizeVariant}>COLUMNS</StudioSplitLeftBadge>
        </StudioComponentGridCell>
        <StudioComponentGridCell>
          <StudioCounter ariaLabel="Columns" value={settings.columns} min={2} max={5} size={sizeVariant} onValueChange={columns => onChange({ columns })} />
        </StudioComponentGridCell>
      </StudioComponentGrid>
      <StudioSegmentedButton
        ariaLabel="Control size"
        sizeVariant={sizeVariant}
        value={settings.tier}
        onValueChange={tier => onChange({ tier: tier as StudioVaultSettings["tier"] })}
        options={[{ value: "mini", label: "MINI" }, { value: "compact", label: "COMPACT" }, { value: "standard", label: "STANDARD" }]}
      />
    </div>
  </StudioCollapsingSplitModule>
)
StudioSettingsPanel.displayName = "StudioSettingsPanel"
