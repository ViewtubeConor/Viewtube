import React from "react"
import { Check, Plus, Settings2, Sparkles } from "lucide-react"
import {
  StudioActionButton,
  StudioButton,
  StudioCheckbox,
  StudioCircleIconButton,
  StudioDoubleSplitButton,
  StudioDropdown,
  StudioRadio,
  StudioSplitLeftButton,
  StudioSplitRightButton,
  StudioSquareIconButton,
  StudioSwitch,
  StudioTwoLineButton,
  StudioWordToggle,
  StudioXCheckbox,
  type StudioDropdownOption,
} from "./StudioControls"
import { StudioTextInput } from "./StudioTextInput"
import { StudioTextArea } from "./StudioTextArea"
import { StudioInterModule } from "./StudioInterModule"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-layout-builder.css"

export type StudioLayoutBuilderWidth = "full" | "1/2" | "1/3" | "1/4"

export interface StudioLayoutBuilderEntry {
  /** Stable id used by the picker and by the stored layout. */
  id: string
  label: string
  /** Renders the real production primitive at the chosen size bracket. */
  render: (size: StudioControlSize) => React.ReactNode
  /** Intrinsic controls keep their own size; the rest share the row width. */
  intrinsic?: boolean
}

const SIZE_OPTIONS: StudioDropdownOption[] = [
  { value: "supreme", label: "SUPREME · 60" },
  { value: "standard", label: "STANDARD · 44" },
  { value: "compact", label: "COMPACT · 28" },
  { value: "mini", label: "MINI · 20" },
  { value: "micro", label: "MICRO · 12" },
]

const WIDTH_OPTIONS: StudioDropdownOption[] = [
  { value: "full", label: "FULL WIDTH" },
  { value: "1/2", label: "1/2 COLUMN" },
  { value: "1/3", label: "1/3 COLUMN" },
  { value: "1/4", label: "1/4 COLUMN" },
]

const WORD_TOGGLE_SIZE: Record<StudioControlSize, "60" | "44" | "28" | "20" | "12"> = {
  supreme: "60", standard: "44", compact: "28", mini: "20", micro: "12",
}

const LiveSwitch: React.FC<{ size: StudioControlSize }> = ({ size }) => {
  const [on, setOn] = React.useState(false)
  return <StudioSwitch shape="rect" checked={on} onClick={() => setOn(value => !value)} sizeVariant={size} aria-label="Switch" />
}
const LiveWordToggle: React.FC<{ size: StudioControlSize }> = ({ size }) => {
  const [value, setValue] = React.useState(false)
  return <StudioWordToggle value={value} onValueChange={setValue} words={["OFF", "ON"]} size={WORD_TOGGLE_SIZE[size]} aria-label="Word toggle" />
}

/** Production primitives and components that can be placed in a layout. */
export const STUDIO_LAYOUT_BUILDER_ENTRIES: readonly StudioLayoutBuilderEntry[] = [
  { id: "button", label: "Button", render: size => <StudioButton sizeVariant={size}>BUTTON</StudioButton> },
  { id: "action-button", label: "Action Button", render: size => <StudioActionButton sizeVariant={size}>ACTION</StudioActionButton> },
  { id: "split-left-button", label: "Split Left Button", render: size => <StudioSplitLeftButton sizeVariant={size} icon={<Sparkles aria-hidden="true" />}>SPLIT LEFT</StudioSplitLeftButton> },
  { id: "split-right-button", label: "Split Right Button", render: size => <StudioSplitRightButton sizeVariant={size} icon={<Settings2 aria-hidden="true" />}>SPLIT RIGHT</StudioSplitRightButton> },
  { id: "double-split-button", label: "Double Split Button", render: size => <StudioDoubleSplitButton sizeVariant={size} leftIcon={<Check aria-hidden="true" />} rightIcon={<Sparkles aria-hidden="true" />}>DOUBLE</StudioDoubleSplitButton> },
  { id: "two-line-button", label: "Two Line Button", render: size => <StudioTwoLineButton sizeVariant={size} firstLine="FIRST" secondLine="SECOND" /> },
  { id: "square-icon-button", label: "Square Icon Button", intrinsic: true, render: size => <StudioSquareIconButton sizeVariant={size} icon={<Plus aria-hidden="true" />} label="ADD" aria-label="Square icon button" /> },
  { id: "circle-icon-button", label: "Circle Icon Button", intrinsic: true, render: size => <StudioCircleIconButton sizeVariant={size} icon={<Check aria-hidden="true" />} label="CONFIRM" aria-label="Circle icon button" /> },
  { id: "text-input", label: "Text Input", render: size => <StudioTextInput sizeVariant={size} aria-label="Text input" placeholder="TYPE HERE" /> },
  { id: "text-area", label: "Text Area", render: size => <StudioTextArea sizeVariant={size} rows={2} aria-label="Text area" placeholder="TYPE HERE" /> },
  {
    id: "dropdown", label: "Dropdown",
    render: size => <StudioDropdown sizeVariant={size} ariaLabel="Dropdown" placeholder="SELECT" options={[{ value: "a", label: "OPTION A" }, { value: "b", label: "OPTION B" }]} />,
  },
  { id: "switch", label: "Switch", intrinsic: true, render: size => <LiveSwitch size={size} /> },
  { id: "word-toggle", label: "Word Toggle", intrinsic: true, render: size => <LiveWordToggle size={size} /> },
  { id: "radio", label: "Radio", intrinsic: true, render: size => <StudioRadio sizeVariant={size} aria-label="Radio" /> },
  { id: "checkbox", label: "Checkbox", intrinsic: true, render: size => <StudioCheckbox sizeVariant={size} aria-label="Checkbox" /> },
  { id: "x-checkbox", label: "X Checkbox", intrinsic: true, render: size => <StudioXCheckbox sizeVariant={size} aria-label="X checkbox" /> },
]

