import { describe, expect, it, vi } from "vitest"
import { buildBrainContextPack } from "./BrainContextBroker"
import { RESOURCE_KNOWLEDGE_PROMPT_HEADING } from "./ResourceKnowledgeAnswerPolicy"

const controls = {
  enabled: true,
  personalization: true,
  allowAnalytics: true,
  allowProjects: true,
  learnFromInteractions: true,
}

vi.mock("./BrainUserControls", () => ({
  readBrainUserControls: () => controls,
}))

type BuildInput = Parameters<typeof buildBrainContextPack>[0]

const snapshot = {
  channel: { label: "Channel One" },
  inferredProfile: {
    niche: "crafts",
    contentPillars: ["tutorials"],
    videoCount: 12,
    topEvidenceVideos: [{ title: "Observed video", views: 1200 }],
  },
  evidencePack: { missingInputs: [] },
  brain: { identityAndAspirations: "", contentDNA: "", futureStateMap: "" },
  conversations: { recentFacts: [] },
} as unknown as BuildInput["snapshot"]

const asCreatorContext = (value: unknown): BuildInput["creatorContext"] => value as BuildInput["creatorContext"]

const build = (userText: string, creatorContext?: BuildInput["creatorContext"]) =>
  buildBrainContextPack({
    channelId: "channel-1",
    systemPrompt: "You are the Brain.",
    snapshot,
    recentTurns: [],
    userText,
    creatorContext,
  })

describe("Brain context integration for Resource Library knowledge", () => {
  it("adds a dedicated Resource Library knowledge section for a knowledge-bearing question", () => {
    const result = build("Why are my older videos getting impressions but not enough clicks?")
    expect(result.systemInstruction).toContain(RESOURCE_KNOWLEDGE_PROMPT_HEADING)
    expect(result.systemInstruction).toContain("RESOURCE LIBRARY ANSWER RULES")
    expect(result.systemInstruction).toContain("Source:")
    expect(result.systemInstruction).toContain("Provenance:")
  })

  it("keeps library knowledge out of the channel evidence section", () => {
    const result = build("Why are my older videos getting impressions but not enough clicks?")
    const evidenceIndex = result.systemInstruction.indexOf("CHANNEL EVIDENCE")
    const knowledgeIndex = result.systemInstruction.indexOf(RESOURCE_KNOWLEDGE_PROMPT_HEADING)
    expect(evidenceIndex).toBeGreaterThan(-1)
    expect(knowledgeIndex).toBeGreaterThan(evidenceIndex)
    const evidenceBlock = result.systemInstruction.slice(evidenceIndex, knowledgeIndex)
    expect(evidenceBlock).not.toContain("resource-library/resources")
    expect(evidenceBlock).not.toContain("status=general_creator_knowledge")
  })

  it("counts the knowledge section against the context budget", () => {
    const result = build("How should I package my next thumbnail for click through rate?")
    expect(result.budget.knowledgeCharacters).toBeGreaterThan(0)
    expect(result.budget.knowledgeCharacters).toBeLessThanOrEqual(result.budget.maximumCharacters)
  })

  it("does not invent library grounding for a question with no knowledge signal", () => {
    const result = build("hello there")
    expect(result.systemInstruction).not.toContain(RESOURCE_KNOWLEDGE_PROMPT_HEADING)
  })

  it("uses the active project to focus retrieved knowledge", () => {
    const creatorContext = {
      version: "vt-creator-context-v1",
      channelId: "channel-1",
      controls,
      project: {
        projectId: "project-1",
        contentBuildId: "build-1",
        title: "Thumbnail packaging teardown",
        topic: "thumbnail click through rate",
        format: "long-form",
      },
      provenance: { projectSource: "project-registry" },
    }
    const result = build("What should I do next?", asCreatorContext(creatorContext))
    expect(result.systemInstruction).toContain("ACTIVE PROJECT CONTEXT")
    expect(result.systemInstruction).toContain(RESOURCE_KNOWLEDGE_PROMPT_HEADING)
    const knowledgeIndex = result.systemInstruction.indexOf(RESOURCE_KNOWLEDGE_PROMPT_HEADING)
    const knowledgeBlock = result.systemInstruction.slice(knowledgeIndex).toLowerCase()
    expect(knowledgeBlock).toMatch(/thumbnail|click|packaging|title/)
  })

  it("withholds project-scoped focus when the creator has projects disabled", () => {
    const creatorContext = {
      version: "vt-creator-context-v1",
      channelId: "channel-1",
      controls: { ...controls, allowProjects: false },
      project: {
        projectId: "project-1",
        contentBuildId: "build-1",
        title: "Thumbnail packaging teardown",
        topic: "thumbnail click through rate",
      },
      provenance: { projectSource: "project-registry" },
    }
    const result = build("Why are my older videos getting impressions but not enough clicks?", asCreatorContext(creatorContext))
    expect(result.systemInstruction).not.toContain("ACTIVE PROJECT CONTEXT")
    expect(result.systemInstruction).not.toContain("title=Thumbnail packaging teardown")
    expect(result.systemInstruction).toContain(RESOURCE_KNOWLEDGE_PROMPT_HEADING)
  })

})
