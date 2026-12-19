import React from "react"
import { Calendar, Check, Clock, Eye, Plus, Settings2, Sparkles } from "lucide-react"
import {
  StudioButton,
  StudioCheckbox,
  StudioCloseableBadge,
  StudioDoubleSplitButton,
  StudioNumberInput,
  StudioRadio,
  StudioSplitLeftButton,
  StudioSplitRightButton,
  StudioSquareIconButton,
  StudioSwitch,
  StudioTextBox,
  StudioTextInput,
  StudioXCheckbox,
} from "../../studio-ui/primitives/StudioControls"
import { StudioLabeledDoubleSideToggle } from "../../studio-ui/primitives/StudioLabeledDoubleSideToggle"
import { StudioBarToggleTooltip } from "../../studio-ui/primitives/StudioBarToggleTooltip"
import { StudioTagEditorBox } from "../../studio-ui/primitives/StudioTagEditorBox"
import { StudioSplitLeftSpectrumTag } from "../../studio-ui/primitives/StudioSplitLeftSpectrumTag"
import { StudioTextArea } from "../../studio-ui/primitives/StudioTextArea"
import { StudioCheckboxCard } from "../../studio-ui/primitives/StudioCheckboxCard"
import { StudioSplitLeftBadgeSwitch } from "../../studio-ui"
import { StudioPublishingCard } from "../../studio-ui/compositions/StudioPublishingCard"
import { StudioTagInputEditor } from "../../studio-ui/primitives/StudioTagInputEditor"
import { StudioBetaButtonDesignModule } from "../../studio-ui/primitives/StudioBetaButtonDesignModule"
import { StudioSegmentedButton } from "../../studio-ui/primitives/StudioSegmentedControls"
import { STUDIO_LAYOUT_BUILDER_ENTRIES } from "../../studio-ui/primitives/StudioLayoutBuilder"
import { StudioSplitSwitchRow } from "../../studio-ui/compositions/StudioSplitSwitchRow"
import { StudioMeterRow } from "../../studio-ui/compositions/StudioMeterRow"
import { StudioProgressBar } from "../../studio-ui/primitives/StudioProgressBar"
import { StudioCounterSideToggleDesign } from "../../components/studio-hub/StudioCounterSideToggleDesign"

const BINARY_SKINS = [
  { skin: "solid", label: "SOLID" },
  { skin: "color-swap", label: "COLOR SWAP" },
  { skin: "black-indicator", label: "BLACK" },
  { skin: "white-indicator", label: "WHITE" },
] as const

export const StudioCplTextFieldsSpecimen: React.FC<{ module: "Text Inputs" | "Text Areas" | "Text Boxes" }> = ({ module }) => {
  if (module === "Text Inputs") return (
    <div className="grid min-w-0 gap-2" data-vt-cpl-live-family="text-inputs">
      <div data-vt-library-specimen="StudioTextInput" data-vt-library-component="StudioTextInput">
        <StudioTextInput sizeVariant="standard" aria-label="Text input specimen" placeholder="TYPE HERE" />
      </div>
      <div data-vt-library-specimen="StudioNumberInput" data-vt-library-component="StudioNumberInput">
        <StudioNumberInput sizeVariant="standard" defaultValue={12} aria-label="Number input specimen" />
      </div>
    </div>
  )
  if (module === "Text Areas") return (
    <div data-vt-library-specimen="StudioTextArea" data-vt-library-component="StudioTextArea" data-vt-cpl-live-family="text-areas">
      <StudioTextArea sizeVariant="standard" rows={2} aria-label="Text area specimen" placeholder="TYPE HERE" />
    </div>
  )
  return (
    <div data-vt-library-specimen="StudioTextBox" data-vt-library-component="StudioTextBox" data-vt-cpl-live-family="text-boxes">
      <StudioTextBox size="standard">TEXT BOX CONTENT</StudioTextBox>
    </div>
  )
}

