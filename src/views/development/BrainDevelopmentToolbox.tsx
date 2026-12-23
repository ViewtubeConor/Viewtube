import React from "react"
import { Link } from "react-router-dom"
import {
  Activity,
  Brain,
  Database,
  FileText,
  Gauge,
  MessageSquare,
  Network,
  Search,
  Settings2,
  ShieldCheck,
  Wrench,
} from "lucide-react"
import { BRAIN_CAPABILITY_REGISTRY } from "../../services/brain/BrainCapabilityRegistry"
import { CAPABILITIES } from "../../features/capabilities/registry"
import { SUPER_TOOLS } from "../../services/superToolRegistry"
import { ORACLE_AGENT_PROFILES } from "../../services/oracle/agents"
import { ORACLE_SKILL_SPECS } from "../../services/oracle/registry"
import { ORACLE_TOOL_CONTRACTS } from "../../services/oracle/tools"
import { ORACLE_PROMPT_TEMPLATES } from "../../services/oracle/prompts"
import { API_CAPABILITY_REGISTRY } from "../../services/youtube/apiCapabilityRegistry"
import { BRAIN_PROMPT_FAMILIES } from "../../services/brain/BrainPromptGovernance"
import { GEMINI_CANDIDATE_MODELS, GEMINI_MODEL_REGISTRY } from "../../services/geminiModelGovernance"
import { DEFAULT_BRAIN_USER_CONTROLS, getActiveBrainControlChannel, readBrainUserControls } from "../../services/brain/BrainUserControls"
import { DEFAULT_BRAIN_ENGINE_CONTROLS, readBrainEngineControls } from "../../services/brain/BrainEngineControls"
import { EVIDENCE_OWNER_COVERAGE } from "../../services/brain/EvidenceProducerRegistry"
import { BRAIN_TRACE_EVENT, listBrainTraces, type BrainTrace } from "../../services/brain/BrainTrace"
import { EVIDENCE_EPISTEMIC_STATES } from "../../services/brain/EvidenceRecord"
import { SUBTOOLBOX_RECIPES, TOOLBOX_COMPONENT_REGISTRY } from "../../components/subtoolbox/registry"
import { StudioInterModule, StudioTextInput, StudioTopSplitModule } from "../../studio-ui"

type InventoryMetric = {
  label: string
  value: number
  detail: string
}

const partialRoadmapCount = CAPABILITIES.filter((entry) => entry.classification === "C").length
const unverifiedRoadmapCount = CAPABILITIES.filter((entry) => entry.classification === "unverified").length
const selectableModels = Object.values(GEMINI_MODEL_REGISTRY).filter((entry) => entry.selectable)
const candidateModels = Object.values(GEMINI_CANDIDATE_MODELS)
const unverifiedModels = [...Object.values(GEMINI_MODEL_REGISTRY), ...candidateModels]
  .filter((entry) => entry.availability === "unverified").length
const engineValues = Object.values(DEFAULT_BRAIN_ENGINE_CONTROLS)
const engineSwitchCount = engineValues.filter((value) => typeof value === "boolean").length
const engineThresholdCount = engineValues.filter((value) => typeof value === "number").length
const evidenceOwners = Object.entries(EVIDENCE_OWNER_COVERAGE)
const liveEvidenceOwners = evidenceOwners.filter(([, entry]) => entry.status === "live")
const deferredEvidenceOwners = evidenceOwners.filter(([, entry]) => entry.status === "deferred")
const adapterReadyEvidenceOwners = evidenceOwners.filter(([, entry]) => entry.status === "adapter-ready")

type CapabilityInventoryEntry = {
  id: string
  title: string
  kind: "Runtime capability" | "Roadmap candidate"
  summary: string
  status: string
  details: string
  route?: string
}

export const BRAIN_CAPABILITY_INVENTORY: CapabilityInventoryEntry[] = [
  ...BRAIN_CAPABILITY_REGISTRY.map((entry) => ({
    id: entry.id,
    title: entry.label,
    kind: "Runtime capability" as const,
    summary: entry.description,
    status: `RUNTIME · MAX ${entry.maximumInvocationsPerTurn} INVOCATION(S)`,
    details: `Intents: ${entry.intents.join(", ")} · Channel data: ${entry.requiresChannelData ? "required" : "not required"} · Current research: ${entry.requiresCurrentResearch ? "required" : "not required"}`,
  })),
  ...CAPABILITIES.map((entry) => ({
    id: entry.id,
    title: entry.title,
    kind: "Roadmap candidate" as const,
    summary: entry.userValue,
    status: `ROADMAP · ${entry.classification}`,
    details: `Audit gate: ${entry.auditGate} · Data fields: ${entry.dataFields.join(", ")}`,
    route: entry.route,
  })),
]

