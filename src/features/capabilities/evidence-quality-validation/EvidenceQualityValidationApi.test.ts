import { describe, expect, it } from "vitest"
import { fetchEvidenceQualityValidation } from "./EvidenceQualityValidationApi"

describe("fetchEvidenceQualityValidation", () => {
  it("returns the canonical deterministic quality report for the active channel", async () => {
    const result = await fetchEvidenceQualityValidation({ channelId: "channel-1" })
    expect(result.channelId).toBe("channel-1")
    expect(result.sourceOwner).toBe("analytics-canon")
    expect(result.report.version).toBe("vt-brain-evidence-quality-v1")
    expect(result.report.scopeMatch).toBe("exact")
    expect(result.report.datasets).toBeInstanceOf(Array)
  })

  it("fails closed for a missing channel scope", async () => {
    const result = await fetchEvidenceQualityValidation({})
    expect(result.report.scopeMatch).toBe("not_requested")
    expect(result.report.confidence).not.toBe("high")
  })
})
