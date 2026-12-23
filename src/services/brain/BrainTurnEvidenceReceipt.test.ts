import { describe, expect, it } from "vitest"
import {
  assessmentVerdictLabel,
  readTurnEvidenceAssessment,
  readTurnEvidenceQuestionPlan,
  readTurnEvidenceSourceReads,
  sourceReadStatusLabel,
} from "./BrainTurnEvidenceReceipt"

describe("BrainTurnEvidenceReceipt", () => {
  it("reads source-read rows without inventing missing fields", () => {
    const reads = readTurnEvidenceSourceReads({
      evidenceSourceReads: [
        { owner: "outcomes", status: "empty", recordCount: 0 },
        {
          owner: "publishing",
          status: "not_scoped",
          recordCount: 0,
          reason: "no_content_build",
          label: "publish_transactions",
        },
      ],
    })
    expect(reads).toEqual([
      { owner: "outcomes", status: "empty", recordCount: 0 },
      {
        owner: "publishing",
        status: "not_scoped",
        recordCount: 0,
        reason: "no_content_build",
        label: "publish_transactions",
      },
    ])
    expect(sourceReadStatusLabel("empty")).toBe("Empty")
    expect(sourceReadStatusLabel("not_scoped")).toBe("Not in scope")
  })

  it("rejects malformed source-read metadata", () => {
    expect(readTurnEvidenceSourceReads({ evidenceSourceReads: [{ owner: "vault" }] })).toBeUndefined()
    expect(readTurnEvidenceSourceReads({})).toBeUndefined()
  })

  it("reads a saved assessment snapshot", () => {
    const assessment = readTurnEvidenceAssessment({
      evidenceAssessment: {
        verdict: "insufficient",
        value: "0 of 1 sources usable; 2 of 2 records unusable.",
        meaning: ["Missing sources: analytics-canon; claims that depend on them cannot be supported."],
        total: 2,
        unusableCount: 2,
        unresolvedLinkCount: 0,
      },
    })
    expect(assessment?.verdict).toBe("insufficient")
    expect(assessmentVerdictLabel("insufficient")).toBe("Insufficient")
  })

  it("reads a saved question plan", () => {
    const plan = readTurnEvidenceQuestionPlan({
      evidenceQuestionPlan: {
        channelId: "ch-1",
        blockedOwners: ["analytics-canon"],
        degradedOwners: [],
        questions: [
          {
            id: "q1",
            owner: "analytics-canon",
            kind: "connect_source",
            question: "Connect analytics",
            rationale: "Required",
            nextStep: "sync channel analytics",
            priority: 1,
          },
        ],
      },
    })
    expect(plan?.questions).toHaveLength(1)
    expect(plan?.blockedOwners).toEqual(["analytics-canon"])
  })
})