export const filterBrainCapabilityInventory = (query: string = ""): CapabilityInventoryEntry[] => {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return BRAIN_CAPABILITY_INVENTORY
  return BRAIN_CAPABILITY_INVENTORY.filter((entry) =>
    [entry.id, entry.title, entry.kind, entry.summary, entry.status, entry.details, entry.route || ""]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery),
  )
}

type ToolInventoryEntry = {
  id: string
  title: string
  kind: string
  summary: string
  status: string
  details: string
}

export const BRAIN_TOOL_INVENTORY: ToolInventoryEntry[] = [
  ...SUPER_TOOLS.map((entry) => ({
    id: entry.id,
    title: entry.title,
    kind: "Super Tool",
    summary: entry.summary,
    status: `${entry.status} · ${entry.visibility}`,
    details: `${entry.category} · ${entry.surface} · ${entry.routes.join(" · ")}`,
  })),
  ...ORACLE_AGENT_PROFILES.map((entry) => ({
    id: entry.agentId,
    title: entry.name,
    kind: "Oracle agent",
    summary: entry.responsibility,
    status: "PROFILE · NOT A LIVE EXECUTION CLAIM",
    details: `Tools: ${entry.allowedToolIds.join(", ")} · Output: ${entry.outputContractRef}`,
  })),
  ...ORACLE_SKILL_SPECS.map((entry) => ({
    id: entry.skillId,
    title: entry.skillId,
    kind: "Oracle skill",
    summary: entry.intent,
    status: `SKILL · ${entry.toolPermissions.join(", ")}`,
    details: `Triggers: ${entry.triggerConditions.join(", ")} · Required: ${entry.requiredInputs.join(", ")}`,
  })),
  ...ORACLE_TOOL_CONTRACTS.map((entry) => ({
    id: entry.toolId,
    title: entry.name,
    kind: "Oracle tool",
    summary: entry.description,
    status: `CONTRACT · ${entry.permission}`,
    details: `Category: ${entry.category} · Input: ${entry.inputSchemaRef} · Output: ${entry.outputSchemaRef}`,
  })),
  ...ORACLE_PROMPT_TEMPLATES.map((entry) => ({
    id: entry.templateId,
    title: entry.templateId,
    kind: "Oracle prompt",
    summary: entry.systemCore,
    status: "TEMPLATE · READ ONLY",
    details: `Agent: ${entry.agentId} · Output contract: ${entry.outputPack}`,
  })),
  ...API_CAPABILITY_REGISTRY.capabilities.map((entry) => ({
    id: entry.key,
    title: entry.key,
    kind: "YouTube API",
    summary: `${entry.sampleAction} · ${entry.endpointPattern}`,
    status: `${entry.enabled ? "ENABLED IN REGISTRY" : "DISABLED"} · ${entry.family}`,
    details: `Scopes: ${entry.requiredScopes.join(", ")} · Accounts: ${entry.supportedAccountContexts.join(", ")} · Fallback: ${entry.fallbackBehavior}`,
  })),
]

export const filterBrainToolInventory = (query: string = ""): ToolInventoryEntry[] => {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) return BRAIN_TOOL_INVENTORY
  return BRAIN_TOOL_INVENTORY.filter((entry) =>
    [entry.id, entry.title, entry.kind, entry.summary, entry.status, entry.details]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery),
  )
}

const INVENTORY_METRICS: InventoryMetric[] = [
  { label: "RUNTIME", value: BRAIN_CAPABILITY_REGISTRY.length, detail: "Canonical reasoning capabilities selected by Brain turns." },
  { label: "ROADMAP", value: CAPABILITIES.length, detail: `${partialRoadmapCount} PARTIAL PREVIEWS · ${unverifiedRoadmapCount} UNVERIFIED candidates.` },
  { label: "SUPER TOOLS", value: SUPER_TOOLS.length, detail: "Product/workbench destinations, not reasoning capabilities." },
  { label: "ORACLE", value: ORACLE_TOOL_CONTRACTS.length, detail: `${ORACLE_AGENT_PROFILES.length} agents · ${ORACLE_SKILL_SPECS.length} skills.` },
  { label: "YOUTUBE API", value: API_CAPABILITY_REGISTRY.capabilities.length, detail: "Data API, Analytics API and Reporting API adapter contracts." },
  { label: "PROMPTS", value: Object.keys(BRAIN_PROMPT_FAMILIES).length, detail: `${ORACLE_PROMPT_TEMPLATES.length} separate Oracle templates.` },
  { label: "MODELS", value: Object.keys(GEMINI_MODEL_REGISTRY).length + candidateModels.length, detail: `${Object.keys(GEMINI_MODEL_REGISTRY).length} registered · ${selectableModels.length} selectable · ${candidateModels.length} candidate · ${unverifiedModels} unverified.` },
  { label: "UI FAMILIES", value: TOOLBOX_COMPONENT_REGISTRY.length, detail: `${Object.keys(SUBTOOLBOX_RECIPES).length} reusable SubToolbox recipes.` },
]

