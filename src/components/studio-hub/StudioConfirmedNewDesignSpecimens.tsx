import React from "react"
import { Plus } from "lucide-react"
import { StudioCloseableBadge, StudioSquareIconButton, StudioTextInput } from "../../studio-ui/primitives/StudioControls"
import { StudioLabeledDoubleSideToggle } from "../../studio-ui/primitives/StudioLabeledDoubleSideToggle"
import { StudioBarToggleTooltip } from "../../studio-ui/primitives/StudioBarToggleTooltip"
import { StudioTagEditorBox } from "../../studio-ui/primitives/StudioTagEditorBox"

const FORMAT_OPTIONS = ["ALL VIDEOS", "SHORTS ONLY", "LONG FORM ONLY"] as const
const SORT_OPTIONS = ["DATE", "VIEWS", "LENGTH", "TITLE"] as const

/**
 * Direct-primitive specimens for the newest building blocks. Each row renders ONE production export
 * (no catalog-only lookalike) and carries data-vt-library-component so the confirmed library can list it.
 */
export const ConfirmedNewDesignSpecimens: React.FC = () => {
  const [format, setFormat] = React.useState<string>(FORMAT_OPTIONS[0])
  const [sort, setSort] = React.useState<string>(SORT_OPTIONS[0])
  const [tags, setTags] = React.useState<string[]>(["CREATOR", "VIDEO"])
  const [draft, setDraft] = React.useState("")
  const add = () => {
    const next = draft.trim().toUpperCase()
    if (next && !tags.includes(next)) setTags(current => [...current, next])
    setDraft("")
  }
  return (
    <div className="vt-confirmed-new-design-specimens" style={{ display: "grid", gap: 16 }}>
      <div data-vt-library-component="StudioLabeledDoubleSideToggle">
        <small>LABELED DOUBLE SIDE TOGGLE · COMPACT</small>
        <StudioLabeledDoubleSideToggle
          size="compact"
          centerLabel="SORT BY:"
          left={{ options: FORMAT_OPTIONS, value: format, onValueChange: setFormat, ariaLabel: "Format" }}
          right={{ options: SORT_OPTIONS, value: sort, onValueChange: setSort, ariaLabel: "Sort" }}
        />
      </div>
      <div data-vt-library-component="StudioBarToggleTooltip">
        <small>BAR TOGGLE TOOLTIP · 2×</small>
        <div style={{ position: "relative", width: 96, height: 44, marginTop: 64 }}>
          <StudioBarToggleTooltip value={63} className="is-specimen" />
        </div>
      </div>
      <div data-vt-library-component="StudioTagEditorBox">
        <small>TAG EDITOR BOX · CLOSEABLE BADGES + SQUARE ICON BUTTON + TEXT INPUT</small>
        <StudioTagEditorBox sizeVariant="standard" aria-label="Tag editor box specimen">
          {tags.map(tag => <StudioCloseableBadge key={tag} label={tag} entering={false} onClose={() => setTags(current => current.filter(item => item !== tag))} />)}
          <StudioTextInput sizeVariant="standard" value={draft} placeholder="ADD A TAG" aria-label="New tag" onChange={event => setDraft(event.target.value)} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); add() } }} />
          <StudioSquareIconButton sizeVariant="standard" label="Add tag" icon={<Plus aria-hidden="true" />} disabled={!draft.trim()} onClick={add} />
        </StudioTagEditorBox>
      </div>
    </div>
  )
}
