import React from "react"
import { FlipHorizontal2, RotateCw, Undo2, Sun, Contrast, Droplets, Thermometer, Palette, Focus, Grip } from "lucide-react"
import { StudioSlider, StudioSplitLeftBadge, StudioSplitLeftButton } from "../primitives/StudioControls"
import { StudioSegmentedButton } from "../primitives/StudioSegmentedControls"
import type { StudioControlSize } from "../tokens"
import "../../styles/studio-adjustment-sliders.css"

export type StudioAdjustmentKey = "brightness" | "contrast" | "saturation" | "warmth" | "tint" | "sharpness" | "noise"
export type StudioAdjustmentValues = Record<StudioAdjustmentKey, number>
export type StudioCropPreset = "free" | "16:9" | "1:1" | "9:16"

export const STUDIO_ADJUSTMENTS: ReadonlyArray<{ key: StudioAdjustmentKey; label: string; icon: React.ReactNode }> = [
  { key: "brightness", label: "Brightness", icon: <Sun aria-hidden="true" /> },
  { key: "contrast", label: "Contrast", icon: <Contrast aria-hidden="true" /> },
  { key: "saturation", label: "Saturation", icon: <Droplets aria-hidden="true" /> },
  { key: "warmth", label: "Warmth", icon: <Thermometer aria-hidden="true" /> },
  { key: "tint", label: "Tint", icon: <Palette aria-hidden="true" /> },
  { key: "sharpness", label: "Sharpness", icon: <Focus aria-hidden="true" /> },
  { key: "noise", label: "Noise", icon: <Grip aria-hidden="true" /> },
]

export interface StudioAdjustmentSlidersProps {
  values: StudioAdjustmentValues
  onChange: (key: StudioAdjustmentKey, value: number) => void
  crop: StudioCropPreset
  onCropChange: (crop: StudioCropPreset) => void
  onRotate: () => void
  onFlip: () => void
  onReset: () => void
  sizeVariant?: StudioControlSize
}

/**
 * Image workbench controls. Each adjustment is a split-left badge (icon + word) paired with a
 * StudioSlider (double split: reset rail, track, readout rail), range -100..100, reset to 0.
 * Crop presets are a StudioSegmentedButton; rotate, flip and reset are split-left buttons.
 * Pixel work (the canvas) stays in the consumer: this component only reports values.
 */
export const StudioAdjustmentSliders: React.FC<StudioAdjustmentSlidersProps> = ({
  values, onChange, crop, onCropChange, onRotate, onFlip, onReset, sizeVariant = "compact",
}) => (
  <div className="vt-studio-adjustments" data-vt-library-component="StudioAdjustmentSliders">
    <StudioSegmentedButton
      ariaLabel="Crop preset"
      sizeVariant={sizeVariant}
      value={crop}
      onValueChange={value => onCropChange(value as StudioCropPreset)}
      options={[{ value: "free", label: "FREE" }, { value: "16:9", label: "16:9" }, { value: "1:1", label: "1:1" }, { value: "9:16", label: "9:16" }]}
    />
    {STUDIO_ADJUSTMENTS.map(item => (
      <div key={item.key} className="vt-studio-adjustments__row">
        <StudioSplitLeftBadge icon={item.icon} sizeVariant={sizeVariant}>{item.label}</StudioSplitLeftBadge>
        <StudioSlider
          ariaLabel={item.label}
          size={sizeVariant}
          min={-100}
          max={100}
          step={1}
          resetValue={0}
          layout="double"
          leftControls="reset"
          rightControls="readout"
          value={values[item.key]}
          onValueChange={value => onChange(item.key, value)}
        />
      </div>
    ))}
    <div className="vt-studio-adjustments__actions">
      <StudioSplitLeftButton icon={<RotateCw aria-hidden="true" />} sizeVariant={sizeVariant} onClick={onRotate}>ROTATE</StudioSplitLeftButton>
      <StudioSplitLeftButton icon={<FlipHorizontal2 aria-hidden="true" />} sizeVariant={sizeVariant} onClick={onFlip}>FLIP</StudioSplitLeftButton>
      <StudioSplitLeftButton icon={<Undo2 aria-hidden="true" />} sizeVariant={sizeVariant} onClick={onReset}>RESET</StudioSplitLeftButton>
    </div>
  </div>
)
StudioAdjustmentSliders.displayName = "StudioAdjustmentSliders"
