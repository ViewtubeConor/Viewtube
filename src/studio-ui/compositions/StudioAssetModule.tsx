import React from "react"
import { Archive, Box, Check, Film, FileText, Image as ImageIcon, Layers, Lock, Music, Plus, Save, Upload } from "lucide-react"
import {
  StudioSpectrumTag,
  StudioSplitLeftBadge,
  StudioSplitLeftButton,
  StudioSquareIconButton,
  StudioTopSplitModule,
} from "../primitives/StudioControls"
import { StudioTagEditorBox } from "../primitives/StudioTagEditorBox"
import { StudioTextArea } from "../primitives/StudioTextArea"
import { STUDIO_PALETTE } from "../palette"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-asset-module.css"

export type StudioAssetType = "video" | "image" | "audio" | "doc" | "script" | "archive" | "other"
export type StudioAssetLayout = "media" | "square" | "tall" | "half"

export interface StudioAssetModel {
  id: string
  title: string
  type: StudioAssetType
  /** Lifecycle label shown as a ribbon, e.g. "REVIEW". */
  stage?: string
  tags: readonly string[]
  note?: string
  locked?: boolean
  source?: string
  usage?: number
  size?: string
  dims?: string
}

export interface StudioAssetModuleProps {
  asset: StudioAssetModel
  /** media 16:9 (default), square 1:1, tall (portrait, title below), half (audio/doc/script/archive). */
  layout?: StudioAssetLayout
  /** Pair index 0..11; the secondary hue is (index + 6) % 12. Default follows the asset type. */
  hue?: number
  /** Preview content (img, video, canvas). Omit for the type-icon placeholder. */
  media?: React.ReactNode
  selected?: boolean
  onSelectedChange?: (selected: boolean) => void
  onTitleChange?: (title: string) => void
  onNoteSave?: (note: string) => void
  onAddTag?: () => void
  onOpen?: () => void
  sizeVariant?: StudioControlSize
  className?: string
}

const TYPE_ICON: Record<StudioAssetType, React.ReactNode> = {
  video: <Film aria-hidden="true" />,
  image: <ImageIcon aria-hidden="true" />,
  audio: <Music aria-hidden="true" />,
  doc: <FileText aria-hidden="true" />,
  script: <FileText aria-hidden="true" />,
  archive: <Archive aria-hidden="true" />,
  other: <Box aria-hidden="true" />,
}
const TYPE_HUE: Record<StudioAssetType, number> = { video: 7, image: 9, audio: 6, doc: 8, script: 3, archive: 2, other: 0 }

/** Deterministic waveform heights (percent) so the half layout needs no audio decoding. */
const waveform = (seed: string, n = 12) => {
  let h = 0
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return Array.from({ length: n }, (_, i) => 25 + ((h >>> ((i * 3) % 24)) % 70))
}

/**
 * The Vault asset card, built on StudioTopSplitModule (split="double"):
 *   head  = start rail (type icon) + editable title face + end rail (select check)
 *   body  = media + ribbons, tag editor box, note area with a Save split button, meta chips
 * The select check is a real button laid over the end rail (the rail itself is decorative).
 * Layouts change only the body arrangement; the head, rails, strokes and tiers stay canonical.
 */
