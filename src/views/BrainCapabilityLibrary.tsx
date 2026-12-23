import React, { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Compass, Search, Sparkles } from "lucide-react"
import { BRAIN_CAPABILITY_REGISTRY } from "../services/brain/BrainCapabilityRegistry"
import { capabilityPromptFor } from "../components/brain/BrainCapabilityBrowser"
import { StudioInterModule, StudioSplitTwoLineButton, StudioTextInput } from "../studio-ui"
import { TOOLBOX_PALETTE } from "../styles/toolboxPalette"

const GROUPS = [
  { title: "CHANNEL INSIGHTS", description: "Understand performance, patterns and opportunities in your channel.", ids: ["channel-profile", "signal-anomaly-intelligence", "statistics-intelligence", "algorithm-intelligence", "analytics-diagnosis", "top-performer-mining"] },
  { title: "AUDIENCE & STRATEGY", description: "Clarify who you serve, what viewers value and which goals matter.", ids: ["audience-promise", "goal-coach", "daily-oracle"] },
  { title: "CONTENT & PUBLISHING", description: "Develop ideas, improve discoverability and prepare creator assets.", ids: ["seo-opportunity", "content-generation"] },
  { title: "KNOWLEDGE & RESEARCH", description: "Bring relevant subject knowledge, confirmed context and timely public research into your work.", ids: ["journal-memory", "niche-knowledge", "current-grounding"] },
] as const

const accent = (index: number): React.CSSProperties =>
  ({ "--vt-studio-control-accent": TOOLBOX_PALETTE[index % TOOLBOX_PALETTE.length] }) as React.CSSProperties

export const BrainCapabilityLibrary: React.FC = () => {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const normalized = query.trim().toLowerCase()
  const groups = useMemo(() => GROUPS.map((group) => ({
    ...group,
    capabilities: group.ids
      .map((id) => BRAIN_CAPABILITY_REGISTRY.find((capability) => capability.id === id))
      .filter((capability): capability is (typeof BRAIN_CAPABILITY_REGISTRY)[number] => Boolean(capability))
      .filter((capability) => !normalized || [capability.label, capability.description].some((value) => value.toLowerCase().includes(normalized))),
  })).filter((group) => group.capabilities.length > 0), [normalized])
  const total = groups.reduce((count, group) => count + group.capabilities.length, 0)

  return (
    <main data-vt-brain-capability-library="true" className="mx-auto flex w-full min-w-0 max-w-[1440px] flex-col gap-3 px-2 pb-12 sm:px-4">
      <header className="grid min-w-0 gap-3 border-[3px] border-black bg-[#CCFF00] p-4 shadow-[5px_5px_0_0_#000] sm:p-6">
        <button type="button" onClick={() => navigate("/brain/toolbox")} className="flex w-fit items-center gap-2 text-[10px] font-[1000] uppercase"><ArrowLeft size={16} /> BRAIN TOOLBOX</button>
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center border-[3px] border-black bg-white"><Sparkles size={25} strokeWidth={3} /></span>
          <div className="min-w-0">
            <p className="text-[10px] font-[1000] uppercase tracking-[0.18em]">VIEWTUBE BRAIN</p>
            <h1 className="break-words text-2xl font-[1000] uppercase leading-none tracking-[-0.04em] sm:text-4xl">EXPLORE WHAT YOUR BRAIN CAN DO</h1>
            <p className="mt-2 max-w-3xl text-sm font-bold leading-5">Choose an outcome to explore. Brain prepares a guided request in chat; it checks your access, project context and available information before doing the work.</p>
          </div>
        </div>
        <StudioTextInput type="search" sizeVariant="standard" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search what you want to do" aria-label="Search Brain capabilities" className="w-full min-w-0" />
        <p role="status" aria-live="polite" className="text-[10px] font-[1000] uppercase">{total} CAPABILITIES TO EXPLORE</p>
      </header>

      {groups.length ? groups.map((group, index) => (
        <StudioInterModule key={group.title} title={group.title} description={group.description} startIcon={<Compass size={18} />} sizeVariant="supreme" defaultOpen>
          <div className="grid min-w-0 grid-cols-1 gap-3 p-2 sm:grid-cols-2 sm:p-3 lg:grid-cols-3">
            {group.capabilities.map((capability, itemIndex) => (
              <article key={capability.id} className="grid min-w-0 content-start gap-2 border-[2px] border-black bg-white p-3">
                <div className="min-w-0">
                  <h2 className="text-[11px] font-[1000] uppercase leading-4">{capability.label}</h2>
                  <p className="mt-1 text-xs font-semibold leading-5">{capability.description}</p>
                </div>
                <p className="text-[10px] font-bold leading-4 text-black/65">Brain checks your access, project context and available information when you send the request.</p>
                <StudioSplitTwoLineButton
                  type="button"
                  sizeVariant="standard"
                  icon={<Sparkles aria-hidden="true" />}
                  iconSizeVariant="large"
                  firstLine="PREPARE"
                  secondLine="IN CHAT"
                  className="w-full"
                  style={accent(index * 3 + itemIndex)}
                  onClick={() => navigate("/ai-brain?draft=" + encodeURIComponent(capabilityPromptFor(capability)))}
                />
              </article>
            ))}
          </div>
        </StudioInterModule>
      )) : (
        <StudioInterModule title="NO MATCHES" description="Try a broader phrase or a different creator goal." startIcon={<Search size={18} />} sizeVariant="standard">
          <p className="p-3 text-sm font-bold">No capabilities match “{query}”.</p>
        </StudioInterModule>
      )}
    </main>
  )
}

export default BrainCapabilityLibrary
