import type { StudioControlSkin, StudioVerticalWordToggleVariant, StudioCounterProps, StudioLeftWordCounterProps } from "../../studio-ui/primitives/StudioControls"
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
  leftWordCounter: {
    primitive: "StudioLeftWordCounter",
    sizes: ["supreme", "standard", "compact", "mini", "micro"] as const satisfies ReadonlyArray<StudioLeftWordCounterProps["size"]>,
    sizeLabels: {
      supreme: "60px SUPREME",
      standard: "44px STANDARD",
      compact: "28px COMPACT",
      mini: "20px MINI",
      micro: "12px MICRO",
    },
    states: [
      { value: 1, label: "ONE · PRIMARY" },
      { value: 2, label: "TWO · SECONDARY" },
      { value: 3, label: "THREE · BLACK / PRIMARY TEXT" },
      { value: 4, label: "FOUR · WHITE / PRIMARY TEXT" },
    ] as const,
    representative: { size: "standard", initialValue: 1 },
    moduleInitialValues: {
      states: [1, 2, 3, 4] as const,
      sizes: [1, 2, 3, 4, 1] as const,
    },
    nonDefaultSettings: [
      "Hold-repeat increment/decrement actions use the shared left-counter timing; disabled and focus states come from the shared counter primitive.",
      "Values wrap FOUR → ONE and ONE → FOUR; face states are primary, secondary, black/primary-text, and white/primary-text.",
      "Word typography is constrained to the available face width so THREE remains readable without ellipsis.",
    ],
    provenance: {
      tsx: "src/studio-ui/primitives/StudioControls.tsx",
      css: "src/styles/studio-control-system.css + src/styles/studio-control-word-counter.css",
      tokens: "60px / 44px / 28px / 20px / 12px · four-state cyclic domain · shared left-counter hold-repeat",
      imports: ["src/studio-ui/primitives/StudioControls.tsx", "src/styles/studio-control-word-counter.css"],
    },
  },
  counter: {
    primitive: "StudioCounter",
    sizes: ["supreme", "standard", "compact", "mini", "micro"] as const satisfies ReadonlyArray<StudioControlSize>,
    sizeLabels: {
      supreme: "60px SUPREME",
      standard: "44px STANDARD",
      compact: "28px COMPACT",
      mini: "20px MINI",
      micro: "12px MICRO",
    },
    layouts: ["left", "right", "double"] as const satisfies ReadonlyArray<NonNullable<StudioCounterProps["layout"]>>,
    min: 0,
    max: 100,
    step: 1,
    representativeSize: "standard" as const,
    representativeInitialValues: { left: 12, right: 36, double: 24 },
    moduleInitialValues: {
      left: [22, 22, 3, 3, 7],
      right: [22, 22, 3, 3, 7],
      double: [22, 22, 3, 3, 7],
    },
    nonDefaultSettings: [
      "One counter family with three visual layouts: Split Left, Split Right, and Double Split; all expose the same bounded numeric increment/decrement behavior.",
      "Split Left places the vertically divided up/down action rail on the left; Split Right mirrors it on the right; Double Split uses left/right horizontal action cells at both ends.",
      "All layouts share the Studio split-shell geometry, five canonical size tiers, hold-repeat behavior, and 0–100 specimen range.",
      "Split Left, Split Right, and Double Split are layout variants of the single StudioCounter primitive; no separate counter design families are catalogued.",
      "The stepper chevron action is imported from the double-split word counter: one shared chevron button at 82% of the control height with a 3.75 stroke, transparent faces, and no rail border.",
    ],
    provenance: {
      tsx: "src/studio-ui/primitives/StudioControls.tsx",
      css: "src/styles/studio-control-system.css + src/styles/studio-split-foundation.css",
      tokens: "60px / 44px / 28px / 20px / 12px · shared split-shell · left / right / double layouts · bounded numeric stepping.",
      imports: ["src/studio-ui/primitives/StudioControls.tsx"],
    },
  },
} as const
