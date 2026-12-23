import React, { useMemo, useState } from "react"
import { Activity, ArrowRight, CircuitBoard, Filter, Gauge, Layers, ShieldAlert } from "lucide-react"
import { ToolboxScaffold } from "../../components/Toolbox"
import { StudioCollapsingSplitModule, StudioSplitLeftBadge, getStudioToolboxPaletteColors } from "../../studio-ui"
import {
  BRAIN_CAPABILITY_EVIDENCE_REQUIREMENTS,
  BRAIN_CAPABILITY_REGISTRY,
  selectBrainCapabilities,
} from "../../services/brain/BrainCapabilityRegistry"
import { resolveBrainTaskProfile, type BrainTaskProfile } from "../../services/brain/BrainTaskProfileRegistry"
import {
  EVIDENCE_OWNER_COVERAGE,
  getDeferredEvidenceOwners,
  getProducibleEvidenceOwners,
  type EvidenceOwnerCoverageStatus,
} from "../../services/brain/EvidenceProducerRegistry"
import { TASK_EVIDENCE_REQUIREMENTS } from "../../services/brain/BrainTaskEvidenceRequirements"
import type { AIBrainContextSnapshot } from "../../services/aiBrainCommandInterface"
import type { EvidenceOwner } from "../../services/brain/EvidenceRecord"

/**
 * Brain Signal Path Lab
 *
 * Independent Development workbench. Interprets the Brain as a turn-bound signal path:
 * message → task profile → capability selection → evidence owners → readiness gate → answer or gap.
 * Read-only. No model calls, no settings writes, no second runtime.
 */

const SAMPLE_PROMPTS = [
  "Why did my best video work and how do I repeat it?",
  "Draft three pinned comments for my latest upload",
  "What should I publish this week to grow subscribers?",
  "Show me SEO title opportunities for my niche",
  "Daily oracle for today",
] as const

const emptySnapshot = (videoCount: number): AIBrainContextSnapshot =>
  ({
    inferredProfile: {
      status: videoCount > 0 ? "ready" : "missing",
      videoCount,
      niche: videoCount > 0 ? "example niche" : "",
      contentPillars: [],
      topicClusters: [],
      topEvidenceVideos: [],
    },
    evidencePack: {
      id: "signal-path-lab",
      channelId: "lab",
      intent: "strategy",
      dataStatus: videoCount > 0 ? "ready" : "missing",
      items: [],
      evidenceIds: [],
      missingInputs: videoCount > 0 ? [] : ["channel videos"],
      availableMetrics: [],
      capturedAt: new Date().toISOString(),
    },
    channel: null,
    brain: {},
    vtSync: { capturedAt: null, diagnostics: { status: "unknown", coverage: 0, warnings: [] } },
    sourceStatuses: {},
  }) as unknown as AIBrainContextSnapshot

const pairStyle = (index: number): React.CSSProperties => {
  const colors = getStudioToolboxPaletteColors(index)
  return { "--pair-a": colors.header, "--pair-b": colors.icon } as React.CSSProperties
}

const statusTone = (status: EvidenceOwnerCoverageStatus): string => {
  if (status === "live") return "Live producer"
  if (status === "adapter-ready") return "Adapter ready"
  return "Deferred"
}

const PipelineStage: React.FC<{ n: number; label: string; detail: string }> = ({ n, label, detail }) => (
  <div className="min-w-0 border-[2px] border-black bg-white p-2 shadow-[2px_2px_0_0_#000]">
    <div className="flex items-center gap-2">
      <span className="flex h-6 w-6 items-center justify-center border-2 border-black bg-[#CCFF00] text-[11px] font-[1000]">
        {n}
      </span>
      <strong className="text-[11px] font-[1000] uppercase tracking-wide">{label}</strong>
    </div>
    <p className="mt-1 break-words text-[11px] font-bold leading-4 text-black/70">{detail}</p>
  </div>
)

