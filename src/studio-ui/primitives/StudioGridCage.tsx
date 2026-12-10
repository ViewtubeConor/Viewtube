import * as React from "react"
import { STUDIO_CONTROL_SIZE_CONTRACT, type StudioControlSize } from "../tokens"

/**
 * Layout Stack · Skeleton Grid Cage.
 *
 * An invisible, featureless substrate that divides a rectangle into up to four
 * rows and four columns and arbitrates the strokes between its members.
 *
 * Stroke model: members keep their own borders. Each cell after the first in a
 * row is pulled left by exactly one tier stroke, and each cell after the first
 * in a column is pulled up by exactly one tier stroke. Adjacent borders then
 * occupy the same pixels instead of sitting side by side, so a seam reads as one
 * stroke of the tier thickness rather than two. The perimeter is the outer
 * members' own borders, because the cage paints nothing itself.
 *
 * Inside a cage every member loses its corner radius and its secondary focus
 * outline stroke; focus is carried by the existing fill and text state.
 */

export type StudioGridCageSize = StudioControlSize

export type StudioGridCageProps = {
  size?: StudioGridCageSize
  rows?: number
  columns?: number
  /** Explicit row heights in px. Omit to size rows from their tallest member. */
  rowHeights?: number[]
  /** Stretch shorter members to their row height instead of leaving slack. */
  stretchRows?: boolean
  ariaLabel?: string
  className?: string
  children?: React.ReactNode
}

export type StudioGridCageCellProps = {
  row: number
  column: number
  rowSpan?: number
  columnSpan?: number
  className?: string
  children?: React.ReactNode
}

const CAGE_MAX_TRACKS = 4

const clampTrack = (value: number | undefined, fallback: number) => {
  const resolved = Number.isFinite(value) ? Math.round(value as number) : fallback
  return Math.min(CAGE_MAX_TRACKS, Math.max(1, resolved))
}

export const StudioGridCage: React.FC<StudioGridCageProps> = ({
  size = "standard",
  rows = 1,
  columns = 1,
  rowHeights,
  stretchRows = false,
  ariaLabel,
  className,
  children,
}) => {
  const rowCount = clampTrack(rows, 1)
  const columnCount = clampTrack(columns, 1)
  const stroke = STUDIO_CONTROL_SIZE_CONTRACT[size].stroke
  const heights = rowHeights?.slice(0, rowCount)

  const style = {
    "--vt-cage-stroke": `${stroke}px`,
    "--vt-cage-columns": columnCount,
    "--vt-cage-rows": rowCount,
    "--vt-cage-overhang": `${(columnCount - 1) * stroke}px`,
    gridTemplateRows: heights && heights.length === rowCount
      ? heights.map(height => `${height}px`).join(" ")
      : undefined,
  } as React.CSSProperties

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      data-vt-grid-cage="true"
      data-vt-grid-cage-size={size}
      data-vt-grid-cage-rows={rowCount}
      data-vt-grid-cage-columns={columnCount}
      className={["vt-studio-grid-cage", className].filter(Boolean).join(" ")}
      style={style}
    >
      {React.Children.toArray(children).map((child, index) => {
        if (!React.isValidElement<StudioGridCageCellProps>(child)) return child
        const row = Math.min(rowCount, Math.max(1, child.props.row ?? 1))
        const column = Math.min(columnCount, Math.max(1, child.props.column ?? 1))
        const rowSpan = Math.min(rowCount - row + 1, Math.max(1, child.props.rowSpan ?? 1))
        const columnSpan = Math.min(columnCount - column + 1, Math.max(1, child.props.columnSpan ?? 1))
        return React.cloneElement(child, {
          key: child.key ?? `cell-${index}`,
          "data-vt-cage-row-height": heights?.[row - 1],
          "data-vt-cage-stretch": stretchRows ? "true" : undefined,
          row,
          column,
          rowSpan,
          columnSpan,
        } as Partial<StudioGridCageCellProps> & Record<string, unknown>)
      })}
    </div>
  )
}

StudioGridCage.displayName = "StudioGridCage"

export const StudioGridCageCell: React.FC<StudioGridCageCellProps & Record<string, unknown>> = ({
  row = 1,
  column = 1,
  rowSpan = 1,
  columnSpan = 1,
  className,
  children,
  ...rest
}) => {
  const rowHeight = rest["data-vt-cage-row-height"] as number | undefined
  const stretch = rest["data-vt-cage-stretch"] === "true"

  const style: React.CSSProperties & Record<string, string | number | undefined> = {
    gridRow: `${row} / span ${rowSpan}`,
    gridColumn: `${column} / span ${columnSpan}`,
  }
  if (rowHeight !== undefined) {
    style["--vt-cage-row-h"] = `${rowHeight}px`
    if (stretch) style["--vt-studio-control-height"] = `${rowHeight}px`
  }

  return (
    <div
      data-vt-grid-cage-cell="true"
      data-vt-cage-row={row}
      data-vt-cage-column={column}
      data-vt-cage-row-span={rowSpan}
      data-vt-cage-column-span={columnSpan}
      data-vt-cage-row-start={row === 1 ? "true" : "false"}
      data-vt-cage-column-start={column === 1 ? "true" : "false"}
      data-vt-cage-row-height={rowHeight}
      data-vt-cage-stretch={stretch ? "true" : undefined}
      className={["vt-studio-grid-cage__cell", className].filter(Boolean).join(" ")}
      style={style}
    >
      <div className="vt-studio-grid-cage__member" data-vt-cage-member="true">
        {children}
      </div>
    </div>
  )
}

StudioGridCageCell.displayName = "StudioGridCageCell"
