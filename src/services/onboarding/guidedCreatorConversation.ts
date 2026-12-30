import type { BrainAudienceEvidencePacket, ChannelKnowledgeModel } from "../../types"
import { selectGuidedQuestions } from "../../context/guidedQuestions"
import { readYouTubeAnalyticsCache } from "../analytics/DataStore"
import { getVtSyncSnapshot } from "../../features/vt-sync-local"
import { getLatestBrainOnboardingSnapshot, runFirstRunBrainOnboardingBootstrap } from "../brain/OnboardingBootstrap"
import {
  buildCreatorOnboardingProfile,
  type ProfileVideoFact,
  type ProfileBuildResult,
} from "../brain/CreatorOnboardingProfileBuilder"
import type { CreatorOnboardingProfile } from "../brain/CreatorOnboardingProfile"
import { buildCurrentCanonicalAnalyticsInsights } from "../brain/CurrentCanonicalAnalyticsInsights"
import type { DeterministicAnalyticsInsight } from "../brain/DeterministicAnalyticsInsights"
import { runBrainJsonTask } from "../brain/runtime/BrainJsonTask"
import {
  buildQuestionsUserText,
  QUESTIONS_SCHEMA,
  QUESTIONS_SYSTEM,
  GAMEPLAN_SCHEMA,
  GAMEPLAN_SYSTEM,
  buildGamePlanUserText,
} from "../brain/onboarding/OnboardingPrompts"
import { createOnboardingGateway, ONBOARDING_GENERATION_SETTINGS } from "../brain/onboarding/onboardingGeminiConfig"
import type { GuidedAnswer } from "./guidedOnboarding"
import { readFirstRunCommentConsent } from "./firstRunState"

export interface GuidedQuestionCopy {
  questionId: string
  text: string
  chips: string[]
  evidenceIds: string[]
}

export interface GuidedGamePlanStep {
  id: string
  title: string
  studioTool: string
  action: string
  whyItMatters: string
  successMetric: string
  checkInDays: number
  impact: 1 | 2 | 3
  effort: 1 | 2 | 3
  evidenceIds: string[]
  insightId?: string
}

export interface GuidedGamePlan {
  summaryLine: string
  steps: GuidedGamePlanStep[]
  limitations: string[]
}

export interface GuidedQuestionSet {
  greeting: string
  nextStepLine: string
  questions: GuidedQuestionCopy[]
  source: "model" | "fallback"
}

export interface GuidedProfileBuild {
  result: ProfileBuildResult
  gamePlan: GuidedGamePlan
  gamePlanSource: "model" | "fallback"
}

const asRecord = (value: unknown): Record<string, any> =>
  value && typeof value === "object" ? value as Record<string, any> : {}

const clean = (value: unknown): string => String(value ?? "").replace(/\\s+/g, " ").trim()

const metric = (video: Record<string, any>, ...keys: string[]): number | undefined => {
  const containers = [video, video.metrics, video.statistics, video.dataApiStats, video.metricsByWindow?.lifetime, video.metricsByWindow?.["365d"]].filter(Boolean)
  for (const container of containers) {
    for (const key of keys) {
      const raw = container[key] && typeof container[key] === "object" && "value" in container[key] ? container[key].value : container[key]
      if (raw === null || raw === undefined || raw === "") continue
      const parsed = Number(String(raw).replace(/[$,% ,]/g, ""))
      if (Number.isFinite(parsed)) return parsed
    }
  }
  return undefined
}

