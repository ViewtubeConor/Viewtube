import { describe, expect, it } from "vitest"
import {
  RESOURCE_KNOWLEDGE_ANSWER_POLICY,
  RESOURCE_KNOWLEDGE_PROMPT_HEADING,
  buildResourceKnowledgeAnswerInstruction,
} from "./ResourceKnowledgeAnswerPolicy"
import { getResourceKnowledgeIndex, retrieveResourceKnowledge } from "./ResourceKnowledgeRetrieval"

const index = getResourceKnowledgeIndex()

describe("resource knowledge answer policy", () => {
  it("segregates general knowledge from channel-specific claims", () => {
    expect(RESOURCE_KNOWLEDGE_ANSWER_POLICY.useKnowledgeAs).toBe("general_source_grounded_knowledge")
    expect(RESOURCE_KNOWLEDGE_ANSWER_POLICY.preferCurrentEvidenceFor).toBe("channel_specific_claims")
    expect(RESOURCE_KNOWLEDGE_ANSWER_POLICY.distinguishKnowledgeFromEvidence).toBe(true)
    expect(RESOURCE_KNOWLEDGE_ANSWER_POLICY.requireProvenance).toBe(true)
  })

  it("emits no instruction when no knowledge was retrieved", () => {
    expect(buildResourceKnowledgeAnswerInstruction([])).toBe("")
    expect(RESOURCE_KNOWLEDGE_PROMPT_HEADING).toBe("RESOURCE LIBRARY KNOWLEDGE")
  })

  it("forbids presenting library knowledge as channel measurement", () => {
    const hits = retrieveResourceKnowledge(index, "impressions without clicks", { limit: 3 })
    const instruction = buildResourceKnowledgeAnswerInstruction(hits)
    expect(instruction).toContain("NOT CHANNEL EVIDENCE")
    expect(instruction).toMatch(/Never present a Resource Library statement as a measurement of this creator's channel/)
    expect(instruction).toMatch(/say plainly when that evidence is missing, thin or stale/)
  })

  it("reports the retrieved source span and honours conditional passages", () => {
    const hits = retrieveResourceKnowledge(index, "retention typically depends on the audience and context", { limit: 5 })
    const instruction = buildResourceKnowledgeAnswerInstruction(hits)
    const resourceCount = new Set(hits.map((hit) => hit.resourceId)).size
    expect(instruction).toContain(`spans ${resourceCount} Resource Library source(s)`)
    const contextual = hits.filter((hit) => hit.disposition === "contextual").length
    if (contextual) expect(instruction).toContain(`${contextual} retrieved passage(s) are conditional`)
  })

  it("asks the model to name the resource when guidance rests on it", () => {
    const hits = retrieveResourceKnowledge(index, "publishing preflight checklist", { limit: 2 })
    expect(buildResourceKnowledgeAnswerInstruction(hits)).toContain("name the resource it came from")
  })
})
