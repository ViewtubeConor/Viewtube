import React, { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, BookOpen, Save } from "lucide-react"
import { useBrain } from "../context/useBrain"
import type { ChannelContextProfile } from "../context/ChannelContextProfile"
import { loadAiBrainContext, saveAiBrainContext } from "../services/aiBrainContext"
import { StudioButton, StudioInterModule, StudioTextArea, StudioTextInput } from "../studio-ui"

const cleanList = (value: string): string[] =>
  value.split(/[\n,]/).map(item => item.trim()).filter(Boolean)

export const BrainKnowledgeWorkspace: React.FC = () => {
  const navigate = useNavigate()
  const { authState } = useBrain()
  const channelId = authState.channelId || authState.channelHandle || null
  const channelLabel = authState.channelName || authState.channelHandle || "selected channel"
  const [draft, setDraft] = useState<ChannelContextProfile>(() =>
    loadAiBrainContext(channelId, channelLabel, [authState.channelHandle]).channelContext,
  )
  const [saved, setSaved] = useState<ChannelContextProfile>(() =>
    loadAiBrainContext(channelId, channelLabel, [authState.channelHandle]).channelContext,
  )
  const [status, setStatus] = useState("Changes are saved only when you choose Save.")
  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved])

  useEffect(() => {
    const reload = () => {
      const next = loadAiBrainContext(channelId, channelLabel, [authState.channelHandle]).channelContext
      setDraft(next)
      setSaved(next)
      setStatus("Loaded the saved context for this channel.")
    }
    reload()
    window.addEventListener("vt_creator_channel_context_updated", reload)
    window.addEventListener("storage", reload)
    return () => {
      window.removeEventListener("vt_creator_channel_context_updated", reload)
      window.removeEventListener("storage", reload)
    }
  }, [channelId, channelLabel, authState.channelHandle])

  const save = () => {
    if (!channelId) {
      setStatus("Connect or select a channel before saving channel-specific Brain context.")
      return
    }
    try {
      const next = saveAiBrainContext({ channelContext: draft }, channelId).channelContext
      setDraft(next)
      setSaved(next)
      setStatus("Saved to the selected channel.")
    } catch {
      setStatus("The context could not be saved. Your existing saved information has not been replaced.")
    }
  }

  const updateIdentity = (key: "name" | "description" | "niche", value: string) =>
    setDraft(current => ({ ...current, identity: { ...current.identity, [key]: value } }))
  const updateAudience = (key: "idealViewer" | "transformation" | "problem", value: string) =>
    setDraft(current => ({ ...current, audience: { ...current.audience, [key]: value } }))
  const updateGoals = (key: "primaryGoal" | "successDefinition", value: string) =>
    setDraft(current => ({ ...current, goals: { ...current.goals, [key]: value } }))
  const updateContent = (key: "recurringSeriesName" | "recurringSeriesDescription", value: string) =>
    setDraft(current => ({ ...current, content: { ...current.content, [key]: value } }))

  return (
    <main data-vt-brain-knowledge-workspace="true" className="mx-auto grid w-full min-w-0 max-w-[1100px] gap-3 px-2 pb-12 sm:px-4">
      <header className="grid min-w-0 gap-3 border-[3px] border-black bg-[#CCFF00] p-4 shadow-[5px_5px_0_0_#000] sm:p-6">
        <button type="button" onClick={() => navigate("/brain/toolbox")} className="flex w-fit items-center gap-2 text-[10px] font-[1000] uppercase"><ArrowLeft size={16} /> BRAIN TOOLBOX</button>
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center border-[3px] border-black bg-white"><BookOpen size={24} aria-hidden="true" /></span>
          <div className="min-w-0">
            <p className="text-[10px] font-[1000] uppercase tracking-[0.18em]">VIEWTUBE BRAIN / PERSONAL CONTEXT</p>
            <h1 className="text-2xl font-[1000] uppercase leading-none tracking-tight sm:text-4xl">KNOWLEDGE & MEMORY</h1>
            <p className="mt-2 max-w-3xl text-sm font-bold leading-5">Tell Brain what matters about your channel, audience, goals and creative direction. This is the creator context Brain can use to make its help more relevant.</p>
          </div>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-black bg-white p-3">
        <div className="min-w-0">
          <p className="text-[10px] font-[1000] uppercase">SAVED CONTEXT SCOPE</p>
          <p className="text-xs font-bold">{channelId ? channelLabel : "No channel selected"}</p>
        </div>
        <StudioButton type="button" sizeVariant="standard" tone="primary" disabled={!channelId || !dirty} onClick={save}><Save size={15} /> SAVE BRAIN CONTEXT</StudioButton>
      </div>

      <StudioInterModule title="YOUR CHANNEL" description="The identity and subject area Brain should understand." startIcon={<BookOpen size={18} />} sizeVariant="supreme" defaultOpen>
        <div className="grid min-w-0 gap-3 p-3">
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Channel name
            <StudioTextInput sizeVariant="standard" value={draft.identity.name || ""} onChange={event => updateIdentity("name", event.target.value)} placeholder="Your channel name" className="w-full" />
          </label>
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">What your channel is about
            <StudioTextArea sizeVariant="standard" rows={3} value={draft.identity.description || ""} onChange={event => updateIdentity("description", event.target.value)} placeholder="Describe what you make and why viewers should care." className="w-full" />
          </label>
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Main topic or niche
            <StudioTextInput sizeVariant="standard" value={draft.identity.niche || ""} onChange={event => updateIdentity("niche", event.target.value)} placeholder="Your main subject area" className="w-full" />
          </label>
        </div>
      </StudioInterModule>

      <StudioInterModule title="YOUR AUDIENCE" description="Who you make content for and what they want to achieve." sizeVariant="supreme" defaultOpen>
        <div className="grid min-w-0 gap-3 p-3">
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Your ideal viewer
            <StudioTextArea sizeVariant="standard" rows={2} value={draft.audience.idealViewer || ""} onChange={event => updateAudience("idealViewer", event.target.value)} placeholder="Who watches your content?" className="w-full" />
          </label>
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">What they want to get from your content
            <StudioTextArea sizeVariant="standard" rows={2} value={draft.audience.transformation || ""} onChange={event => updateAudience("transformation", event.target.value)} placeholder="What should viewers understand, feel or be able to do?" className="w-full" />
          </label>
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Problems or questions they bring
            <StudioTextArea sizeVariant="standard" rows={2} value={draft.audience.problem || ""} onChange={event => updateAudience("problem", event.target.value)} placeholder="What are they trying to solve or learn?" className="w-full" />
          </label>
        </div>
      </StudioInterModule>

      <StudioInterModule title="YOUR GOALS" description="The outcomes that should guide Brain's recommendations." sizeVariant="supreme" defaultOpen>
        <div className="grid min-w-0 gap-3 p-3">
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Main goal
            <StudioTextInput sizeVariant="standard" value={draft.goals.primaryGoal || ""} onChange={event => updateGoals("primaryGoal", event.target.value)} placeholder="What matters most right now?" className="w-full" />
          </label>
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">How you define success
            <StudioTextArea sizeVariant="standard" rows={2} value={draft.goals.successDefinition || ""} onChange={event => updateGoals("successDefinition", event.target.value)} placeholder="What would meaningful progress look like?" className="w-full" />
          </label>
        </div>
      </StudioInterModule>

      <StudioInterModule title="YOUR CREATIVE DIRECTION" description="Recurring formats and creative commitments worth keeping in context." sizeVariant="supreme" defaultOpen>
        <div className="grid min-w-0 gap-3 p-3">
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Recurring series or format
            <StudioTextInput sizeVariant="standard" value={draft.content.recurringSeriesName || ""} onChange={event => updateContent("recurringSeriesName", event.target.value)} placeholder="Series name or format" className="w-full" />
          </label>
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Describe the format
            <StudioTextArea sizeVariant="standard" rows={3} value={draft.content.recurringSeriesDescription || ""} onChange={event => updateContent("recurringSeriesDescription", event.target.value)} placeholder="Describe the format, viewer payoff and what makes it distinctive." className="w-full" />
          </label>
          <label className="grid min-w-0 gap-1 text-[10px] font-[1000] uppercase">Priority themes
            <StudioTextArea sizeVariant="standard" rows={3} value={(draft.content.priorityThemes || []).join("\n")} onChange={event => setDraft(current => ({ ...current, content: { ...current.content, priorityThemes: cleanList(event.target.value) } }))} placeholder="One theme per line" className="w-full" />
          </label>
        </div>
      </StudioInterModule>

      <div className="grid min-w-0 gap-2 border-2 border-black bg-white p-3">
        <p className="text-xs font-bold leading-5">Changes are saved only when you choose Save. Brain uses this channel-scoped context subject to your Brain settings and the information available for each request.</p>
        <p role="status" aria-live="polite" className="text-xs font-[1000]">{status}</p>
        {!channelId ? <p className="text-xs font-bold">Connect or select a channel before saving channel-specific context.</p> : <p className="text-[10px] font-bold text-black/60">Saved to the selected channel: {channelLabel}</p>}
        <StudioButton type="button" sizeVariant="standard" tone="primary" disabled={!channelId || !dirty} onClick={save}><Save size={15} /> SAVE BRAIN CONTEXT</StudioButton>
      </div>
    </main>
  )
}

export default BrainKnowledgeWorkspace