const collectVideoFacts = (): ProfileVideoFact[] => {
  const cache = asRecord(readYouTubeAnalyticsCache())
  const vt = getVtSyncSnapshot()
  const byId = new Map<string, Record<string, any>>()
  const cacheVideos = Array.isArray(cache.videos) ? cache.videos : []
  const syncVideos = Array.isArray(vt.videos) ? vt.videos : []
  for (const [index, raw] of cacheVideos.entries()) {
    const video = asRecord(raw)
    const id = clean(video.videoId || video.id) || `cache-video-${index}`
    byId.set(id, { ...video, videoId: id })
  }
  for (const [index, raw] of syncVideos.entries()) {
    const video = asRecord(raw)
    const id = clean(video.id || video.videoId) || `sync-video-${index}`
    const old = byId.get(id) || {}
    byId.set(id, {
      ...old, ...video, videoId: id,
      description: clean(video.description || video.descriptionSnippet || old.description),
      tags: Array.isArray(video.tags) && video.tags.length ? video.tags : old.tags,
      metrics: { ...asRecord(old.metrics), ...asRecord(video.metrics) },
    })
  }
  return Array.from(byId.values()).map(video => ({
    videoId: clean(video.videoId),
    title: clean(video.title),
    publishedAt: clean(video.publishedAt || video.uploadDate) || undefined,
    format: clean(video.format || video.creatorContentType || video.contentType || (video.isShort ? "short" : "")) || undefined,
    views: metric(video, "views", "viewCount", "estimatedViews"),
    avgViewDurationSec: metric(video, "averageViewDuration", "avgViewDurationSec"),
    ctrPercent: metric(video, "ctr", "impressionClickThroughRate"),
    impressions: metric(video, "impressions", "impressionCount"),
    comments: metric(video, "comments", "commentCount"),
    likes: metric(video, "likes", "likeCount"),
    description: clean(video.description || video.descriptionSnippet) || undefined,
    thumbnailUrl: clean(video.thumbnailUrl || video.thumbnail) || undefined,
    tags: Array.isArray(video.tags) ? video.tags.map(clean).filter(Boolean) : [],
  })).filter(video => video.videoId && video.title)
}

const evidenceHints = (model: ChannelKnowledgeModel | null, channelId: string) => {
  if (!model) return []
  const groups = [...(model.niche || []), ...(model.contentPillars || []), ...(model.audience || []), ...(model.contentFormats || [])]
  return groups.slice(0, 8).flatMap(item => {
    const evidenceId = item.evidenceIds?.[0]
    return evidenceId ? [{ text: item.summary || item.label, evidenceId, confidence: item.confidence as "high" | "medium" | "low" }] : []
  }).filter(item => Boolean(item.text))
}

export const createFallbackGuidedQuestions = (
  selected: { id: string; canonicalText: string }[],
): GuidedQuestionCopy[] => selected.map(question => ({
  questionId: question.id,
  text: question.canonicalText,
  chips: [],
  evidenceIds: [],
}))

export const validateGuidedQuestionCopy = (
  value: unknown,
  selected: { id: string; canonicalText: string }[],
  knownEvidenceIds: Set<string>,
): { ok: boolean; greeting: string; nextStepLine: string; questions: GuidedQuestionCopy[] } => {
  const raw = asRecord(value)
  const questions = Array.isArray(raw.questions) ? raw.questions : []
  const ids = questions.map(question => clean(asRecord(question).questionId))
  const expected = selected.map(question => question.id)
  const validQuestions = questions.map(question => {
    const item = asRecord(question)
    const evidenceIds = Array.isArray(item.evidenceIds) ? item.evidenceIds.map(clean) : []
    return {
      questionId: clean(item.questionId),
      text: clean(item.text),
      chips: Array.isArray(item.chips) ? item.chips.map(clean).filter(Boolean).slice(0, 4) : [],
      evidenceIds,
    }
  }) as GuidedQuestionCopy[]
  const ok =
    typeof raw.greeting === "string" && Boolean(clean(raw.greeting)) &&
    typeof raw.nextStepLine === "string" && Boolean(clean(raw.nextStepLine)) &&
    validQuestions.length === expected.length &&
    ids.length === new Set(ids).size &&
    expected.every((id, index) => ids[index] === id) &&
    validQuestions.every(question =>
      question.text.length > 0 && question.text.length <= 220 &&
      question.evidenceIds.every(id => knownEvidenceIds.has(id)),
    )
  return {
    ok,
    greeting: clean(raw.greeting),
    nextStepLine: clean(raw.nextStepLine),
    questions: validQuestions,
  }
}

