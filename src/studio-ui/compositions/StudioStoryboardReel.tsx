import React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { StudioSplitLeftBadge, StudioSquareIconButton } from "../primitives/StudioControls"
import { StudioComponentGrid, StudioComponentGridCell } from "../primitives/StudioComponentGrid"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-storyboard-reel.css"

export interface StudioStoryBeat {
  id: string
  title: string
  media?: React.ReactNode
}

export interface StudioStoryboardReelProps {
  beats: readonly StudioStoryBeat[]
  onReorder: (from: number, to: number) => void
  sizeVariant?: StudioControlSize
}

const chunk = <T,>(list: readonly T[], size: number): T[][] => {
  const out: T[][] = []
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size))
  return out
}

/**
 * Storyboard: numbered beat cells in StudioComponentGrid (shared borders, gap = stroke, 5 columns max).
 * Each cell = split-left badge (beat number + title), 16:9 media, and two square icon buttons to move it.
 * Reorder by the buttons or by dragging a cell onto another cell.
 */
export const StudioStoryboardReel: React.FC<StudioStoryboardReelProps> = ({ beats, onReorder, sizeVariant = "compact" }) => {
  const [dragFrom, setDragFrom] = React.useState<number | null>(null)
  const rows = chunk(beats, 5)
  return (
    <div className="vt-studio-storyboard-reel" data-vt-library-component="StudioStoryboardReel">
      {chunk(rows, 3).map((gridRows, g) => (
        <StudioComponentGrid key={g} cols={Math.max(1, Math.min(5, gridRows[0].length)) as 1 | 2 | 3 | 4 | 5} rows={gridRows.length as 1 | 2 | 3} size={sizeVariant} aria-label="Storyboard beats">
          {gridRows.flatMap((row, r) => row.map((beat, c) => {
            const index = (g * 3 + r) * 5 + c
            return (
              <StudioComponentGridCell key={beat.id} row={r + 1} col={c + 1}>
                <div
                  className="vt-studio-storyboard-reel__beat"
                  draggable
                  data-dragging={dragFrom === index ? "true" : "false"}
                  onDragStart={event => { setDragFrom(index); event.dataTransfer.setData("text/plain", String(index)) }}
                  onDragOver={event => event.preventDefault()}
                  onDrop={event => { event.preventDefault(); if (dragFrom != null && dragFrom !== index) onReorder(dragFrom, index); setDragFrom(null) }}
                  onDragEnd={() => setDragFrom(null)}
                >
                  <StudioSplitLeftBadge icon={<span aria-hidden="true">{index + 1}</span>} sizeVariant={sizeVariant}>{beat.title}</StudioSplitLeftBadge>
                  <div className="vt-studio-storyboard-reel__media">{beat.media}</div>
                  <div className="vt-studio-storyboard-reel__moves">
                    <StudioSquareIconButton label={`Move ${beat.title} earlier`} icon={<ChevronLeft aria-hidden="true" />} sizeVariant={sizeVariant} disabled={index === 0} onClick={() => onReorder(index, index - 1)} />
                    <StudioSquareIconButton label={`Move ${beat.title} later`} icon={<ChevronRight aria-hidden="true" />} sizeVariant={sizeVariant} disabled={index === beats.length - 1} onClick={() => onReorder(index, index + 1)} />
                  </div>
                </div>
              </StudioComponentGridCell>
            )
          }))}
        </StudioComponentGrid>
      ))}
    </div>
  )
}
StudioStoryboardReel.displayName = "StudioStoryboardReel"
