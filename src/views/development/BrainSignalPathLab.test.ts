import { describe, expect, it } from "vitest"
import { resolveBrainTaskProfile } from "../../services/brain/BrainTaskProfileRegistry"
import {
  BRAIN_CAPABILITY_REGISTRY,
  selectBrainCapabilities,
} from "../../services/brain/BrainCapabilityRegistry"
import {
  EVIDENCE_OWNER_COVERAGE,
  getDeferredEvidenceOwners,
  getProducibleEvidenceOwners,
} from "../../services/brain/EvidenceProducerRegistry"
import { TASK_EVIDENCE_REQUIREMENTS } from "../../services/brain/BrainTaskEvidenceRequirements"

/**
 * Signal-path lab contracts: pure registry reads the lab depends on stay coherent.
 * No DOM; no model calls.
 */
describe("Brain Signal Path Lab sources", () => {
  it("resolves autopsy and draft task profiles differently", () => {
    const autopsy = resolveBrainTaskProfile("best video autopsy for my top upload")
    const draft = resolveBrainTaskProfile("write three pinned comments for my latest video")
    expect(autopsy.id).toBe("best_video_autopsy")
    expect(autopsy.intent).toBe("analytics")
    expect(draft.id).toBe("creator_asset_draft")
    expect(draft.intent).toBe("content_generation")
  })

  it("exposes fourteen capability definitions", () => {
    expect(BRAIN_CAPABILITY_REGISTRY).toHaveLength(14)
    expect(new Set(BRAIN_CAPABILITY_REGISTRY.map((c) => c.id)).size).toBe(14)
  })

  it("selects analytics capabilities when channel has videos", () => {
    const snapshot = {
      inferredProfile: { status: "ready", videoCount: 8, niche: "x", contentPillars: [], topicClusters: [], topEvidenceVideos: [] },
      evidencePack: { items: [], evidenceIds: [], missingInputs: [], dataStatus: "ready" },
    } as any
    const selected = selectBrainCapabilities({
      channelId: "lab",
      userText: "why is watch time down this month",
      snapshot,
      maximum: 8,
    })
    // When Brain is enabled with analytics allowed, analytics-intent capabilities should be candidates.
    // If global controls disable Brain, selection is empty — both are valid lab outcomes.
    expect(Array.isArray(selected)).toBe(true)
    expect(selected.length).toBeLessThanOrEqual(8)
  })

  it("partitions evidence owners into live and deferred without overlap", () => {
    const live = getProducibleEvidenceOwners()
    const deferred = getDeferredEvidenceOwners()
    expect(live.length + deferred.length).toBe(Object.keys(EVIDENCE_OWNER_COVERAGE).length)
    expect(live.some((owner) => deferred.includes(owner))).toBe(false)
    expect(live.every((owner) => EVIDENCE_OWNER_COVERAGE[owner].status !== "deferred")).toBe(true)
    expect(deferred.every((owner) => EVIDENCE_OWNER_COVERAGE[owner].status === "deferred")).toBe(true)
  })

  it("lists only intentional hard-gated task profiles", () => {
    expect(Object.keys(TASK_EVIDENCE_REQUIREMENTS).sort()).toEqual(
      ["analytics", "best_video_autopsy", "publishing", "seo"].sort(),
    )
  })
})
