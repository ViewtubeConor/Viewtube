// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest"
import { resetContentBuildRepositoryForTests } from "./asset-engine/ContentBuildRepository"
import {
  continueViewTubeLineage,
  createViewTubeActionPacket,
  persistViewTubeActionPacket,
} from "./viewTubeToolChains"
import { projectWorkflowChainHistory } from "./viewTubeWorkflowChainHistory"

const SCOPE = { channelId: "channel-1", viewtubeUserId: null }

describe("workflow chain history projection", () => {
  beforeEach(() => {
    window.localStorage.clear()
    resetContentBuildRepositoryForTests()
  })

  it("reads persisted packets and ContentBuild handoff events without a second store", () => {
    const packet = createViewTubeActionPacket({
      sourceToolId: "comment-responder",
      sourceKind: "studio-tool",
      payloadKind: "comment",
      title: "Audience request",
      summary: "Viewer asked for a follow-up.",
      payload: { commentId: "c1" },
      projectId: "project-1", channelId: "channel-1",
      contentBuildId: "build-1",
      videoId: "video-1",
      evidence: ["comment:c1"],
      provenance: ["comment-responder"],
      suggestedTargets: ["ai-brain"],
      workflowId: "workflow-history-1",
      intent: "prepare",
      approvalState: "pending",
    })
    persistViewTubeActionPacket(packet)

    const history = projectWorkflowChainHistory(SCOPE)
    expect(history.packetCount).toBe(1)
    expect(history.handoffEventCount).toBe(1)
    expect(history.runs).toHaveLength(1)
    expect(history.runs[0]?.workflowId).toBe("workflow-history-1")
    expect(history.runs[0]?.hops[0]?.identities).toMatchObject({
      projectId: "project-1",
      contentBuildId: "build-1",
      videoId: "video-1",
      evidenceIds: ["comment:c1"],
    })
    expect(history.runs[0]?.hops[0]?.contentBuildEventIds.length).toBe(1)
    expect(window.localStorage.getItem("viewtube:action-packets:v1")).toContain(packet.id)
    expect(window.localStorage.getItem("viewtube:workflow-chain-history:v1")).toBeNull()
  })

  it("labels a hinted Comment to New Video workflow without confusing it with Audience Request → Content", () => {
    const first = createViewTubeActionPacket({
      sourceToolId: "comment-responder",
      sourceKind: "studio-tool",
      payloadKind: "comment",
      title: "Collect source comments",
      summary: "Review-only comment hop",
      payload: { commentId: "c1" },
      projectId: "project-1", channelId: "channel-1",
      contentBuildId: "build-1",
      videoId: "video-1",
      evidence: ["comment:c1"],
      provenance: ["comment-responder"],
      suggestedTargets: ["ai-brain"],
      workflowId: "workflow:comment-to-new-video",
      intent: "prepare",
      approvalState: "pending",
    })
    persistViewTubeActionPacket(first)
    const second = createViewTubeActionPacket({
      sourceToolId: "ai-brain",
      sourceKind: "brain",
      payloadKind: "analysis",
      title: "Cluster repeated requests",
      summary: "Review-only brain hop",
      payload: { cluster: true },
      projectId: "project-1", channelId: "channel-1",
      contentBuildId: "build-1",
      videoId: "video-1",
      evidence: ["comment:c1"],
      provenance: ["ai-brain"],
      suggestedTargets: ["opportunity-radar"],
      workflowId: "workflow:comment-to-new-video",
      parentPacketId: first.id,
      intent: "prepare",
      approvalState: "pending",
    })
    persistViewTubeActionPacket(second)
    const run = projectWorkflowChainHistory(SCOPE).runs[0]
    expect(run?.recipeId).toBe("comment-to-new-video")
    expect(run?.recipeTitle).toBe("Comment to New Video")
  })

  it("shows missing identities instead of inventing them", () => {
    const packet = createViewTubeActionPacket({
      sourceToolId: "vault",
      sourceKind: "vault",
      payloadKind: "asset",
      title: "Unscoped asset",
      summary: "No project identity attached.",
      payload: { assetId: "asset-1" },
      evidence: [],
      provenance: ["vault"],
      suggestedTargets: ["thumbnail-studio"],
      workflowId: "workflow-missing-1", channelId: "channel-1",
    })
    persistViewTubeActionPacket(packet)
    const run = projectWorkflowChainHistory(SCOPE).runs[0]
    expect(run?.missing).toEqual(expect.arrayContaining(["projectId", "contentBuildId", "videoId", "evidenceIds"]))
    expect(run?.identityContinuity.project).toBe(false)
  })
})
t.id)}`)
    const lineage = continueViewTubeLineage("ai-brain", "channel-1")
    const received = createViewTubeActionPacket({
      sourceToolId: "ai-brain",
      sourceKind: "brain",
      payloadKind: "analysis",
      title: "Cluster repeated requests",
      summary: "Review-only brain hop",
      payload: { cluster: true },
      projectId: "project-1",
      channelId: "channel-1",
      contentBuildId: "build-1",
      videoId: "video-1",
      evidence: ["comment:c1"],
      provenance: ["ai-brain"],
      suggestedTargets: ["opportunity-radar"],
      workflowId: lineage.workflowId,
      parentPacketId: lineage.parentPacketId,
    })
    persistViewTubeActionPacket(received)
    window.history.pushState({}, "", "/")

    expect(received.workflowId).toBe(sent.workflowId)
    const runs = projectWorkflowChainHistory(SCOPE).runs
    expect(runs).toHaveLength(1)
    expect(runs[0]?.hops.map((hop) => hop.packetId).sort()).toEqual([sent.id, received.id].sort())
    expect(runs[0]?.hops.find((hop) => hop.packetId === received.id)?.parentPacketId).toBe(sent.id)
  })

  it("does not continue a handoff addressed to a different tool or channel", () => {
    const sent = createViewTubeActionPacket({
      sourceToolId: "comment-responder",
      sourceKind: "studio-tool",
      payloadKind: "comment",
      title: "Audience request",
      summary: "Viewer asked for a follow-up.",
      payload: { commentId: "c1" },
      channelId: "channel-1",
      evidence: ["comment:c1"],
      provenance: ["comment-responder"],
      suggestedTargets: ["ai-brain"],
    })
    persistViewTubeActionPacket(sent)
    window.history.pushState({}, "", `/vault?handoff=${encodeURIComponent(sent.id)}`)
    expect(continueViewTubeLineage("vault", "channel-1")).toEqual({})
    window.history.pushState({}, "", `/ai-brain?handoff=${encodeURIComponent(sent.id)}`)
    expect(continueViewTubeLineage("ai-brain", "channel-2")).toEqual({})
    window.history.pushState({}, "", "/")
  })

  it("does not project packets owned by another channel in the same browser", () => {
    const packet = createViewTubeActionPacket({
      sourceToolId: "comment-responder",
      sourceKind: "studio-tool",
      payloadKind: "comment",
      title: "Other creator request",
      summary: "Belongs to a previous account.",
      payload: { commentId: "c9" },
      projectId: "project-other",
      channelId: "channel-other",
      contentBuildId: "build-other",
      videoId: "video-other",
      evidence: ["comment:c9"],
      provenance: ["comment-responder"],
      suggestedTargets: ["ai-brain"],
      workflowId: "workflow-other",
    })
    persistViewTubeActionPacket(packet)
    const history = projectWorkflowChainHistory(SCOPE)
    expect(history.packetCount).toBe(0)
    expect(history.runs).toHaveLength(0)
  })

  it("shows missing identities instead of inventing them", () => {
    const packet = createViewTubeActionPacket({
      sourceToolId: "vault",
      sourceKind: "vault",
      payloadKind: "asset",
      title: "Unscoped asset",
      summary: "No project identity attached.",
      payload: { assetId: "asset-1" },
      evidence: [],
      provenance: ["vault"],
      suggestedTargets: ["thumbnail-studio"],
      workflowId: "workflow-missing-1", channelId: "channel-1",
    })
    persistViewTubeActionPacket(packet)
    const run = projectWorkflowChainHistory(SCOPE).runs[0]
    expect(run?.missing).toEqual(expect.arrayContaining(["projectId", "contentBuildId", "videoId", "evidenceIds"]))
    expect(run?.identityContinuity.project).toBe(false)
  })
})
