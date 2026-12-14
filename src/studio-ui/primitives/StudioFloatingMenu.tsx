import React from "react"
import { createPortal } from "react-dom"
import "../../styles/studio-floating-menu.css"

type FloatingMenuPosition = {
  top: number
  left: number
  width: number
  maxHeight: number
}

export interface StudioFloatingMenuProps {
  anchorRef: React.RefObject<HTMLElement | null>
  open: boolean
  contextClassName: string
  sizeVariant?: string
  menuClassName: string
  menuStyle?: React.CSSProperties
  children: React.ReactNode
  id?: string
  menuProps?: Omit<React.HTMLAttributes<HTMLDivElement>, "style" | "className" | "id">
}

/**
 * Shared global layer for every custom Studio dropdown menu.
 * The menu is portalled to document.body so module overflow, grid isolation,
 * and local stacking contexts cannot clip or bury it.
 */
export const StudioFloatingMenu: React.FC<StudioFloatingMenuProps> = ({
  anchorRef,
  open,
  contextClassName,
  sizeVariant,
  menuClassName,
  menuStyle,
  children,
  id,
  menuProps,
}) => {
  const menuRef = React.useRef<HTMLDivElement>(null)
  const [position, setPosition] = React.useState<FloatingMenuPosition | null>(null)

  React.useLayoutEffect(() => {
    if (!open) {
      setPosition(null)
      return
    }
    const anchor = anchorRef.current
    const menu = menuRef.current
    if (!anchor || !menu) return

    const updatePosition = () => {
      const rect = anchor.getBoundingClientRect()
      const computed = window.getComputedStyle(menu)
      const viewportWidth = document.documentElement.clientWidth || window.innerWidth
      const viewportHeight = window.visualViewport?.height ?? window.innerHeight
      const viewportTop = window.visualViewport?.offsetTop ?? 0
      const gutter = 8
      const gap = 4
      const left = Math.max(gutter, Math.min(rect.left, viewportWidth - rect.width - gutter))
      const width = Math.min(rect.width, viewportWidth - gutter * 2)
      const cssMaxHeight = Number.parseFloat(computed.maxHeight)
      const naturalHeight = menu.scrollHeight || 1
      const desiredHeight = Math.min(
        naturalHeight,
        Number.isFinite(cssMaxHeight) ? cssMaxHeight : Number.POSITIVE_INFINITY,
      )
      const below = Math.max(0, viewportTop + viewportHeight - rect.bottom - gutter)
      const above = Math.max(0, rect.top - viewportTop - gutter)
      const placeBelow = below >= Math.min(desiredHeight, 180) || below >= above
      const available = placeBelow ? below : above
      const maxHeight = Math.max(1, Math.min(desiredHeight, available))
      const top = placeBelow
        ? rect.bottom + gap
        : Math.max(viewportTop + gutter, rect.top - maxHeight - gap)

      setPosition({ top, left, width, maxHeight })
    }

    updatePosition()
    window.addEventListener("resize", updatePosition)
    window.addEventListener("scroll", updatePosition, true)
    window.visualViewport?.addEventListener("resize", updatePosition)
    window.visualViewport?.addEventListener("scroll", updatePosition)
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updatePosition) : null
    observer?.observe(anchor)
    observer?.observe(menu)
    return () => {
      window.removeEventListener("resize", updatePosition)
      window.removeEventListener("scroll", updatePosition, true)
      window.visualViewport?.removeEventListener("resize", updatePosition)
      window.visualViewport?.removeEventListener("scroll", updatePosition)
      observer?.disconnect()
    }
  }, [anchorRef, open, children])

  if (!open || typeof document === "undefined") return null

  const anchor = anchorRef.current
  const inheritedVariables: Record<string, string> = {}
  if (anchor) {
    const computed = window.getComputedStyle(anchor)
    for (let index = 0; index < computed.length; index += 1) {
      const property = computed.item(index)
      if (property.startsWith("--vt-") || property.startsWith("--pair-")) {
        inheritedVariables[property] = computed.getPropertyValue(property).trim()
      }
    }
  }

  const menuPositionStyle: React.CSSProperties = {
    position: "relative",
    top: "auto",
    right: "auto",
    bottom: "auto",
    left: "auto",
    width: "100%",
    ...menuStyle,
    maxHeight: position ? `${position.maxHeight}px` : menuStyle?.maxHeight,
    pointerEvents: "auto",
  }

  return createPortal(
    <div
      className="vt-studio-floating-menu-layer"
      style={position ? {
        top: position.top,
        left: position.left,
        width: position.width,
        ...inheritedVariables,
      } as React.CSSProperties : inheritedVariables as React.CSSProperties}
      onPointerDownCapture={event => event.stopPropagation()}
    >
      <div
        className={`vt-studio-floating-menu-context ${contextClassName}`.trim()}
        data-size={sizeVariant}
      >
        <div ref={menuRef} id={id} className={menuClassName} style={menuPositionStyle} {...menuProps}>
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}

StudioFloatingMenu.displayName = "StudioFloatingMenu"
