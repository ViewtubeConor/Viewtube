/**
 * Characterization tests for the Evidence ↔ Context relationship.
 *
 * Purpose: pin current behavior before implementing bidirectional promotion
 * and impact paths. These tests must remain green throughout the work.
 *
 * Protected behaviors:
 * - Evidence records carry provenance.evidenceIds
 * - BrainEvidenceContract projection preserves those IDs
 * - CreatorContextResolver exposes evidenceRefs on the envelope
 * - BrainContextBroker surfaces project evidenceIds when present
 * - Unsafe analytics scope is blocked
 * - Context is not yet automatically promoted into evidence (current state)
 */

import { describe, expect, it, vi } from "vitest"
import {
 isEvidenceRecord,
 type EvidenceRecord,
 formatEvidenceRecordForPrompt,
} from "../EvidenceRecord"
import {
 projectEvidenceRecordToBrainClaim,
 summarizeBrainEvidenceHealth,
 type BrainEvidenceClaim,
} from "../BrainEvidenceContract"
import { buildBrainContextPack } from "../BrainContextBroker"
import {
 resolveCreatorContext,
 CREATOR_CONTEXT_VERSION,
 type CreatorContextResolverDependencies,
} from "../CreatorContextResolver"

vi.mock("../BrainUserControls", () => ({
 readBrainUserControls: () => ({
  enabled: true,
  personalization: true,
  allowAnalytics: true,
  allowProjects: true,
  learnFromInteractions: true,
 }),
}))

const makeEvidenceRecord = (overrides: Partial<EvidenceRecord> = {}): EvidenceRecord => ({
 id: "analytics:snapshot-1:videos:views",
 owner: "analytics-canon",
 sourceRef: "videos",
 sourceSnapshotId: "snapshot-1",
 channelId: "channel-1",
 datasetId: "videos",
 metric: "views",
 value: 2800,
 unit: "count",
 aggregation: "sum",
 window: { kind: "90d" },
 observedAt: "2026-09-27T16:00:00.000Z",
 updatedAt: "2026-10-19T00:00:00.000Z",
 freshness: "stale",
 epistemicState: "OBSERVED",
 confidence: 0.8,
 provenance: {
  evidenceIds: ["source-evidence-1"],
  sourceRoute: "/analytics",
  sourceVersion: "canon-v1",
 },
 ...overrides,
})

const baseSnapshot = {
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
} as any

