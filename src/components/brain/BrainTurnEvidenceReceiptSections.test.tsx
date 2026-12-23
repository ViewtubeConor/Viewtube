import React from "react"
import { describe, expect, it } from "vitest"
import { renderToStaticMarkup } from "react-dom/server"
import { BrainTurnEvidenceReceiptSections } from "./BrainTurnEvidenceReceiptSections"

describe("BrainTurnEvidenceReceiptSections", () => {
  it("renders blocked state, assessment, source reads, and gap questions from saved receipt", () => {
    const html = renderToStaticMarkup(
      <BrainTurnEvidenceReceiptSections
        fallbackReason="insufficient_evidence"
        evidenceAssessment={{
          verdict: "insufficient",
          value: "0 of 1 sources usable.",
          meaning: ["Missing sources: analytics-canon; claims that depend on them cannot be supported."],
          total: 1,
          unusableCount: 1,
          unresolvedLinkCount: 0,
        }}
        evidenceSourceReads={[
          { owner: "outcomes", status: "empty", recordCount: 0 },
          { owner: "publishing", status: "not_scoped", recordCount: 0, reason: "no_content_build" },
        ]}
        evidenceQuestionPlan={{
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
        }}
      />,
    )
    expect(html).toContain('data-vt-brain-part="insufficient-evidence-block"')
    expect(html).toContain("Answer blocked: insufficient evidence")
    expect(html).toContain('data-vt-brain-part="evidence-assessment"')
    expect(html).toContain("Insufficient")
    expect(html).toContain('data-vt-brain-part="evidence-source-reads"')
    expect(html).toContain("Empty")
    expect(html).toContain("Not in scope")
    expect(html).toContain('data-vt-brain-part="evidence-question-plan"')
    expect(html).toContain("sync channel analytics")
  })
})