export const StudioCplButtonsSpecimen: React.FC = () => (
  <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2" data-vt-cpl-live-family="buttons">
    <div data-vt-library-specimen="StudioButton" data-vt-library-component="StudioButton">
      <StudioButton sizeVariant="standard" type="button">BUTTON</StudioButton>
    </div>
    <div data-vt-library-specimen="StudioSplitLeftButton" data-vt-library-component="StudioSplitLeftButton">
      <StudioSplitLeftButton sizeVariant="standard" icon={<Sparkles aria-hidden="true" />}>SPLIT LEFT</StudioSplitLeftButton>
    </div>
    <div data-vt-library-specimen="StudioSplitRightButton" data-vt-library-component="StudioSplitRightButton">
      <StudioSplitRightButton sizeVariant="standard" icon={<Settings2 aria-hidden="true" />}>SPLIT RIGHT</StudioSplitRightButton>
    </div>
    <div data-vt-library-specimen="StudioDoubleSplitButton" data-vt-library-component="StudioDoubleSplitButton">
      <StudioDoubleSplitButton sizeVariant="standard" leftIcon={<Check aria-hidden="true" />} rightIcon={<Plus aria-hidden="true" />}>DOUBLE</StudioDoubleSplitButton>
    </div>
  </div>
)

export const StudioCplBinaryControlsSpecimen: React.FC = () => {
  const [switches, setSwitches] = React.useState<Record<string, boolean>>({ "rect-solid": true })
  const [choices, setChoices] = React.useState<Record<string, boolean>>({ "radio-solid": true, "checkbox-solid": true, "x-checkbox-solid": true })
  const choiceRows = [
    { id: "radio", label: "RADIO" },
    { id: "checkbox", label: "CHECKMARK CHECKBOX" },
    { id: "x-checkbox", label: "X CHECKBOX" },
  ]
  return (
    <div className="space-y-3" data-vt-cpl-live-family="binary-controls">
      <div data-vt-library-specimen="StudioSwitch" data-vt-library-component="StudioSwitch" className="space-y-2">
        {([{ shape: "round", label: "ROUND" }, { shape: "rect", label: "RECTANGULAR" }] as const).map((shape) => (
          <section key={shape.shape} className="space-y-2">
            <h4 className="text-[9px] font-black uppercase">{shape.label} SWITCH</h4>
            <div className="flex flex-wrap items-center gap-4">
              {BINARY_SKINS.map((skin) => {
                const key = `${shape.shape}-${skin.skin}`
                return (
                  <div key={key} className="flex flex-col items-center gap-1">
                    <span className="text-[8px] font-black uppercase">{skin.label}</span>
                    <StudioSwitch shape={shape.shape} skin={skin.skin} checked={Boolean(switches[key])} sizeVariant="standard" aria-label={`${shape.label} switch ${skin.label}`} onClick={() => setSwitches((current) => ({ ...current, [key]: !current[key] }))} />
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>
      {choiceRows.map(({ id, label }) => (
        <section key={id} data-vt-library-specimen={id === "radio" ? "StudioRadio" : id === "checkbox" ? "StudioCheckbox" : "StudioXCheckbox"} data-vt-library-component={id === "radio" ? "StudioRadio" : id === "checkbox" ? "StudioCheckbox" : "StudioXCheckbox"} className="space-y-2">
          <h4 className="text-[9px] font-black uppercase">{label}</h4>
          <div className="flex flex-wrap items-center gap-4">
            {BINARY_SKINS.map((skin) => {
              const key = `${id}-${skin.skin}`
              return (
                <div key={key} className="flex flex-col items-center gap-1">
                  <span className="text-[8px] font-black uppercase">{skin.label}</span>
                  {id === "radio" ? (
                    <StudioRadio skin={skin.skin} checked={Boolean(choices[key])} sizeVariant="standard" aria-label={`${label} ${skin.label}`} onClick={() => setChoices((current) => ({ ...current, [key]: !current[key] }))} />
                  ) : id === "checkbox" ? (
                    <StudioCheckbox skin={skin.skin} checked={Boolean(choices[key])} sizeVariant="standard" aria-label={`${label} ${skin.label}`} onClick={() => setChoices((current) => ({ ...current, [key]: !current[key] }))} />
                  ) : (
                    <StudioXCheckbox skin={skin.skin} checked={Boolean(choices[key])} sizeVariant="standard" aria-label={`${label} ${skin.label}`} onClick={() => setChoices((current) => ({ ...current, [key]: !current[key] }))} />
                  )}
                </div>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

export const StudioCplCheckboxCardSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioCheckboxCard" data-vt-library-component="StudioCheckboxCard" className="grid gap-2">
    <StudioCheckboxCard label="Check traffic sources" />
    <StudioCheckboxCard label="Compare CTR by source, not only channel-wide" defaultChecked />
  </div>
)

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

const LAYOUT_ENTRIES = new Map<string, (typeof STUDIO_LAYOUT_BUILDER_ENTRIES)[number]>(STUDIO_LAYOUT_BUILDER_ENTRIES.map((entry) => [entry.id, entry] as const))

export const StudioCplLayoutEntrySpecimen: React.FC<{ entryId: string }> = ({ entryId }) => {
  const entry = LAYOUT_ENTRIES.get(entryId)
  if (!entry) return null
  return (
    <div data-vt-cpl-live-preview={entryId} className="min-w-0">
      {entry.render("standard")}
    </div>
  )
}

export const StudioCplPublishingCardSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioPublishingCard" data-vt-library-component="StudioPublishingCard" className="max-w-full">
    <StudioPublishingCard title="A new video" description="A short production-backed publishing card specimen." />
  </div>
)

export const StudioCplTagInputEditorSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioTagInputEditor" data-vt-library-component="StudioTagInputEditor">
    <StudioTagInputEditor defaultValue={["CREATOR", "HISTORY"]} ariaLabel="Tag input editor specimen" />
  </div>
)

export const StudioCplSegmentedControlsSpecimen: React.FC = () => {
  const [value, setValue] = React.useState("all")
  return (
    <div data-vt-library-specimen="StudioSegmentedButton" data-vt-library-component="StudioSegmentedButton">
      <StudioSegmentedButton
        sizeVariant="standard"
        ariaLabel="Segmented control specimen"
        value={value}
        onValueChange={setValue}
        options={[
          { value: "all", label: "ALL" },
          { value: "shorts", label: "SHORTS" },
          { value: "long", label: "LONG FORM" },
        ]}
      />
    </div>
  )
}

export const StudioCplBadgeSwitchSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioSplitLeftBadgeSwitch" data-vt-library-component="StudioSplitLeftBadgeSwitch">
    <StudioSplitLeftBadgeSwitch label="FEATURED" variant="split-left" defaultChecked />
  </div>
)

export const StudioCplBetaButtonSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioBetaButtonDesignModule" data-vt-library-component="StudioBetaButtonDesignModule">
    <StudioBetaButtonDesignModule />
  </div>
)

export const StudioCplSplitSwitchRowSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioSplitSwitchRow" data-vt-library-component="StudioSplitSwitchRow">
    <StudioSplitSwitchRow label="ENABLE AUTOMATIC MODE" defaultChecked />
  </div>
)

export const StudioCplCounterSideToggleDesignSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioCounterSideToggleDesign" data-vt-library-component="StudioCounterSideToggleDesign">
    <StudioCounterSideToggleDesign />
  </div>
)

export const StudioCplMeterRowSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioMeterRow" data-vt-library-component="StudioMeterRow">
    <StudioMeterRow label="RENDER COMPLETION" value={68} detail="68%" sizeVariant="standard" />
  </div>
)

export const StudioCplProgressBarSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioProgressBar" data-vt-library-component="StudioProgressBar">
    <StudioProgressBar label="UPLOAD" value={68} sizeVariant="standard" />
  </div>
)

export const StudioCplSpectrumTagSpecimen: React.FC = () => (
  <div data-vt-library-specimen="StudioSplitLeftSpectrumTag" data-vt-library-component="StudioSplitLeftSpectrumTag" className="flex flex-wrap items-center gap-2">
    <StudioSplitLeftSpectrumTag size="16px" icon={<Eye />} label="1.2K" spectrumKey="views-cpl" ariaLabel="1.2K views" />
    <StudioSplitLeftSpectrumTag size="16px" icon={<Clock />} label="1:30" spectrumKey="length-cpl" ariaLabel="Length 1:30" />
    <StudioSplitLeftSpectrumTag size="16px" icon={<Calendar />} label="12/4/26" spectrumKey="date-cpl" ariaLabel="Published 12/4/26" />
  </div>
)
