import type { StudioControlSkin, StudioVerticalWordToggleVariant } from "../../studio-ui/primitives/StudioControls"
import type { StudioControlSize } from "../../studio-ui/tokens"

/** Canonical specimen inputs shared by the Representatives ledger and family modules. */
export const CONFIRMED_SPECIMEN_REGISTRY = {
  word: {
    primitive: "StudioWordToggle",
    sizes: ["60", "44", "28", "20", "12"] as const,
    skins: [
      { skin: "solid", label: "V1 · PRIMARY / SECONDARY" },
      { skin: "color-swap", label: "V2 · PRIMARY ↔ SECONDARY" },
      { skin: "white-indicator", label: "V3 · WHITE INDICATOR" },
      { skin: "black-indicator", label: "V4 · BLACK INDICATOR" },
    ] as const satisfies ReadonlyArray<{ skin: StudioControlSkin; label: string }>,
    initialValue: false,
    nonDefaultSettings: [
      "Horizontal word toggle shows all five canonical size tiers and four documented skins.",
      "Intrinsic width is the explicit source-backed word-toggle exception; each specimen has its own row.",
    ],
    provenance: {
      tsx: "src/studio-ui/primitives/StudioControls.tsx",
      css: "src/styles/studio-control-system.css",
      tokens: "Five canonical size tiers × four horizontal skins; intrinsic width by documented exception.",
      imports: ["src/studio-ui/primitives/StudioControls.tsx"],
    },
    representative: { size: "44", skin: "solid", words: ["WRITE", "CREATE"] as const },
  },
  verticalWord: {
    primitive: "StudioVerticalWordToggle",
    sizes: ["supreme", "standard", "compact", "mini", "micro"] as const satisfies ReadonlyArray<StudioControlSize>,
    variants: [
      { variant: "primary-secondary", label: "PRIMARY / SECONDARY" },
      { variant: "black-fill", label: "BLACK FILL" },
      { variant: "primary-white-handle", label: "PRIMARY + WHITE HANDLE" },
      { variant: "white-fill", label: "WHITE FILL" },
    ] as const satisfies ReadonlyArray<{ variant: StudioVerticalWordToggleVariant; label: string }>,
    initialValue: false,
    nonDefaultSettings: [
      "Vertical word toggle shows all four documented variants at all five canonical size tiers, each with independent state.",
      "Its source-documented intrinsic width follows the longest word plus original horizontal padding; height remains content-driven.",
    ],
    provenance: {
      tsx: "src/studio-ui/primitives/StudioControls.tsx",
      css: "src/styles/studio-control-system.css",
      tokens: "Five canonical size tiers × four vertical variants; content-driven height and intrinsic width.",
      imports: ["src/studio-ui/primitives/StudioControls.tsx"],
    },
    representative: { size: "compact", variant: "primary-secondary", words: ["WRITE", "CREATE"] as const },
  },
} as const
