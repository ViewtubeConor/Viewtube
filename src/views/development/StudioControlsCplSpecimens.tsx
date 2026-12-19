import React from "react"
import { Calendar, Clock, Eye, Plus } from "lucide-react"
import {
  StudioCloseableBadge,
  StudioSquareIconButton,
  StudioTextInput,
} from "../../studio-ui/primitives/StudioControls"
import { StudioLabeledDoubleSideToggle } from "../../studio-ui/primitives/StudioLabeledDoubleSideToggle"
import { StudioBarToggleTooltip } from "../../studio-ui/primitives/StudioBarToggleTooltip"
import { StudioTagEditorBox } from "../../studio-ui/primitives/StudioTagEditorBox"
import { StudioSplitLeftSpectrumTag } from "../../studio-ui/primitives/StudioSplitLeftSpectrumTag"

const FORMAT_OPTIONS = ["ALL VIDEOS", "SHORTS ONLY", "LONG FORM ONLY"] as const
const SORT_OPTIONS = ["DATE", "VIEWS", "LENGTH", "TITLE"] as const

export const StudioCplLabeledToggleSpecimen: React.FC = () => {
  const [format, setFormat] = React.useState<string>(FORMAT_OPTIONS[0])
  const [sort, setSort] = React.useState<string>(SORT_OPTIONS[0])
  return (
    <div data-vt-library-specimen="StudioLabeledDoubleSideToggle" data-vt-library-component="StudioLabeledDoubleSideToggle">
      <StudioLabeledDoubleSideToggle
        size="standard"
        centerLabel="SORT BY:"
        left={{ options: FORMAT_OPTIONS, value: format, onValueChange: setFormat, ariaLabel: "Format" }}
        right={{ options: SORT_OPTIONS, value: sort, onValueChange: setSort, ariaLabel: "Sort" }}
      />
    </div>
  )
}

export const StudioCplBarToggleTooltipSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioBarToggleTooltip" data-vt-library-component="StudioBarToggleTooltip" className="flex flex-wrap gap-4">
    <div className="relative mt-12 h-11 w-24"><StudioBarToggleTooltip value={63} className="is-specimen" /></div>
    <div className="relative mt-12 h-11 w-24"><StudioBarToggleTooltip value={0} empty className="is-specimen" /></div>
  </div>
)

export const StudioCplTagEditorBoxSpecimen: React.FC = () => {
  const [tags, setTags] = React.useState<string[]>(["CREATOR", "VIDEO"])
  const [draft, setDraft] = React.useState("")
  const add = () => {
    const next = draft.trim().toUpperCase()
    if (next && !tags.includes(next)) setTags((current) => [...current, next])
    setDraft("")
  }
  return (
    <div data-vt-library-specimen="StudioTagEditorBox" data-vt-library-component="StudioTagEditorBox">
      <StudioTagEditorBox sizeVariant="standard" role="group" aria-label="Tag editor box specimen">
        {tags.map((tag) => (
          <StudioCloseableBadge key={tag} sizeVariant="standard" label={tag} entering={false} onClose={() => setTags((current) => current.filter((item) => item !== tag))} />
        ))}
        <StudioTextInput
          sizeVariant="standard"
          value={draft}
          placeholder="ADD A TAG"
          aria-label="New tag"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              add()
            }
          }}
        />
        <StudioSquareIconButton
          sizeVariant="standard"
          label="Add tag"
          icon={<Plus aria-hidden="true" />}
          disabled={!draft.trim()}
          onClick={add}
        />
      </StudioTagEditorBox>
    </div>
  )
}

export const StudioCplSpectrumTagSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioSplitLeftSpectrumTag" data-vt-library-component="StudioSplitLeftSpectrumTag" className="flex flex-wrap items-center gap-2">
    <StudioSplitLeftSpectrumTag size="16px" icon={<Eye />} label="1.2K" spectrumKey="views-cpl" ariaLabel="1.2K views" />
    <StudioSplitLeftSpectrumTag size="16px" icon={<Clock />} label="1:30" spectrumKey="length-cpl" ariaLabel="Length 1:30" />
    <StudioSplitLeftSpectrumTag size="16px" icon={<Calendar />} label="12/4/26" spectrumKey="date-cpl" ariaLabel="Published 12/4/26" />
  </div>
)