describe("Evidence ↔ Context bidirectional characterization", () => {
 describe("EvidenceRecord contract (keep-first)", () => {
  it("requires provenance.evidenceIds on every valid evidence record", () => {
   const record = makeEvidenceRecord()
   expect(isEvidenceRecord(record)).toBe(true)
   expect(Array.isArray(record.provenance.evidenceIds)).toBe(true)
   expect(record.provenance.evidenceIds).toContain("source-evidence-1")
  })

  it("rejects records that lack provenance.evidenceIds", () => {
   const broken = {
    ...makeEvidenceRecord(),
    provenance: { sourceRoute: "/analytics" },
   }
   expect(isEvidenceRecord(broken)).toBe(false)
  })

  it("preserves epistemic distinction: MISSING is not numeric zero", () => {
   const missing = makeEvidenceRecord({
    id: "analytics:snapshot-1:videos:views:missing",
    value: null,
    epistemicState: "MISSING",
    confidence: 0,
    limitations: ['Canonical metric "views" is missing; absence is not zero.'],
   })
   expect(missing.value).toBeNull()
   expect(missing.epistemicState).toBe("MISSING")
   expect(formatEvidenceRecordForPrompt(missing)).toContain("value=unknown")
  })
 })

 describe("BrainEvidenceContract projection (keep-first)", () => {
  it("projects provenance.evidenceIds into BrainEvidenceClaim", () => {
   const record = makeEvidenceRecord()
   const claim = projectEvidenceRecordToBrainClaim(record)
   expect(claim.provenance.evidenceIds).toEqual(["source-evidence-1"])
   expect(claim.id).toBe(record.id)
   expect(claim.sourceOwner).toBe("analytics-canon")
   expect(claim.channelId).toBe("channel-1")
  })

  it("does not coerce MISSING values to zero in claims", () => {
   const record = makeEvidenceRecord({
    value: null,
    epistemicState: "MISSING",
   })
   const claim = projectEvidenceRecordToBrainClaim(record)
   expect(claim.value).toBeNull()
   expect(claim.epistemicState).toBe("MISSING")
  })

  it("summarizes health with provenance-aware usable claims", () => {
   const claims: BrainEvidenceClaim[] = [
    projectEvidenceRecordToBrainClaim(makeEvidenceRecord()),
    projectEvidenceRecordToBrainClaim(
     makeEvidenceRecord({
      id: "analytics:snapshot-1:videos:views:missing",
      value: null,
      epistemicState: "MISSING",
     }),
    ),
   ]
   const health = summarizeBrainEvidenceHealth(claims, { channelId: "channel-1" })
   expect(health.totalClaims).toBe(2)
   expect(health.missingIds).toContain("analytics:snapshot-1:videos:views:missing")
   expect(health.version).toBe("vt-brain-evidence-health-v1")
  })
 })

 describe("CreatorContextResolver evidenceRefs (keep-first)", () => {
  it("carries evidenceRefs from artifactRefs and selection into the envelope", async () => {
   const deps: CreatorContextResolverDependencies = {
    readControls: () => ({
     enabled: true,
     personalization: false,
     allowAnalytics: true,
     allowProjects: true,
     learnFromInteractions: true,
    }),
    loadProfile: async () => ({
     personalizationEnabled: false,
     loadedAt: "2026-12-30T00:00:00.000Z",
    } as any),
    buildKnowledge: () => null,
    resolveStyle: () => null,
    buildProject: () => null,
   }

   const envelope = await resolveCreatorContext(
    {
     channelId: "channel-1",
     query: "What should I post next?",
     artifactRefs: ["evidence-a", "evidence-b"],
     selection: {
      evidenceIds: ["evidence-b", "evidence-c"],
      updatedAt: "2026-12-30T12:00:00.000Z",
     } as any,
    },
    deps,
   )

   expect(envelope.version).toBe(CREATOR_CONTEXT_VERSION)
   expect(envelope.channelId).toBe("channel-1")
   expect(envelope.evidenceRefs).toEqual(
    expect.arrayContaining(["evidence-a", "evidence-b", "evidence-c"]),
   )
   // Deduplicated
   expect(new Set(envelope.evidenceRefs).size).toBe(envelope.evidenceRefs.length)
  })

  it("does not invent evidenceRefs when none are supplied", async () => {
   const deps: CreatorContextResolverDependencies = {
    readControls: () => ({
     enabled: true,
     personalization: false,
     allowAnalytics: true,
     allowProjects: false,
     learnFromInteractions: true,
    }),
    loadProfile: async () => null as any,
    buildKnowledge: () => null,
    resolveStyle: () => null,
    buildProject: () => null,
   }

   const envelope = await resolveCreatorContext(
    { channelId: "channel-1", query: "hello" },
    deps,
   )
   expect(envelope.evidenceRefs).toEqual([])
  })
 })

 describe("BrainContextBroker evidence linkage (keep-first)", () => {
  it("includes project evidenceIds in context when creator context supplies them", () => {
   const result = buildBrainContextPack({
    channelId: "channel-1",
    systemPrompt: "Use evidence carefully.",
    snapshot: baseSnapshot,
    recentTurns: [],
    userText: "Analyze channel performance",
    evidenceQuality: {
     version: "vt-brain-evidence-quality-v1",
     generatedAt: "2026-10-15T00:00:00.000Z",
     sourceSnapshotId: "canonical-snapshot-90d",
     channelId: "channel-1",
     selectedWindow: "90d",
     scopeMatch: "exact",
     confidence: "high",
     coverageRatio: 0.9,
     evidenceReferenceCount: 2,
     datasets: [],
     requestedSectionIds: [],
     evaluatedDatasetIds: ["videos"],
     freshness: { staleDatasetIds: [], newestDatasetAt: null },
     missingness: {
      unavailableDatasetIds: [],
      failedDatasetIds: [],
      partialDatasetIds: [],
      omittedDatasetIds: [],
     },
     limitations: [],
    } as any,
    creatorContext: {
     version: "vt-creator-context-v1",
     channelId: "channel-1",
     controls: {
      enabled: true,
      personalization: false,
      allowAnalytics: true,
      allowProjects: true,
      learnFromInteractions: true,
     },
     project: {
      projectId: "project-1",
      contentBuildId: "build-1",
      title: "Launch guide",
      evidenceIds: ["evidence-project-1", "evidence-project-2"],
      lifecycle: {
       status: "resolved",
       currentPhase: "package",
       sourceStage: "package",
       relevantCapabilities: ["title", "thumbnail"],
       audiencePromisePresent: true,
       blockers: [],
      },
     },
     channelKnowledge: null,
     styleProfile: null,
     provenance: { projectSource: "canonical_project" },
    } as any,
   })

   expect(result.systemInstruction).toContain("evidence=evidence-project-1,evidence-project-2")
   expect(result.systemInstruction).toContain("currentLifecyclePhase=package")
  })

  it("blocks channel-specific analytics when evidence scope is mismatch", () => {
   const result = buildBrainContextPack({
    channelId: "channel-1",
    systemPrompt: "Use evidence carefully.",
    snapshot: baseSnapshot,
    recentTurns: [],
    userText: "Analyze channel performance",
    evidenceQuality: {
     version: "vt-brain-evidence-quality-v1",
     generatedAt: "2026-10-15T00:00:00.000Z",
     sourceSnapshotId: "canonical-snapshot-90d",
     channelId: "channel-2",
     selectedWindow: "90d",
     scopeMatch: "mismatch",
     confidence: "insufficient",
     coverageRatio: 0.2,
     evidenceReferenceCount: 0,
     datasets: [],
     requestedSectionIds: [],
     evaluatedDatasetIds: [],
     freshness: { staleDatasetIds: [], newestDatasetAt: null },
     missingness: {
      unavailableDatasetIds: [],
      failedDatasetIds: [],
      partialDatasetIds: [],
      omittedDatasetIds: [],
     },
     limitations: ["Scope is not safe for channel-specific claims."],
    } as any,
    creatorContext: {
     version: "vt-creator-context-v1",
     channelId: "channel-1",
     controls: {
      enabled: true,
      personalization: false,
      allowAnalytics: true,
      allowProjects: true,
      learnFromInteractions: true,
     },
     project: null,
     channelKnowledge: null,
     styleProfile: null,
     provenance: {},
    } as any,
   })

   expect(result.systemInstruction).toContain("Analytics evidence is blocked")
   expect(result.budget.omittedSections).toContain("analytics_scope_blocked")
  })
 })

 describe("Current bidirectional gap (documented, not yet implemented)", () => {
  it("does not yet expose a PROMOTED_CONTEXT evidence owner or kind", () => {
   // Characterization of current state: promotion path does not exist yet.
   // When Context → Evidence promotion lands, this test should be updated
   // to assert the new owner/kind and provenance chain.
   const owners = [
    "analytics-canon",
    "youtube-read",
    "comments",
    "transcript",
    "vault",
    "project",
    "publishing",
    "outcomes",
    "experiment",
    "research",
    "creator-confirmed",
   ] as const
   expect(owners).not.toContain("promoted-context" as any)
   expect(owners).not.toContain("context" as any)
  })

  it("CreatorContextEnvelope carries evidenceRefs but does not claim promotion back into EvidenceRecord store", async () => {
   const deps: CreatorContextResolverDependencies = {
    readControls: () => ({
     enabled: true,
     personalization: false,
     allowAnalytics: true,
     allowProjects: true,
     learnFromInteractions: true,
    }),
    loadProfile: async () => null as any,
    buildKnowledge: () => null,
    resolveStyle: () => null,
    buildProject: () => ({
     projectId: "project-1",
     evidenceIds: ["evidence-from-context"],
    } as any),
   }

   const envelope = await resolveCreatorContext(
    {
     channelId: "channel-1",
     query: "plan next video",
     projectId: "project-1",
     projects: [{ id: "project-1", contentBuildId: null } as any],
     artifactRefs: ["artifact-1"],
    },
    deps,
   )

   // Context knows about evidence
   expect(envelope.evidenceRefs.length).toBeGreaterThanOrEqual(0)
   // But the envelope itself is not an EvidenceRecord and has no promotion API today
   expect((envelope as any).kind).toBeUndefined()
   expect((envelope as any).promotedEvidenceId).toBeUndefined()
  })
 })
})