const OwnerRow: React.FC<{ owner: EvidenceOwner }> = ({ owner }) => {
  const row = EVIDENCE_OWNER_COVERAGE[owner]
  return (
    <li className="grid min-w-0 gap-1 border border-black/30 bg-[#f8f8f4] p-2">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <code className="text-[11px] font-black">{owner}</code>
        <StudioSplitLeftBadge sizeVariant="micro">{statusTone(row.status)}</StudioSplitLeftBadge>
      </div>
      <p className="break-words text-[10px] font-bold leading-4 text-black/65">{row.reason}</p>
      {row.producerFile ? (
        <p className="break-all text-[9px] font-bold text-black/45">{row.producerFile}</p>
      ) : null}
    </li>
  )
}

export const BrainSignalPathLab: React.FC = () => {
  const [prompt, setPrompt] = useState<string>(SAMPLE_PROMPTS[0])
  const [assumeVideos, setAssumeVideos] = useState(true)

  const task: BrainTaskProfile = useMemo(() => resolveBrainTaskProfile(prompt), [prompt])
  const snapshot = useMemo(() => emptySnapshot(assumeVideos ? 12 : 0), [assumeVideos])
  const selected = useMemo(
    () =>
      selectBrainCapabilities({
        channelId: "signal-path-lab",
        userText: prompt,
        snapshot,
        maximum: 8,
      }),
    [prompt, snapshot],
  )

  const gatedOwners = TASK_EVIDENCE_REQUIREMENTS[task.id] ?? []
  const liveOwners = getProducibleEvidenceOwners()
  const deferredOwners = getDeferredEvidenceOwners()

  const capabilityEvidenceGaps = selected.flatMap((cap) => {
    const required = BRAIN_CAPABILITY_EVIDENCE_REQUIREMENTS[cap.id] ?? []
    return required.map((section) => ({ capabilityId: cap.id, section }))
  })

  return (
    <ToolboxScaffold
      title="Brain Signal Path Lab"
      subtitle="Turn-bound signal path: message → task profile → capabilities → evidence owners → readiness gate. Read-only diagnostic; does not call the model."
      icon={<CircuitBoard size={36} strokeWidth={3} />}
      paletteIndex={3}
      collapsible={true}
      isOpenInitial={true}
      persistenceId="development-brain-signal-path-lab"
      helpText="This lab treats the Brain as a pipeline of pure functions, not a registry inventory. Type a creator message (or pick a sample) to see which task profile and capabilities would attach, which evidence owners are live vs deferred, and which task profiles hard-gate the model when required owners are missing."
    >
      <div className="grid min-w-0 gap-3 bg-[#f3f4f6] p-3 sm:p-4">
        <section className="grid min-w-0 gap-2 border-[3px] border-black bg-white p-3 shadow-[3px_3px_0_0_#000]">
          <div className="flex flex-wrap items-center gap-2">
            <Activity size={18} strokeWidth={3} aria-hidden="true" />
            <h3 className="text-xs font-[1000] uppercase tracking-wider">Probe a message</h3>
          </div>
          <label className="grid gap-1">
            <span className="text-[10px] font-black uppercase text-black/55">Creator message</span>
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              rows={3}
              className="min-h-[72px] w-full resize-y border-[2px] border-black bg-[#f8f8f4] p-2 text-[13px] font-bold leading-5 text-black outline-none focus:ring-2 focus:ring-black"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setPrompt(sample)}
                className="border-2 border-black bg-white px-2 py-1 text-[10px] font-black uppercase shadow-[2px_2px_0_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_0_#000]"
              >
                {sample.length > 42 ? `${sample.slice(0, 40)}…` : sample}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-[11px] font-bold">
            <input
              type="checkbox"
              checked={assumeVideos}
              onChange={(event) => setAssumeVideos(event.target.checked)}
              className="h-4 w-4 border-2 border-black"
            />
            Assume channel has video evidence (affects capabilities that require channel data)
          </label>
        </section>

        <section className="grid min-w-0 gap-2 border-[3px] border-black bg-[#CCFF00] p-3 shadow-[3px_3px_0_0_#000]">
          <div className="flex flex-wrap items-center gap-2">
            <Gauge size={18} strokeWidth={3} aria-hidden="true" />
            <h3 className="text-xs font-[1000] uppercase tracking-wider">Resolved signal for this probe</h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <StudioSplitLeftBadge sizeVariant="micro">Task: {task.id}</StudioSplitLeftBadge>
            <StudioSplitLeftBadge sizeVariant="micro">Intent: {task.intent}</StudioSplitLeftBadge>
            <StudioSplitLeftBadge sizeVariant="micro">Mode: {task.answerMode}</StudioSplitLeftBadge>
            {task.assetKind ? (
              <StudioSplitLeftBadge sizeVariant="micro">Asset: {task.assetKind}</StudioSplitLeftBadge>
            ) : null}
            <StudioSplitLeftBadge sizeVariant="micro">{selected.length} capabilities selected</StudioSplitLeftBadge>
            {gatedOwners.length ? (
              <StudioSplitLeftBadge sizeVariant="micro">Gate: {gatedOwners.join(", ")}</StudioSplitLeftBadge>
            ) : (
              <StudioSplitLeftBadge sizeVariant="micro">Gate: unconstrained</StudioSplitLeftBadge>
            )}
          </div>
          {selected.length ? (
            <ul className="flex flex-wrap gap-1">
              {selected.map((cap) => (
                <li key={cap.id}>
                  <StudioSplitLeftBadge sizeVariant="micro">{cap.label}</StudioSplitLeftBadge>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[11px] font-bold text-black/70">
              No capabilities selected (Brain disabled for channel, or filters excluded every match).
            </p>
          )}
        </section>

        <StudioCollapsingSplitModule
          title="Turn pipeline stages"
          split="double"
          startIcon={<ArrowRight aria-hidden="true" />}
          sizeVariant="standard"
          defaultOpen={true}
          style={pairStyle(3)}
        >
          <div className="grid gap-2 p-2 sm:grid-cols-2 lg:grid-cols-3">
            <PipelineStage n={1} label="Task profile" detail={`resolveBrainTaskProfile maps the message to ${task.id} (${task.intent} → ${task.answerMode}).`} />
            <PipelineStage n={2} label="Capability selection" detail={`${selected.length} of ${BRAIN_CAPABILITY_REGISTRY.length} registry entries match intent, controls, and channel-data gates.`} />
            <PipelineStage n={3} label="Evidence intake" detail={`${liveOwners.length} live owners can supply records; ${deferredOwners.length} deferred owners never appear as empty — they are not read.`} />
            <PipelineStage n={4} label="Assessment" detail="assessBrainEvidence builds per-owner dossiers and a single verdict (contradictory > insufficient > partial > complete)." />
            <PipelineStage n={5} label="Readiness gate" detail={gatedOwners.length ? `This task requires usable ${gatedOwners.join(" + ")}. Missing or conflicting owners set fallbackReason=insufficient_evidence and skip the model.` : "This task is unconstrained: the model still answers even when evidence is thin."} />
            <PipelineStage n={6} label="Answer path" detail="Complete answer, degraded answer, or gap sentence. Action bridge can propose pending packets but is not yet wired into the chat surface." />
          </div>
        </StudioCollapsingSplitModule>

        <StudioCollapsingSplitModule title="Selected capabilities & declared evidence sections" split="double" startIcon={<Layers aria-hidden="true" />} sizeVariant="standard" defaultOpen={true} style={pairStyle(4)}>
          <div className="grid gap-2 p-2">
            {selected.length === 0 ? (
              <p className="text-[12px] font-bold text-black/70">Nothing selected for this probe.</p>
            ) : (
              <ul className="grid gap-2 sm:grid-cols-2">
                {selected.map((cap) => {
                  const sections = BRAIN_CAPABILITY_EVIDENCE_REQUIREMENTS[cap.id] ?? []
                  return (
                    <li key={cap.id} className="grid gap-1 border-[2px] border-black bg-white p-2">
                      <div className="flex flex-wrap items-start justify-between gap-1">
                        <strong className="text-[12px] font-[1000]">{cap.label}</strong>
                        <code className="text-[9px] font-black text-black/50">{cap.id}</code>
                      </div>
                      <p className="text-[11px] font-bold leading-4 text-black/70">{cap.description}</p>
                      <p className="text-[9px] font-black uppercase text-black/45">Intents: {cap.intents.join(" · ")}</p>
                      {sections.length ? (
                        <div className="flex flex-wrap gap-1">
                          {sections.map((section) => (
                            <StudioSplitLeftBadge key={section} sizeVariant="micro">{section}</StudioSplitLeftBadge>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[10px] font-bold text-black/50">No declared evidence sections.</p>
                      )}
                    </li>
                  )
                })}
              </ul>
            )}
            {capabilityEvidenceGaps.length ? (
              <p className="border border-black/25 bg-[#f8f8f4] p-2 text-[10px] font-bold leading-4 text-black/65">
                Declared sections are selection metadata and prompt packaging hints. Only task-profile required owners in TASK_EVIDENCE_REQUIREMENTS hard-block the model call.
              </p>
            ) : null}
          </div>
        </StudioCollapsingSplitModule>

        <StudioCollapsingSplitModule title={`Full capability registry (${BRAIN_CAPABILITY_REGISTRY.length})`} split="double" startIcon={<Filter aria-hidden="true" />} sizeVariant="standard" defaultOpen={false} style={pairStyle(5)}>
          <ul className="grid gap-1.5 p-2 sm:grid-cols-2">
            {BRAIN_CAPABILITY_REGISTRY.map((cap) => {
              const isSelected = selected.some((item) => item.id === cap.id)
              return (
                <li key={cap.id} className={`grid gap-0.5 border p-2 ${isSelected ? "border-[2px] border-black bg-[#CCFF00]" : "border-black/25 bg-white"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <strong className="text-[11px] font-[1000]">{cap.label}</strong>
                    {isSelected ? <StudioSplitLeftBadge sizeVariant="micro">On this probe</StudioSplitLeftBadge> : null}
                  </div>
                  <code className="text-[9px] font-black text-black/50">{cap.id}</code>
                  <p className="text-[10px] font-bold leading-4 text-black/65">{cap.description}</p>
                </li>
              )
            })}
          </ul>
        </StudioCollapsingSplitModule>

        <StudioCollapsingSplitModule title={`Evidence owners · ${liveOwners.length} live · ${deferredOwners.length} deferred`} split="double" startIcon={<ShieldAlert aria-hidden="true" />} sizeVariant="standard" defaultOpen={true} style={pairStyle(6)}>
          <div className="grid gap-3 p-2 lg:grid-cols-2">
            <div className="grid gap-1.5">
              <h4 className="text-[10px] font-[1000] uppercase tracking-wider">Live / producible</h4>
              <ul className="grid gap-1.5">{liveOwners.map((owner) => <OwnerRow key={owner} owner={owner} />)}</ul>
            </div>
            <div className="grid gap-1.5">
              <h4 className="text-[10px] font-[1000] uppercase tracking-wider">Deferred (not read)</h4>
              <ul className="grid gap-1.5">{deferredOwners.map((owner) => <OwnerRow key={owner} owner={owner} />)}</ul>
            </div>
          </div>
        </StudioCollapsingSplitModule>

        <StudioCollapsingSplitModule title="Task profiles that hard-gate the model" split="double" startIcon={<Gauge aria-hidden="true" />} sizeVariant="standard" defaultOpen={false} style={pairStyle(7)}>
          <div className="grid gap-2 p-2">
            <p className="text-[11px] font-bold leading-4 text-black/70">
              Only these task profiles refuse to call the model when required owners are missing or conflicting. Every other profile answers in a degraded form on purpose.
            </p>
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {Object.entries(TASK_EVIDENCE_REQUIREMENTS).map(([profileId, owners]) => (
                <li key={profileId} className="border-[2px] border-black bg-white p-2">
                  <strong className="text-[11px] font-[1000] uppercase">{profileId}</strong>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {(owners ?? []).map((owner) => (
                      <StudioSplitLeftBadge key={owner} sizeVariant="micro">{owner}</StudioSplitLeftBadge>
                    ))}
                  </div>
                  {task.id === profileId ? <p className="mt-1 text-[10px] font-black uppercase text-black/55">Active for this probe</p> : null}
                </li>
              ))}
            </ul>
          </div>
        </StudioCollapsingSplitModule>

        <p className="border border-black/20 bg-white px-2 py-1.5 text-[10px] font-bold leading-4 text-black/55">
          Lab boundaries: pure client resolution only. Does not open a channel, write controls, run producers, or invent missing metrics. Capability selection still depends on live Brain user controls for the lab channel id; if Brain is disabled globally, selection stays empty.
        </p>
      </div>
    </ToolboxScaffold>
  )
}

export default BrainSignalPathLab