export const prepareGuidedQuestions = async (input: {
  channelId: string
  creatorName?: string
}): Promise<{ questions: GuidedQuestionSet; channelTitle: string; channelSummary: string; evidencePacketId: string | null; syncStatus: "complete" | "partial" | "failed"; sourceVideoCount: number }> => {
  let snapshot = await getLatestBrainOnboardingSnapshot(input.channelId)
  if (!snapshot.evidencePacket || snapshot.run?.status !== "complete") {
    snapshot = await runFirstRunBrainOnboardingBootstrap({
      source: "auth_boot",
      confirmCommentRead: readFirstRunCommentConsent(),
    })
  }

  const cache = asRecord(readYouTubeAnalyticsCache())
  const vt = getVtSyncSnapshot()
  const channelProfile = asRecord(cache.profile || cache.channelBaseline)
  const channelTitle = clean(channelProfile.title || channelProfile.name || vt.channelName) || "your channel"
  const channelSummary = snapshot.toolContextPack?.summary || snapshot.knowledgeModel?.summary || clean(channelProfile.description || vt.channelDescription)
  const modelConfidence = (items: ChannelKnowledgeModel[keyof Pick<ChannelKnowledgeModel, "niche" | "contentFormats" | "successDrivers">]) =>
    items?.[0]?.confidence || "low"
  const confidences = [
    { questionId: "primary_niche", confidence: modelConfidence(snapshot.knowledgeModel?.niche || []), source: "analytics" as const },
    { questionId: "content_types", confidence: modelConfidence(snapshot.knowledgeModel?.contentFormats || []), source: "analytics" as const },
    { questionId: "most_successful_video", confidence: snapshot.knowledgeModel?.topEvidenceVideos?.length ? "high" as const : "none" as const, source: "analytics" as const },
  ]
  const selected = selectGuidedQuestions(confidences, 4).map(question => ({ id: question.id, canonicalText: question.title }))
  const knownEvidenceIds = new Set([
    ...(snapshot.evidencePacket?.evidence || []).map(item => item.id),
    ...(snapshot.knowledgeModel?.niche || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.contentPillars || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.audience || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.secondaryNiches || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.topicClusters || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.contentFormats || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.visualIdentity || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.creatorCommunication || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.growthOpportunities || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.successDrivers || []).flatMap(item => item.evidenceIds || []),
    ...(snapshot.knowledgeModel?.searchLanguage || []).flatMap(item => item.evidenceIds || []),
    `channel:${input.channelId}`,
  ])
  const hints = evidenceHints(snapshot.knowledgeModel, input.channelId)
  const fallback = createFallbackGuidedQuestions(selected)
  let questions: GuidedQuestionSet = {
    greeting: `Welcome${input.creatorName ? `, ${input.creatorName}` : ""}. I've started getting to know ${channelTitle}.`,
    nextStepLine: "I have a few questions to understand what you want to build and where you'd like the channel to go.",
    questions: fallback,
    source: "fallback",
  }

  try {
    const response = await runBrainJsonTask({
      channelId: input.channelId,
      surface: "onboarding",
      assetType: "guided-questions",
      capability: "analysis",
      systemInstruction: QUESTIONS_SYSTEM,
      userText: buildQuestionsUserText({
        creatorName: input.creatorName,
        channelTitle,
        selected,
        hints,
        syncStatus: snapshot.run?.status || "unavailable",
      }),
      responseSchema: QUESTIONS_SCHEMA,
      generation: ONBOARDING_GENERATION_SETTINGS.questions,
      gateway: createOnboardingGateway(),
    })
    const validated = validateGuidedQuestionCopy(response.value, selected, knownEvidenceIds)
    if (validated.ok) questions = { ...validated, source: "model" }
  } catch {
    // The deterministic canonical questions remain available when model access is unavailable.
  }

  const sourceVideoCount = snapshot.evidencePacket?.sourceCounts.videos || 0
  const syncStatus = snapshot.run?.status === "complete" && sourceVideoCount > 0 ? "complete" : snapshot.run?.status === "complete" ? "partial" : "failed"
  return { questions, channelTitle, channelSummary, evidencePacketId: snapshot.evidencePacket?.id || null, syncStatus, sourceVideoCount }
}

