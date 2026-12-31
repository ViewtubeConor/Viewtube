import { BRAIN_CAPABILITY_EVIDENCE_REQUIREMENTS, BRAIN_CAPABILITY_REGISTRY } from "./BrainCapabilityRegistry"
import type { BrainUserControls } from "./BrainUserControls"

type ControlFlag = Exclude<keyof BrainUserControls, "enabled">

/**
 * Declarative map of creator controls each capability depends on.
 * Mirrors the gating previously hard-coded in BrainCapabilityRegistry
 * (personalization and analytics) so behavior stays identical; extend here
 * (e.g. allowProjects for daily-oracle) only with an explicit behavior PR.
 */
export const BRAIN_CAPABILITY_CONTROL_REQUIREMENTS: Readonly<Record<string, readonly ControlFlag[]>> = {
  "channel-profile": ["personalization"],
  "journal-memory": ["personalization"],
  "goal-coach": ["personalization"],
  "statistics-intelligence": ["allowAnalytics"],
  "algorithm-intelligence": ["allowAnalytics"],
  "signal-anomaly-intelligence": ["allowAnalytics"],
  "analytics-diagnosis": ["allowAnalytics"],
  "top-performer-mining": ["allowAnalytics"],
}

export interface BrainCapabilityAvailability {
  id: string
  label: string
  available: boolean
  /** "brain_disabled" or the control flags that are switched off. */
  blockedBy: string[]
  requiredEvidenceSections: readonly string[]
  requiresChannelData: boolean
  requiresCurrentResearch: boolean
}

export const describeBrainCapabilityAvailability = (
  controls: BrainUserControls,
): BrainCapabilityAvailability[] =>
  BRAIN_CAPABILITY_REGISTRY.map((capability) => {
    const blockedBy: string[] = []
    if (!controls.enabled) blockedBy.push("brain_disabled")
    for (const flag of BRAIN_CAPABILITY_CONTROL_REQUIREMENTS[capability.id] || []) {
      if (!controls[flag]) blockedBy.push(flag)
    }
    return {
      id: capability.id,
      label: capability.label,
      available: blockedBy.length === 0,
      blockedBy,
      requiredEvidenceSections: BRAIN_CAPABILITY_EVIDENCE_REQUIREMENTS[capability.id] || [],
      requiresChannelData: Boolean(capability.requiresChannelData),
      requiresCurrentResearch: Boolean(capability.requiresCurrentResearch),
    }
  })

export const summarizeBrainCapabilityAvailability = (
  controls: BrainUserControls,
): { total: number; available: number; blocked: Array<{ id: string; blockedBy: string[] }> } => {
  const rows = describeBrainCapabilityAvailability(controls)
  return {
    total: rows.length,
    available: rows.filter((row) => row.available).length,
    blocked: rows.filter((row) => !row.available).map(({ id, blockedBy }) => ({ id, blockedBy })),
  }
}
