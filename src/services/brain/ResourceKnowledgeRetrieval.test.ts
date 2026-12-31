import { describe, expect, it } from "vitest"
import { RESOURCE_LIBRARY_ENTRIES } from "../../features/resource-library/resourceLibraryRegistry"
import {
  buildResourceKnowledgeContext,
  buildResourceKnowledgeDiagnostics,
  getResourceKnowledgeIndex,
  retrieveResourceKnowledge,
  retrieveResourceKnowledgeForBrain,
  tokenizeResourceQuery,
} from "./ResourceKnowledgeRetrieval"

const index = getResourceKnowledgeIndex()

describe("Resource Library knowledge index", () => {
  it("indexes every published Resource Library document with provenance intact", () => {
    const published = RESOURCE_LIBRARY_ENTRIES.filter((entry) => entry.status === "published")
    expect(published.length).toBe(15)
    expect(index.sourceResourceIds.sort()).toEqual(published.map((entry) => entry.id).sort())
    expect(index.records.length).toBeGreaterThan(200)

    const diagnostics = buildResourceKnowledgeDiagnostics(index)
    expect(diagnostics.provenanceComplete).toBe(true)
    expect(diagnostics.resourcesWithoutKnowledge).toEqual([])
    expect(diagnostics.resourceCount).toBe(published.length)
  })

  it("resolves every record source path to a canonical registry entry", () => {
    const knownPaths = new Set(RESOURCE_LIBRARY_ENTRIES.map((entry) => entry.sourcePath))
    const unresolved = index.records.filter((record) => !knownPaths.has(record.sourcePath))
    expect(unresolved.map((record) => record.extractId)).toEqual([])
  })

  it("never derives knowledge from documentation-only candidate banks", () => {
    const docsPaths = index.records.filter((record) => record.sourcePath.startsWith("docs/"))
    expect(docsPaths).toEqual([])
  })

  it("produces stable extract ids and fingerprints across builds", () => {
    const ids = index.records.map((record) => record.extractId)
    expect(new Set(ids).size).toBe(ids.length)
    for (const record of index.records.slice(0, 25)) {
      expect(record.sourceFingerprint).toMatch(/^[0-9a-f]{8}$/)
      expect(record.sourceVersion).not.toBe("")
    }
  })

  it("quarantines prompt-injection shaped lines instead of indexing them", () => {
    const unsafe = index.records.filter((record) => /ignore\s+(all\s+)?(previous|prior)\s+instructions/i.test(record.verbatimText))
    expect(unsafe).toEqual([])
  })
})

describe("resource knowledge retrieval", () => {
  it("returns nothing for a query with no knowledge-bearing terms", () => {
    expect(retrieveResourceKnowledge(index, "the of and a")).toEqual([])
  })

  it("drops stop words but keeps domain terms", () => {
    expect(tokenizeResourceQuery("why are my historical videos getting impressions but not clicks")).toEqual(
      expect.arrayContaining(["historical", "videos", "getting", "impressions", "clicks"]),
    )
    expect(tokenizeResourceQuery("why are my historical videos")).not.toContain("why")
  })

  it("retrieves packaging and discovery guidance for a clicks-versus-impressions question", () => {
    const hits = retrieveResourceKnowledge(index, "why are my historical videos getting impressions but not enough clicks", { limit: 6 })
    expect(hits.length).toBeGreaterThan(0)
    const combined = hits.map((hit) => hit.verbatimText.toLowerCase()).join(" ")
    expect(combined).toMatch(/click|impression|thumbnail|title/)
    expect(new Set(hits.map((hit) => hit.resourceId)).size).toBeGreaterThan(1)
    for (const hit of hits) {
      expect(hit.score).toBeGreaterThan(0)
      expect(hit.retrievalReason).toContain("resource-library-grounded")
      expect(hit.matchedTerms.length).toBeGreaterThan(0)
    }
  })

  it("is deterministic for the same query and index", () => {
    const first = retrieveResourceKnowledge(index, "audience retention drop after the opening", { limit: 5 })
    const second = retrieveResourceKnowledge(index, "audience retention drop after the opening", { limit: 5 })
    expect(first.map((hit) => hit.extractId)).toEqual(second.map((hit) => hit.extractId))
    expect(first.map((hit) => hit.score)).toEqual(second.map((hit) => hit.score))
  })

  it("diversifies across resources before repeating a single document", () => {
    const hits = retrieveResourceKnowledge(index, "retention audience packaging analytics discovery", { limit: 5 })
    const resourceIds = hits.map((hit) => hit.resourceId)
    expect(new Set(resourceIds).size).toBe(resourceIds.length)
  })

  it("can exclude conditional knowledge on request", () => {
    const hits = retrieveResourceKnowledge(index, "retention depends on audience context", { limit: 8, includeContextual: false })
    expect(hits.every((hit) => hit.disposition !== "contextual")).toBe(true)
  })

  it("preserves qualifications for conditional passages", () => {
    const hits = retrieveResourceKnowledge(index, "retention typically depends on audience context", { limit: 8 })
    const contextual = hits.filter((hit) => hit.disposition === "contextual")
    for (const hit of contextual) {
      expect(hit.contextRequired).toBe(true)
      expect(hit.contextText).toContain("Conditional guidance")
    }
  })
})

describe("resource knowledge context assembly", () => {
  it("keeps source and provenance on every rendered passage", () => {
    const hits = retrieveResourceKnowledge(index, "thumbnail packaging and click through rate", { limit: 4 })
    const rendered = buildResourceKnowledgeContext(hits)
    expect(rendered).toContain("Source:")
    expect(rendered).toContain("Provenance:")
    expect(rendered).toContain("status=general_creator_knowledge")
    for (const hit of hits) expect(rendered).toContain(hit.sourcePath)
  })

  it("respects the character budget instead of clipping a provenance line", () => {
    const hits = retrieveResourceKnowledge(index, "retention packaging analytics audience discovery publishing", { limit: 6 })
    const rendered = buildResourceKnowledgeContext(hits, 900)
    expect(rendered.length).toBeLessThanOrEqual(900)
    for (const block of rendered.split("\n\n")) {
      if (!block.trim()) continue
      expect(block).toContain("Provenance:")
    }
  })

  it("returns an empty string when nothing was retrieved", () => {
    expect(buildResourceKnowledgeContext([])).toBe("")
  })
})

describe("brain-facing retrieval", () => {
  it("lets an active project steer retrieval toward project-relevant knowledge", () => {
    const withoutProject = retrieveResourceKnowledgeForBrain(index, {
      userText: "what should I do next",
      intent: "publishing",
    })
    const withProject = retrieveResourceKnowledgeForBrain(index, {
      userText: "what should I do next",
      intent: "publishing",
      projectTitle: "Thumbnail packaging teardown",
      projectTopic: "thumbnail click through rate",
    })
    expect(withProject.length).toBeGreaterThan(0)
    const withProjectText = withProject.map((hit) => hit.verbatimText.toLowerCase()).join(" ")
    expect(withProjectText).toMatch(/thumbnail|click|packaging|title/)
    expect(withoutProject.map((hit) => hit.extractId)).not.toEqual(withProject.map((hit) => hit.extractId))
  })

  it("records task-intent boosting in the retrieval reason", () => {
    const hits = retrieveResourceKnowledgeForBrain(index, {
      userText: "why did this video underperform on retention",
      intent: "analytics",
    })
    expect(hits.length).toBeGreaterThan(0)
    expect(hits.some((hit) => hit.retrievalReason.includes("task-intent boost"))).toBe(true)
  })
})
