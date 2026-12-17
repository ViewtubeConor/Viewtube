import { describe, expect, it } from "vitest"

import {
  BRAIN_CONTEXT_SECTION_HEADINGS,
  BRAIN_CONTEXT_SECTION_IDS,
  brainContextSection,
  brainContextSectionIdFromHeading,
  type BrainContextSectionKey,
} from "./BrainContextSectionCatalog"
import {
  BRAIN_CAPABILITY_EVIDENCE_REQUIREMENTS,
  BRAIN_CAPABILITY_REGISTRY,
} from "./BrainCapabilityRegistry"
import { resolveBrainContextSections } from "./BrainContextResolution"

const sectionKeys = Object.keys(BRAIN_CONTEXT_SECTION_HEADINGS) as BrainContextSectionKey[]

const allSections = sectionKeys.map((key) => brainContextSection(key, `${key} body`))

describe("Brain context section catalog", () => {
  it("derives the catalog ids the capability registry names", () => {
    const catalogIds = new Set(BRAIN_CONTEXT_SECTION_IDS)
    for (const [capabilityId, requiredIds] of Object.entries(BRAIN_CAPABILITY_EVIDENCE_REQUIREMENTS)) {
      for (const sectionId of requiredIds) {
        expect(catalogIds.has(sectionId), `${capabilityId} requires emit-ready section ${sectionId}`).toBe(true)
      }
    }
  })

  it("keeps headings and ids one-to-one", () => {
    const ids = Object.values(BRAIN_CONTEXT_SECTION_HEADINGS).map(brainContextSectionIdFromHeading)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.sort()).toEqual([...BRAIN_CONTEXT_SECTION_IDS].sort())
  })

  it("satisfies every registered capability when all broker sections are present", () => {
    const capabilityIds = BRAIN_CAPABILITY_REGISTRY.map((capability) => capability.id)
    const result = resolveBrainContextSections(["System prompt", ...allSections], {
      userText: "Review my channel evidence, knowledge, context and strategy",
      maximumCharacters: 200_000,
      capabilityIds,
    })

    expect(result.missingEvidenceByCapability).toEqual({})
    expect(result.selectedSectionIds).toContain("channel_knowledge")
    expect(result.selectedSectionIds).toContain("creator_provided_channel_context")
    expect(result.selectedSectionIds).toContain("channel_evidence")
  })

  it("attributes a dropped required section to the capability that needs it", () => {
    const result = resolveBrainContextSections(
      ["System prompt", brainContextSection("channelEvidence", "e".repeat(400))],
      {
        userText: "Analyze my channel views",
        maximumCharacters: 120,
        capabilityIds: ["statistics-intelligence", "channel-profile"],
      },
    )

    expect(result.selectedSectionIds).not.toContain("channel_evidence")
    expect(result.missingEvidenceByCapability["statistics-intelligence"]).toContain("channel_evidence")
    expect(result.missingEvidenceByCapability["statistics-intelligence"]).toContain("evidence_quality")
    // channel-profile needs creator context and knowledge, neither of which exists here.
    expect(result.missingEvidenceByCapability["channel-profile"]).toEqual([
      "confirmed_creator_context",
      "channel_knowledge",
    ])
  })
})