interface PlacedItem { key: number; entryId: string }

export interface StudioLayoutBuilderProps {
  /** Starting size bracket for every component in the layout. */
  defaultSize?: StudioControlSize
  /** Starting width of the layout inside the module. */
  defaultWidth?: StudioLayoutBuilderWidth
  /** Override the component list; defaults to the production set. */
  entries?: readonly StudioLayoutBuilderEntry[]
  title?: React.ReactNode
  className?: string
}

/**
 * Module + tool for composing a component layout from production primitives.
 * Pick a component, ADD places it at the right end of the current row, NEW ROW starts a row.
 * The size bracket applies to every placed component; the width sets the layout to the full
 * module or a 1/2, 1/3 or 1/4 column. Layout only: every component keeps its own contract.
 */
export const StudioLayoutBuilder: React.FC<StudioLayoutBuilderProps> = ({
  defaultSize = "standard", defaultWidth = "full", entries = STUDIO_LAYOUT_BUILDER_ENTRIES, title = "LAYOUT BUILDER", className,
}) => {
  const [selected, setSelected] = React.useState(entries[0]?.id ?? "")
  const [size, setSize] = React.useState<StudioControlSize>(defaultSize)
  const [width, setWidth] = React.useState<StudioLayoutBuilderWidth>(defaultWidth)
  const [rows, setRows] = React.useState<PlacedItem[][]>([[]])
  const nextKey = React.useRef(1)

  const entryOptions = React.useMemo<StudioDropdownOption[]>(() => entries.map(entry => ({ value: entry.id, label: entry.label.toUpperCase() })), [entries])
  const byId = React.useMemo(() => new Map(entries.map(entry => [entry.id, entry])), [entries])

  const add = () => {
    if (!byId.has(selected)) return
    const item = { key: nextKey.current++, entryId: selected }
    setRows(current => current.map((row, index) => index === current.length - 1 ? [...row, item] : row))
  }
  const newRow = () => setRows(current => current[current.length - 1].length ? [...current, []] : current)
  const clear = () => { setRows([[]]); nextKey.current = 1 }

  const lastRowEmpty = rows[rows.length - 1].length === 0
  const isEmpty = rows.length === 1 && lastRowEmpty

  return (
    <StudioInterModule title={title} collapsible={false} sizeVariant="standard" className={["vt-studio-layout-builder", className].filter(Boolean).join(" ")}>
      <div className="vt-studio-layout-builder__body" data-vt-studio-layout-builder="true">
        <div className="vt-studio-layout-builder__toolbar" role="group" aria-label="Layout builder controls">
          <div className="vt-studio-layout-builder__picker">
            <StudioDropdown value={selected} onChange={setSelected} options={entryOptions} ariaLabel="Component to add" placeholder="SELECT COMPONENT" />
          </div>
          <StudioButton type="button" onClick={add} aria-label="Add selected component to the current row">ADD</StudioButton>
          <StudioButton type="button" onClick={newRow} disabled={lastRowEmpty} aria-label="Start a new row">NEW ROW</StudioButton>
          <StudioButton type="button" onClick={clear} disabled={isEmpty} aria-label="Clear the layout">CLEAR</StudioButton>
        </div>
        <div className="vt-studio-layout-builder__options" role="group" aria-label="Layout options">
          <label className="vt-studio-layout-builder__option">
            <span>SIZE BRACKET</span>
            <StudioDropdown value={size} onChange={value => setSize(value as StudioControlSize)} options={SIZE_OPTIONS} ariaLabel="Size bracket" />
          </label>
          <label className="vt-studio-layout-builder__option">
            <span>GRID WIDTH</span>
            <StudioDropdown value={width} onChange={value => setWidth(value as StudioLayoutBuilderWidth)} options={WIDTH_OPTIONS} ariaLabel="Grid width" />
          </label>
        </div>
        <div className="vt-studio-layout-builder__canvas" data-width={width} data-size={size} data-empty={isEmpty || undefined} aria-label="Layout canvas" role="group">
          {isEmpty ? <p className="vt-studio-layout-builder__empty">PICK A COMPONENT, THEN PRESS ADD.</p> : rows.map((row, rowIndex) => (
            <div className="vt-studio-layout-builder__row" data-row={rowIndex + 1} key={rowIndex}>
              {row.map(item => {
                const entry = byId.get(item.entryId)
                return entry ? (
                  <div className="vt-studio-layout-builder__item" data-intrinsic={entry.intrinsic || undefined} data-entry={entry.id} key={item.key}>
                    {entry.render(size)}
                  </div>
                ) : null
              })}
            </div>
          ))}
        </div>
      </div>
    </StudioInterModule>
  )
}
StudioLayoutBuilder.displayName = "StudioLayoutBuilder"
