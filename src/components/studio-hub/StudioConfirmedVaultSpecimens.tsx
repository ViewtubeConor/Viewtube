import React from "react"
import { Activity, Upload } from "lucide-react"
import {
  StudioAdjustmentSliders, StudioAssetModule, StudioMeterRow, StudioProgressBar, StudioSettingsPanel,
  StudioSplitSwitchRow, StudioStoryboardReel, StudioSubToolboxMaker,
} from "../../studio-ui"
import type { StudioAdjustmentKey, StudioAdjustmentValues, StudioAssetLayout, StudioCropPreset, StudioStoryBeat, StudioVaultSettings } from "../../studio-ui"

const LAYOUTS: readonly StudioAssetLayout[] = ["media", "square", "tall", "half"] as const
const ZERO: StudioAdjustmentValues = { brightness: 0, contrast: 0, saturation: 0, warmth: 0, tint: 0, sharpness: 0, noise: 0 } as StudioAdjustmentValues

export type ConfirmedVaultSpecimenId =
  | "StudioSplitSwitchRow" | "StudioProgressBar" | "StudioMeterRow" | "StudioSettingsPanel"
  | "StudioAssetModule" | "StudioStoryboardReel" | "StudioAdjustmentSliders" | "StudioSubToolboxMaker"

export interface ConfirmedVaultSpecimensProps {
  /** Render only the requested building block when mounting an individual library row or family module. */
  only?: readonly ConfirmedVaultSpecimenId[]
}

/** Standard-size representatives of the Vault building blocks. Same pattern as ConfirmedNewDesignSpecimens. */
export const ConfirmedVaultSpecimens: React.FC<ConfirmedVaultSpecimensProps> = ({ only }) => {
  const includes = (id: ConfirmedVaultSpecimenId) => !only || only.includes(id);
  const [sw, setSw] = React.useState({ a: true, b: false })
  const [settings, setSettings] = React.useState<StudioVaultSettings>({ showHints: true, protectFinals: true, autoTag: false, columns: 3, tier: "compact" })
  const [beats, setBeats] = React.useState<StudioStoryBeat[]>([
    { id: "b1", title: "HOOK" }, { id: "b2", title: "SETUP" }, { id: "b3", title: "PAYOFF" },
  ])
  const [adj, setAdj] = React.useState<StudioAdjustmentValues>(ZERO)
  const [crop, setCrop] = React.useState<StudioCropPreset>("16:9" as StudioCropPreset)
  const [made, setMade] = React.useState("")
  const reorder = (from: number, to: number) => setBeats(cur => { const n = [...cur]; const [m] = n.splice(from, 1); n.splice(to, 0, m); return n })

  return (
    <div className="vt-confirmed-vault-specimens" style={{ display: "grid", gap: 16 }}>
      {includes("StudioSplitSwitchRow") && (
      <div data-vt-library-specimen="StudioSplitSwitchRow" data-vt-specimen-size="standard">
              <small>SPLIT SWITCH ROW · START / END RAIL · STANDARD</small>
              <div style={{ display: "grid", gap: 8 }}>
                <StudioSplitSwitchRow sizeVariant="standard" label="Show hints" switchSide="left" checked={sw.a} onCheckedChange={v => setSw(s => ({ ...s, a: v }))} />
                <StudioSplitSwitchRow sizeVariant="standard" label="Compact cards" switchSide="right" checked={sw.b} onCheckedChange={v => setSw(s => ({ ...s, b: v }))} />
              </div>
            </div>
    )}
      {includes("StudioProgressBar") && (
      <div data-vt-library-specimen="StudioProgressBar" data-vt-specimen-size="standard">
              <small>PROGRESS BAR · PROVISIONAL · STANDARD</small>
              <div style={{ display: "grid", gap: 8 }}>
                <StudioProgressBar aria-label="Upload" sizeVariant="standard" icon={<Upload aria-hidden="true" />} label="Upload" value={32} />
                <StudioProgressBar aria-label="Asset generation" sizeVariant="standard" icon={<Activity aria-hidden="true" />} value={68} segments={10} />
              </div>
            </div>
    )}
      {includes("StudioMeterRow") && (
      <div data-vt-library-specimen="StudioMeterRow" data-vt-specimen-size="standard">
              <small>METER ROW · LED + SEGMENTED PROGRESS · STANDARD</small>
              <div style={{ display: "grid", gap: 8 }}>
                <StudioMeterRow sizeVariant="standard" label="Tagged" value={9} total={10} />
                <StudioMeterRow sizeVariant="standard" label="Alt text" value={3} total={10} state="attention" />
              </div>
            </div>
    )}
      {includes("StudioSettingsPanel") && (
      <div data-vt-library-specimen="StudioSettingsPanel" data-vt-specimen-size="standard">
              <small>SETTINGS PANEL · COLLAPSING SPLIT MODULE · STANDARD</small>
              <StudioSettingsPanel sizeVariant="standard" settings={settings} onChange={p => setSettings(s => ({ ...s, ...p }))} defaultOpen />
            </div>
    )}
      {includes("StudioAssetModule") && (
      <div data-vt-library-specimen="StudioAssetModule" data-vt-specimen-size="standard">
              <small>ASSET MODULE · MEDIA / SQUARE / TALL / HALF · STANDARD</small>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 12 }}>
                {LAYOUTS.map((layout, i) => (
                  <StudioAssetModule key={layout} layout={layout} hue={i * 3} sizeVariant="standard"
                    asset={{ id: layout, title: `${layout} asset`, type: layout === "half" ? "audio" : "video", tags: ["HOOK", "B-ROLL"], note: "" }} />
                ))}
              </div>
            </div>
    )}
      {includes("StudioStoryboardReel") && (
      <div data-vt-library-specimen="StudioStoryboardReel" data-vt-specimen-size="standard">
              <small>STORYBOARD REEL · COMPONENT GRID · STANDARD</small>
              <StudioStoryboardReel beats={beats} onReorder={reorder} sizeVariant="standard" />
            </div>
    )}
      {includes("StudioAdjustmentSliders") && (
      <div data-vt-library-specimen="StudioAdjustmentSliders" data-vt-specimen-size="standard">
              <small>ADJUSTMENT SLIDERS · STANDARD</small>
              <StudioAdjustmentSliders values={adj} onChange={(k: StudioAdjustmentKey, v: number) => setAdj(c => ({ ...c, [k]: v }))}
                crop={crop} onCropChange={setCrop} onRotate={() => undefined} onFlip={() => undefined} onReset={() => setAdj(ZERO)} sizeVariant="standard" />
            </div>
    )}
      {includes("StudioSubToolboxMaker") && (
      <div data-vt-library-specimen="StudioSubToolboxMaker" data-vt-specimen-size="standard">
              <small>SUB-TOOLBOX MAKER · STANDARD{made ? ` · CREATED ${made}` : ""}</small>
              <StudioSubToolboxMaker sizeVariant="standard" onCreate={c => setMade(c.name.toUpperCase())} />
            </div>
    )}
    </div>
  )
}
