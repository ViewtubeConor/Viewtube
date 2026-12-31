import { describe, expect, it } from "vitest"
import { BRAIN_CAPABILITY_REGISTRY } from "./BrainCapabilityRegistry"
import {
  BRAIN_CAPABILITY_CONTROL_REQUIREMENTS,
  describeBrainCapabilityAvailability,
  summarizeBrainCapabilityAvailability,
} from "./BrainCapabilityAvailability"
import { DEFAULT_BRAIN_USER_CONTROLS } from "./BrainUserControls"

describe("Brain capability availability", () => {
  it("only references registered capabilities and real control flags", () => {
    const ids = new Set(BRAIN_CAPABILITY_REGISTRY.map((capability) => capability.id))
    for (const [id, flags] of Object.entries(BRAIN_CAPABILITY_CONTROL_REQUIREMENTS)) {
      expect(ids.has(id)).toBe(true)
      for (const flag of flags) expect(flag in DEFAULT_BRAIN_USER_CONTROLS).toBe(true)
    }
  })

  it("reports every registered capability as available with default controls", () => {
    const rows = describeBrainCapabilityAvailability(DEFAULT_BRAIN_USER_CONTROLS)
    expect(rows).toHaveLength(BRAIN_CAPABILITY_REGISTRY.length)
    expect(rows.every((row) => row.available && row.blockedBy.length === 0)).toBe(true)
  })

  it("blocks everything when the Brain is disabled", () => {
    const summary = summarizeBrainCapabilityAvailability({ ...DEFAULT_BRAIN_USER_CONTROLS, enabled: false })
    expect(summary.available).toBe(0)
    expect(summary.blocked.every((row) => row.blockedBy.includes("brain_disabled"))).toBe(true)
  })

  it("blocks analytics capabilities and names the control when analytics is off", () => {
    const rows = describeBrainCapabilityAvailability({ ...DEFAULT_BRAIN_USER_CONTROLS, allowAnalytics: false })
    const blocked = rows.filter((row) => !row.available).map((row) => row.id).sort()
    expect(blocked).toEqual([
      "algorithm-intelligence", "analytics-diagnosis", "signal-anomaly-intelligence",
      "statistics-intelligence", "top-performer-mining",
    ])
    expect(rows.find((row) => row.id === "analytics-diagnosis")?.blockedBy).toEqual(["allowAnalytics"])
  })

  it("blocks personalization capabilities when personalization is off", () => {
    const rows = describeBrainCapabilityAvailability({ ...DEFAULT_BRAIN_USER_CONTROLS, personalization: false })
    expect(rows.filter((row) => !row.available).map((row) => row.id).sort())
      .toEqual(["channel-profile", "goal-coach", "journal-memory"])
  })

  it("carries evidence requirements so the UI can show what each capability needs", () => {
    const rows = describeBrainCapabilityAvailability(DEFAULT_BRAIN_USER_CONTROLS)
    expect(rows.every((row) => row.requiredEvidenceSections.length > 0)).toBe(true)
  })
})