export const buildGuidedCreatorProfile = async (input: {
  channelId: string
  answers: GuidedAnswer[]
  questionText: Record<string, string>
}): Promise<GuidedProfileBuild> => {
  const cache = asRecord(readYouTubeAnalyticsCache())
  const vt = getVtSyncSnapshot()
  const profile = asRecord(cache.profile || cache.channelBaseline)
  const snapshot = await getLatestBrainOnboardingSnapshot(input.channelId)
  const videoFacts = collectVideoFacts()
  const analytics = buildCurrentCanonicalAnalyticsInsights({ channelId: input.channelId })
  const result = await buildCreatorOnboardingProfile({
    channelId: input.channelId,
    channelTitle: clean(profile.title || profile.name || vt.channelName) || undefined,
    channelDescription: clean(profile.description || profile.snippet?.description || vt.channelDescription) || undefined,
    videos: videoFacts,
    findings: analytics.findings,
    answers: input.answers,
    questionText: input.questionText,
    knownEvidenceIds: [
      ...(snapshot.evidencePacket?.evidence || []).map(item => item.id),
      ...(snapshot.knowledgeModel?.niche || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.secondaryNiches || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.contentPillars || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.topicClusters || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.contentFormats || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.audience || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.visualIdentity || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.creatorCommunication || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.growthOpportunities || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.successDrivers || []).flatMap(item => item.evidenceIds || []),
      ...(snapshot.knowledgeModel?.searchLanguage || []).flatMap(item => item.evidenceIds || []),
    ],
    audienceEvidence: snapshot.evidencePacket?.audienceEvidence as BrainAudienceEvidencePacket | undefined,
  })
  const gamePlan = await buildGuidedGamePlan({
    channelId: input.channelId,
    profile: result.profile,
    facts: result.facts,
    findings: analytics.findings,
    analyticsLimitations: analytics.limitations,
    knownEvidenceIds: new Set([
      `channel:${input.channelId}`,
      ...videoFacts.map(video => `video:${video.videoId}`),
      ...(snapshot.evidencePacket?.evidence || []).map(item => item.id),
      ...analytics.findings.flatMap(finding => [finding.id, ...finding.evidenceRefs]),
      ...result.profile.goals.evidenceIds,
      ...result.profile.channel.evidenceIds,
      ...result.profile.contentStyle.evidenceIds,
      ...result.profile.audience.evidenceIds,
      ...result.profile.creatorType.evidenceIds,
      ...result.profile.recentActivity.flatMap(claim => claim.evidenceIds),
      ...result.profile.inferredReasons.flatMap(claim => claim.evidenceIds),
      ...result.profile.trajectory.claim.evidenceIds,
    ]),
  })
  return { result, gamePlan: gamePlan.value, gamePlanSource: gamePlan.source }
}

const validateGuidedGamePlan = (
  value: unknown,
  knownEvidenceIds: Set<string>,
): { ok: boolean; plan: GuidedGamePlan } => {
  const raw = asRecord(value)
  const rawSteps = Array.isArray(raw.steps) ? raw.steps : []
  const steps = rawSteps.map(step => {
    const item = asRecord(step)
    return {
      id: clean(item.id),
      title: clean(item.title),
      studioTool: clean(item.studioTool),
      action: clean(item.action),
      whyItMatters: clean(item.whyItMatters),
      successMetric: clean(item.successMetric),
      checkInDays: Number(item.checkInDays),
      impact: Number(item.impact) as 1 | 2 | 3,
      effort: Number(item.effort) as 1 | 2 | 3,
      evidenceIds: Array.isArray(item.evidenceIds) ? item.evidenceIds.map(clean) : [],
      ...(item.insightId ? { insightId: clean(item.insightId) } : {}),
    }
  })
  const plan: GuidedGamePlan = {
    summaryLine: clean(raw.summaryLine),
    steps,
    limitations: Array.isArray(raw.limitations) ? raw.limitations.map(clean).filter(Boolean) : [],
  }
  const allowedTools = new Set([
    "Studio > Analytics > Reach", "Studio > Analytics > Engagement", "Studio > Analytics > Audience",
    "Studio > Content > Test & compare (thumbnails/titles)",
    "Studio > Content > Video details (title, description, tags, chapters)",
    "Studio > Content > Editor (end screens, cards)", "Studio > Playlists",
    "Studio > Customization > Channel layout", "Studio > Community (posts)", "Studio > Comments",
  ])
  const ok =
    plan.summaryLine.length > 0 &&
    steps.length >= 3 && steps.length <= 5 &&
    new Set(steps.map(step => step.id)).size === steps.length &&
    steps.every(step =>
      allowedTools.has(step.studioTool) &&
      Boolean(step.id && step.title && step.studioTool && step.action && step.whyItMatters && step.successMetric) &&
      Number.isInteger(step.checkInDays) && step.checkInDays >= 7 && step.checkInDays <= 28 &&
      [1, 2, 3].includes(step.impact) && [1, 2, 3].includes(step.effort) &&
      step.evidenceIds.length > 0 && step.evidenceIds.every(id => knownEvidenceIds.has(id)),
    )
  return { ok, plan }
}