const MetricCard: React.FC<{ metric: InventoryMetric }> = ({ metric }) => (
  <StudioTopSplitModule as="section" sizeVariant="compact" title={<span>{metric.label}</span>} className="min-w-0">
    <div className="grid min-w-0 gap-1 p-2">
      <p className="text-2xl font-[1000] leading-none tabular-nums">{metric.value}</p>
      <p className="text-[10px] font-bold leading-4 text-black/65">{metric.detail}</p>
    </div>
  </StudioTopSplitModule>
)

const ToolInventorySearch: React.FC<{
  query: string
  onQueryChange: (query: string) => void
  matchCount: number
  totalCount: number
}> = ({ query, onQueryChange, matchCount, totalCount }) => (
  <div data-vt-brain-tool-inventory="true" className="grid w-full min-w-0 gap-2">
    <StudioTopSplitModule
      as="section"
      sizeVariant="compact"
      split="none"
      title={<span>SEARCH ALL TOOL CONTRACTS</span>}
      className="w-full min-w-0"
    />
    <label className="text-[10px] font-[1000] uppercase tracking-[0.08em]" htmlFor="brain-tool-inventory-search">
      SEARCH TOOLS, AGENTS, SKILLS, PROMPTS OR API CAPABILITIES
    </label>
    <StudioTextInput
      id="brain-tool-inventory-search"
      sizeVariant="compact"
      value={query}
      onChange={(event) => onQueryChange(event.target.value)}
      placeholder="SEARCH BY NAME OR ID"
      aria-label="Search tools, agents, skills, prompts or API capabilities"
      className="w-full min-w-0"
    />
    <p className="text-[10px] font-bold leading-4 text-black/65">
      Read-only index across {SUPER_TOOLS.length} Super Tool records, {ORACLE_AGENT_PROFILES.length} Oracle agent profiles, {ORACLE_SKILL_SPECS.length} Oracle skills, {ORACLE_TOOL_CONTRACTS.length} Oracle tool contracts, {ORACLE_PROMPT_TEMPLATES.length} Oracle prompts and {API_CAPABILITY_REGISTRY.capabilities.length} YouTube API capabilities. {matchCount} matches of {totalCount}; open Tool Library to inspect records.
    </p>
  </div>
)

const WorkbenchLink: React.FC<{ to: string; title: string; description: string }> = ({ to, title, description }) => (
  <Link
    to={to}
    className="flex min-w-0 flex-col gap-1 border-2 border-black bg-white px-3 py-2 text-black outline-none transition-colors hover:bg-[#EAF5FF] focus-visible:ring-4 focus-visible:ring-black focus-visible:ring-offset-2"
  >
    <span className="text-[11px] font-[1000] uppercase">{title}</span>
    <span className="text-[10px] font-semibold leading-4 text-black/65">{description}</span>
  </Link>
)

const StandardModule: React.FC<{
  title: string
  description: string
  children: React.ReactNode
  defaultOpen?: boolean
}> = ({ title, description, children, defaultOpen = false }) => (
  <StudioInterModule
    title={title}
    description={description}
    sizeVariant="standard"
    defaultOpen={defaultOpen}
    collapsible
    className="w-full min-w-0"
  >
    <div className="grid min-w-0 gap-3 p-3">{children}</div>
  </StudioInterModule>
)

const SupremeModule: React.FC<{
  title: string
  description: string
  icon: React.ReactNode
  children: React.ReactNode
  defaultOpen?: boolean
}> = ({ title, description, icon, children, defaultOpen = false }) => (
  <StudioInterModule
    title={title}
    description={description}
    startIcon={icon}
    sizeVariant="supreme"
    defaultOpen={defaultOpen}
    collapsible
    className="w-full min-w-0"
  >
    <div className="grid w-full min-w-0 gap-3 p-2 sm:p-3">{children}</div>
  </StudioInterModule>
)