export const StudioAssetModule: React.FC<StudioAssetModuleProps> = ({
  asset,
  layout = "media",
  hue,
  media,
  selected = false,
  onSelectedChange,
  onTitleChange,
  onNoteSave,
  onAddTag,
  onOpen,
  sizeVariant = "compact",
  className,
}) => {
  const [title, setTitle] = React.useState(asset.title)
  const [note, setNote] = React.useState(asset.note ?? "")
  const [savedNote, setSavedNote] = React.useState(asset.note ?? "")
  const dirty = note !== savedNote
  const primary = hue ?? TYPE_HUE[asset.type]
  const pair = {
    "--pair-a": STUDIO_PALETTE[primary % 12],
    "--pair-b": STUDIO_PALETTE[(primary + 6) % 12],
  } as React.CSSProperties

  const preview = (
    <div className="vt-studio-asset-module__media" data-ratio={layout === "square" || layout === "tall" ? "1:1" : "16:9"}>
      {media ?? <span className="vt-studio-asset-module__placeholder" aria-hidden="true">{TYPE_ICON[asset.type]}</span>}
      {asset.stage ? <span className="vt-studio-asset-module__ribbon" data-side="start"><StudioSpectrumTag label={asset.stage} /></span> : null}
      {asset.locked ? <span className="vt-studio-asset-module__ribbon" data-side="end"><StudioSpectrumTag label="LOCKED" /></span> : null}
    </div>
  )

  const tags = (
    <StudioTagEditorBox sizeVariant="mini" className="vt-studio-asset-module__tags">
      {asset.tags.map(tag => <StudioSpectrumTag key={tag} label={tag} />)}
      <StudioSquareIconButton label="Add tag" icon={<Plus aria-hidden="true" />} sizeVariant="mini" onClick={onAddTag} />
    </StudioTagEditorBox>
  )

  const noteArea = (
    <div className="vt-studio-asset-module__note">
      <StudioTextArea
        aria-label={`Note for ${asset.title}`}
        sizeVariant={sizeVariant === "standard" || sizeVariant === "supreme" ? "compact" : sizeVariant === "micro" ? "mini" : sizeVariant}
        value={note}
        onChange={event => setNote(event.target.value)}
      />
      {dirty ? (
        <span className="vt-studio-asset-module__save">
          <StudioSplitLeftButton
            icon={<Save aria-hidden="true" />}
            sizeVariant="mini"
            onClick={() => { setSavedNote(note); onNoteSave?.(note) }}
          >
            SAVE
          </StudioSplitLeftButton>
        </span>
      ) : null}
    </div>
  )

  const chip = (icon: React.ReactNode, text: string) => (
    <StudioSplitLeftBadge key={text} icon={icon} sizeVariant="mini">{text}</StudioSplitLeftBadge>
  )
  const chips = (
    <div className="vt-studio-asset-module__chips">
      {asset.locked ? chip(<Lock aria-hidden="true" />, "PROTECTED") : null}
      {asset.source ? chip(<Upload aria-hidden="true" />, asset.source.toUpperCase()) : null}
      {asset.usage != null ? chip(<Layers aria-hidden="true" />, `USED ${asset.usage}`) : null}
      {asset.size ? chip(<Box aria-hidden="true" />, asset.size.toUpperCase()) : null}
      {asset.dims ? chip(<ImageIcon aria-hidden="true" />, asset.dims.toUpperCase()) : null}
    </div>
  )

  let body: React.ReactNode
  if (layout === "tall") {
    body = (
      <>
        <div className="vt-studio-asset-module__tall">
          <div className="vt-studio-asset-module__tall-left">{tags}{noteArea}</div>
          {preview}
        </div>
        {chips}
      </>
    )
  } else if (layout === "half") {
    body = (
      <>
        <div className="vt-studio-asset-module__half">
          <div className="vt-studio-asset-module__half-left">{tags}{noteArea}</div>
          <div className="vt-studio-asset-module__half-preview" aria-hidden="true">
            {asset.type === "audio" ? (
              <svg viewBox="0 0 48 24" className="vt-studio-asset-module__wave" preserveAspectRatio="none">
                {waveform(asset.id).map((h, i) => <rect key={i} x={i * 4 + 1} y={12 - (h / 100) * 11} width="2" height={(h / 100) * 22} fill="#000" />)}
              </svg>
            ) : null}
            {TYPE_ICON[asset.type]}
          </div>
        </div>
        {chips}
      </>
    )
  } else {
    body = <>{preview}{tags}{noteArea}{chips}</>
  }

  return (
    <StudioTopSplitModule
      split="double"
      sizeVariant={sizeVariant}
      tone="accent"
      startIcon={TYPE_ICON[asset.type]}
      endIcon={selected ? <Check aria-hidden="true" /> : null}
      title={
        <input
          className="vt-studio-asset-module__title"
          aria-label="Asset title"
          value={title}
          onChange={event => { setTitle(event.target.value); onTitleChange?.(event.target.value) }}
        />
      }
      data-asset-layout={layout}
      data-selected={selected ? "true" : "false"}
      data-vt-library-component="StudioAssetModule"
      className={["vt-studio-asset-module", className].filter(Boolean).join(" ")}
      style={pair}
      onDoubleClick={onOpen}
    >
      <button
        type="button"
        className="vt-studio-asset-module__select"
        aria-pressed={selected}
        aria-label={selected ? "Deselect asset" : "Select asset"}
        onClick={() => onSelectedChange?.(!selected)}
      />
      {body}
    </StudioTopSplitModule>
  )
}
StudioAssetModule.displayName = "StudioAssetModule"
