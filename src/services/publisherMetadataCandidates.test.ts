// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest"
import type { SeoResult } from "../types"
import { createContentBuild, getContentBuild, resetContentBuildRepositoryForTests } from "./asset-engine/ContentBuildRepository"
import {
  applyPublisherMetadataCandidateToWorkingInput,
  createPublisherMetadataCandidatesFromSeoResult,
  estimatePublisherMetadataCandidateScores,
  listPublisherMetadataCandidates,
  recordPublisherMetadataCandidates,
} from "./publisherMetadataCandidates"

const seoResult = (): SeoResult => ({
  analysis: "Grounded package",
  filenames: { video: "video.mp4", thumbnail: "thumb.png" },
  titleSets: [
    { title: "How to package a video for search", thumbnailPrompt: "studio desk", thumbnailText: "PACKAGE", description: "Search-led description for the first set.", tags: "search, packaging" },
    { title: "The packaging mistake most creators miss?", thumbnailPrompt: "warning card", thumbnailText: "MISTAKE", description: "Curiosity-led description for the second set.", tags: "curiosity, packaging" },
  ],
  description: "A complete publishing description that is long enough to score as a usable draft for the active project.",
  tags: "viewtube, publishing, metadata, titles, description",
  category: "22",
  pinnedComment: ["Pin this"],
  communityPost: ["Post this"],
  shortsScript: "",
  educationMoments: "",
  social: { twitter: "", email: "" },
})

describe("Publisher metadata candidates", () => {
  beforeEach(() => {
    localStorage.clear()
    resetContentBuildRepositoryForTests()
  })

  it("builds field candidates with estimate-marked scores, style, source set, and identity", () => {
    const candidates = createPublisherMetadataCandidatesFromSeoResult({
      result: seoResult(),
      field: "title",
      operation: "generate",
      sourceSetId: "set-publisher-1",
      projectId: "project-publisher-candidates",
      contentBuildId: "cb-publisher-candidates",
      operationId: "op-publisher-1",
      workflowId: "wf-publisher-1",
      now: "2026-12-24T21:00:00.000Z",
    })

    expect(candidates.length).toBeGreaterThan(1)
    expect(candidates[0]).toMatchObject({
      field: "title",
      sourceSetId: "set-publisher-1",
      projectId: "project-publisher-candidates",
      contentBuildId: "cb-publisher-candidates",
    })
    expect(candidates[0].style).toBeTruthy()
    expect(candidates[0].scores.estimate).toBe(true)
    expect(candidates[0].scores.evidenceBasis).toBe("heuristic-estimate")
    expect(candidates[0].provenance).toMatchObject({
      sourceToolId: "video-publisher",
      operation: "generate",
      operationId: "op-publisher-1",
      workflowId: "wf-publisher-1",
    })
  })

  it("marks every score payload as an estimate", () => {
    const scores = estimatePublisherMetadataCandidateScores("tags", "one, two, two, three")
    expect(scores.estimate).toBe(true)
    expect(scores.evidenceBasis).toBe("heuristic-estimate")
    expect(scores.combined).toBeGreaterThan(0)
  })

  it("records candidates onto existing ContentBuild variant groups", () => {
    createContentBuild({
      id: "cb-publisher-candidates",
      legacyProjectId: "project-publisher-candidates",
      legacyProjectName: "Candidate Project",
    })
    const created = createPublisherMetadataCandidatesFromSeoResult({
      result: seoResult(),
      field: "description",
      operation: "refine",
      sourceSetId: "set-publisher-2",
      projectId: "project-publisher-candidates",
      contentBuildId: "cb-publisher-candidates",
    })
    const recorded = recordPublisherMetadataCandidates(created)
    const listed = listPublisherMetadataCandidates("cb-publisher-candidates", "description")
    const build = getContentBuild("cb-publisher-candidates")

    expect(recorded.every(candidate => candidate.assetId && candidate.variantGroupId)).toBe(true)
    expect(listed.map(candidate => candidate.value)).toEqual(recorded.map(candidate => candidate.value))
    expect(listed.every(candidate => candidate.scores.estimate === true)).toBe(true)
    expect(build?.variantGroups.some(group => group.label === "Publisher description field candidates")).toBe(true)
    expect(build?.selections.description || null).toBeNull()
  })

  it("applies a candidate to working input without implying save or publish", () => {
    const [candidate] = createPublisherMetadataCandidatesFromSeoResult({
      result: seoResult(),
      field: "tags",
      projectId: "project-publisher-candidates",
      contentBuildId: "cb-publisher-candidates",
    })
    expect(applyPublisherMetadataCandidateToWorkingInput(candidate)).toEqual({
      field: "tags",
      value: candidate.value,
    })
  })
})
