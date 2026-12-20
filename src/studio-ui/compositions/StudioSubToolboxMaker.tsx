import React from "react"
import { Pen, Plus } from "lucide-react"
import { StudioSplitLeftButton } from "../primitives/StudioControls"
import { StudioSegmentedButton } from "../primitives/StudioSegmentedControls"
import { StudioComponentGrid, StudioComponentGridCell } from "../primitives/StudioComponentGrid"
import { StudioTextInput } from "../primitives/StudioTextInput"
import { STUDIO_PALETTE } from "../palette"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-subtoolbox-maker.css"

export type StudioSubToolboxWidth = "half" | "full"
export type StudioSubToolboxFunction = "library" | "storyboard" | "notes"

export interface StudioSubToolboxConfig {
  name: string
  /** Primary hue index 0..11. The secondary hue is (index + 6) % 12. */
  pair: number
  width: StudioSubToolboxWidth
  fn: StudioSubToolboxFunction
}

export interface StudioSubToolboxMakerProps {
  onCreate: (config: StudioSubToolboxConfig) => void
  initial?: Partial<StudioSubToolboxConfig>
  sizeVariant?: StudioControlSize
}

/**
 * Builds a custom sub-toolbox configuration. Parts: StudioTextInput (name), StudioComponentGrid 4x3
 * (the twelve palette hues as swatch cells, each previewing its opposite as the secondary), two
 * StudioSegmentedButtons (width, function) and a StudioSplitLeftButton. The name is required.
 */
export const StudioSubToolboxMaker: React.FC<StudioSubToolboxMakerProps> = ({ onCreate, initial, sizeVariant = "compact" }) => {
  const [name, setName] = React.useState(initial?.name ?? "")
  const [pair, setPair] = React.useState(initial?.pair ?? 7)
  const [width, setWidth] = React.useState<StudioSubToolboxWidth>(initial?.width ?? "half")
  const [fn, setFn] = React.useState<StudioSubToolboxFunction>(initial?.fn ?? "library")
  const ready = name.trim().length > 0
  return (
    <div className="vt-studio-subtoolbox-maker" data-vt-library-component="StudioSubToolboxMaker">
      <StudioTextInput
        aria-label="Sub-toolbox name"
        placeholder="NAME THE SUB-TOOLBOX"
        sizeVariant={sizeVariant}
        value={name}
        onChange={event => setName(event.target.value)}
      />
      <StudioComponentGrid cols={4} rows={3} size={sizeVariant} aria-label="Color pair">
        {STUDIO_PALETTE.slice(0, 12).map((hex, index) => (
          <StudioComponentGridCell key={hex}>
            <button
              type="button"
              className="vt-studio-subtoolbox-maker__swatch"
              aria-label={`Pair ${index + 1}`}
              aria-pressed={pair === index}
              data-selected={pair === index ? "true" : "false"}
              style={{ background: hex }}
              onClick={() => setPair(index)}
            >
              <span className="vt-studio-subtoolbox-maker__swatch-b" style={{ background: STUDIO_PALETTE[(index + 6) % 12] }} aria-hidden="true" />
            </button>
          </StudioComponentGridCell>
        ))}
      </StudioComponentGrid>
      <StudioSegmentedButton ariaLabel="Width" sizeVariant={sizeVariant} value={width} onValueChange={value => setWidth(value as StudioSubToolboxWidth)} options={[{ value: "half", label: "HALF" }, { value: "full", label: "FULL" }]} />
      <StudioSegmentedButton ariaLabel="Function" sizeVariant={sizeVariant} value={fn} onValueChange={value => setFn(value as StudioSubToolboxFunction)} options={[{ value: "library", label: "LIBRARY", icon: <Pen aria-hidden="true" /> }, { value: "storyboard", label: "STORYBOARD" }, { value: "notes", label: "NOTES" }]} />
      <StudioSplitLeftButton icon={<Plus aria-hidden="true" />} sizeVariant={sizeVariant} disabled={!ready} onClick={() => ready && onCreate({ name: name.trim().toUpperCase(), pair, width, fn })}>
        CREATE
      </StudioSplitLeftButton>
    </div>
  )
}
StudioSubToolboxMaker.displayName = "StudioSubToolboxMaker"
