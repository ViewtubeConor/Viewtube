import React from "react"
import { Check, Plus } from "lucide-react"
import { StudioSplitLeftButton } from "../../studio-ui/primitives/StudioControls"

/**
 * Interactive action variant of the informational StudioSplitLeftBadge.
 * The left icon rail remains visible while selection swaps the face/rail
 * treatment through the canonical split-left button contract.
 */
export const StudioSplitLeftBadgeSwitchComposition: React.FC = () => {
  const [selected, setSelected] = React.useState(false)

  return (
    <section
      className="vt-confirmed-split-left-badge-switch"
      data-vt-library-component="StudioSplitLeftBadgeSwitchComposition"
      aria-label="Interactive split-left badge switch"
      style={{ display: "grid", gap: 8, minWidth: 0 }}
    >
      <small>INTERACTIVE SPLIT-LEFT BADGE SWITCH · CLICK TO TOGGLE</small>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 8 }}>
        <StudioSplitLeftButton
          sizeVariant="standard"
          icon={selected ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
          selected={selected}
          aria-pressed={selected}
          aria-label="Toggle pinned state"
          onClick={() => setSelected(!selected)}
        >
          {selected ? "PINNED" : "PIN"}
        </StudioSplitLeftButton>
      </div>
      <small aria-live="polite">{selected ? "SELECTED · ON" : "UNSELECTED · OFF"}</small>
    </section>
  )
}

StudioSplitLeftBadgeSwitchComposition.displayName = "StudioSplitLeftBadgeSwitchComposition"