const readControlSnapshot = () => {
  const activeChannel = getActiveBrainControlChannel()
  return {
    activeChannelScoped: Boolean(activeChannel),
    user: readBrainUserControls(activeChannel),
    engine: readBrainEngineControls(activeChannel),
  }
}

export const BrainDevelopmentToolbox: React.FC = () => {
  const [toolQuery, setToolQuery] = React.useState("")
  const filteredToolInventory = filterBrainToolInventory(toolQuery)
  const [capabilityQuery, setCapabilityQuery] = React.useState("")
  const filteredCapabilityInventory = filterBrainCapabilityInventory(capabilityQuery)
  const [controlSnapshot, setControlSnapshot] = React.useState(readControlSnapshot)
  const [traces, setTraces] = React.useState<BrainTrace[]>(() => {
    const activeChannel = getActiveBrainControlChannel()
    return activeChannel ? listBrainTraces(activeChannel) : []
  })

  React.useEffect(() => {
    const refreshTraces = () => {
      const activeChannel = getActiveBrainControlChannel()
      setTraces(activeChannel ? listBrainTraces(activeChannel) : [])
    }
    window.addEventListener(BRAIN_TRACE_EVENT, refreshTraces)
    window.addEventListener("vt_brain_active_control_channel_changed", refreshTraces)
    refreshTraces()
    return () => {
      window.removeEventListener(BRAIN_TRACE_EVENT, refreshTraces)
      window.removeEventListener("vt_brain_active_control_channel_changed", refreshTraces)
    }
  }, [])

  React.useEffect(() => {
    const refresh = () => setControlSnapshot(readControlSnapshot())
    window.addEventListener("vt_brain_user_controls_changed", refresh)
    window.addEventListener("vt_brain_engine_controls_changed", refresh)
    window.addEventListener("vt_brain_active_control_channel_changed", refresh)
    return () => {
      window.removeEventListener("vt_brain_user_controls_changed", refresh)
      window.removeEventListener("vt_brain_engine_controls_changed", refresh)
      window.removeEventListener("vt_brain_active_control_channel_changed", refresh)
    }
  }, [])

  return (
  <section
    aria-label="Brain Development Toolbox"
    data-vt-brain-development-toolbox="true"
    className="w-full min-w-0"
  >
    <header className="mb-3 grid min-w-0 gap-1">
      <h2 id="development-brain-toolbox" className="text-xl font-[1000] uppercase tracking-tight">BRAIN DEVELOPMENT TOOLBOX</h2>
      <p className="text-[10px] font-black uppercase tracking-[0.12em] text-black/60">
        System discovery · capability radar · tools · prompts · evidence · traces · models · controls
      </p>
    </header>

    <ToolInventorySearch
      query={toolQuery}
      onQueryChange={setToolQuery}
      matchCount={filteredToolInventory.length}
      totalCount={BRAIN_TOOL_INVENTORY.length}
    />

    <div className="grid w-full min-w-0 grid-cols-1 gap-3">
      <SupremeModule
        title="BRAIN OVERVIEW"
        description="Live registry inventory and current operational limitations."
        icon={<Brain aria-hidden="true" />}
        defaultOpen
      >
        <StandardModule
          title="SYSTEM INVENTORY"
          description="Source-backed counts from the owning registries."
          defaultOpen
        >
          <p className="text-xs font-bold leading-5 text-black/70">
            A registered item is not automatically an operational feature. Each count below comes from its owning registry.
          </p>
          <div className="grid min-w-0 grid-cols-1 gap-2 xl:grid-cols-4">
            {INVENTORY_METRICS.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
          </div>
        </StandardModule>
        <StandardModule title="EXISTING CANONICAL DESTINATIONS" description="Reuse the creator workspace and existing controls instead of creating duplicate destinations." defaultOpen>
          <div className="grid min-w-0 grid-cols-1 gap-2">
            <WorkbenchLink to="/ai-brain" title="CREATOR BRAIN" description="Canonical chat, profile, learning and access workspace." />
            <WorkbenchLink to="/brain-controls" title="BRAIN CONTROLS" description="Creator policy, data access and engine settings." />
            <WorkbenchLink to="/capabilities" title="CAPABILITY HUB" description="Roadmap capability candidates and hidden lab pages." />
          </div>
        </StandardModule>
      </SupremeModule>

      <p className="text-[10px] font-bold leading-4 text-black/55">
        Developer discovery shell only. Registry counts are projected from owning sources; this surface does not execute tools or create a second Brain runtime.
      </p>
    </div>
  </section>
  )
}

export default BrainDevelopmentToolbox