const buildGuidedGamePlan = async (input: {
  channelId: string
  profile: CreatorOnboardingProfile
  facts: ProfileBuildResult["facts"]
  knownEvidenceIds: Set<string>
  findings: DeterministicAnalyticsInsight[]
  analyticsLimitations: string[]
}): Promise<{ value: GuidedGamePlan; source: "model" | "fallback" }> => {
  const evidenceIds = [...input.knownEvidenceIds]
  const goal = input.profile.goals.text
  const fallbackEvidence = input.facts.topVideos[0]?.videoId
    ? [`video:${input.facts.topVideos[0].videoId}`]
    : [`channel:${input.channelId}`]
  const fallback: GuidedGamePlan = {
    summaryLine: "Start with a few focused reviews, then use the results to choose what to improve next.",
    steps: [
      {
        id: "review-packaging", title: "Review your strongest video", studioTool: "Studio > Content > Video details (title, description, tags, chapters)",
        action: input.facts.topVideos[0]?.title
          ? `Review the title, thumbnail, and description of “${input.facts.topVideos[0].title}” and note one packaging choice worth testing.`
          : "Choose one representative video and review its title, thumbnail, and description before changing anything.",
        whyItMatters: "A clear baseline helps distinguish a deliberate experiment from an unmeasured change.",
        successMetric: "Record the current title, thumbnail, impressions, and click-through rate where available.",
        checkInDays: 14, impact: 2, effort: 1, evidenceIds: fallbackEvidence,
      },
      {
        id: "review-audience", title: "Listen for audience questions", studioTool: "Studio > Comments",
        action: "Review recent viewer comments and note recurring questions or requests before planning the next video.",
        whyItMatters: "Audience language can reveal what viewers want clarified without assuming every comment represents the whole audience.",
        successMetric: "Save three recurring questions or mark this input unavailable if comments are not accessible.",
        checkInDays: 14, impact: 2, effort: 1,
        evidenceIds: input.profile.audience.evidenceIds.length ? input.profile.audience.evidenceIds : [`channel:${input.channelId}`],
      },
      {
        id: "review-goal", title: "Choose one measurable priority", studioTool: "Studio > Analytics > Engagement",
        action: `Use your stated priority (“${goal.replace(/^You said your main goal is: /, "").slice(0, 160)}”) to select one metric to review weekly.`,
        whyItMatters: "A single agreed priority makes the next review more useful than chasing several unrelated metrics.",
        successMetric: "Record the baseline metric and review it again in 14 days.",
        checkInDays: 14, impact: 3, effort: 1, evidenceIds: input.profile.goals.evidenceIds.length ? input.profile.goals.evidenceIds : [`channel:${input.channelId}`],
      },
    ],
    limitations: [
      "This is a starter plan, not a forecast or a promise of growth.",
      ...(input.analyticsLimitations.length ? input.analyticsLimitations : input.findings.length ? [] : ["Canonical time-series findings are not available for this channel yet."]),
    ],
  }
  try {
    const response = await runBrainJsonTask({
      channelId: input.channelId,
      surface: "onboarding",
      assetType: "guided-game-plan",
      capability: "analysis",
      systemInstruction: GAMEPLAN_SYSTEM,
      userText: buildGamePlanUserText({
        profile: input.profile,
        facts: input.facts,
        findings: input.findings,
        goal,
        insightLibrary: [],
        evidenceIds,
      }),
      responseSchema: GAMEPLAN_SCHEMA,
      generation: ONBOARDING_GENERATION_SETTINGS.gamePlan,
      gateway: createOnboardingGateway(),
    })
    const validated = validateGuidedGamePlan(response.value, input.knownEvidenceIds)
    if (validated.ok) return { value: validated.plan, source: "model" }
  } catch {
    // Keep the evidence-linked deterministic plan available when model access is unavailable.
  }
  return { value: fallback, source: "fallback" }
}

export { validateGuidedGamePlan }
