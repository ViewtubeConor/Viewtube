import { describe, expect, it } from "vitest"
import { computeDeterministicFacts } from "../brain/CreatorOnboardingProfileBuilder"
import {
  createFallbackGuidedQuestions,
  validateGuidedGamePlan,
  validateGuidedQuestionCopy,
} from "./guidedCreatorConversation"

describe("guided creator conversation contracts", () => {
  const selected = [
    { id: "primary_goal", canonicalText: "What is your primary goal?" },
    { id: "ideal_viewer", canonicalText: "Who do you most want to reach?" },
  ]

  it("accepts conversational copy only when it covers the selected questions exactly", () => {
    const result = validateGuidedQuestionCopy({
      greeting: "Welcome.",
      nextStepLine: "A couple of quick questions.",
      questions: [
        { questionId: "primary_goal", text: "What would you most like this channel to achieve?", chips: ["Grow the audience"], evidenceIds: [] },
        { questionId: "ideal_viewer", text: "Who do you most want your videos to reach?", chips: ["New viewers"], evidenceIds: [] },
      ],
    }, selected, new Set())
    expect(result.ok).toBe(true)
  })

  it("rejects added questions and unsupported evidence references", () => {
    const result = validateGuidedQuestionCopy({
      greeting: "Welcome.",
      nextStepLine: "Let's begin.",
      questions: [
        { questionId: "primary_goal", text: "Goal?", chips: [], evidenceIds: ["not-real"] },
        { questionId: "ideal_viewer", text: "Viewer?", chips: [], evidenceIds: [] },
        { questionId: "extra", text: "Extra?", chips: [], evidenceIds: [] },
      ],
    }, selected, new Set())
    expect(result.ok).toBe(false)
  })

  it("provides a concise safe fallback using the canonical question text", () => {
    const questions = createFallbackGuidedQuestions(selected)
    expect(questions).toHaveLength(2)
    expect(questions[0].text).toBe(selected[0].canonicalText)
    expect(questions.every(question => question.chips.length === 0)).toBe(true)
  })

  it("rejects game-plan steps that cite evidence outside the profile", () => {
    const steps = [1, 2, 3].map(index => ({
      id: String(index), title: "Review a video", studioTool: "Studio > Analytics > Reach",
      action: "Review the latest result.", whyItMatters: "Establish a baseline.",
      successMetric: "Record the current value.", checkInDays: 14, impact: 2, effort: 1,
      evidenceIds: ["fabricated-evidence"],
    }))
    expect(validateGuidedGamePlan({ summaryLine: "Start here.", steps, limitations: [] }, new Set(["channel:UC1"])).ok).toBe(false)
  })

  it("requires three to five actionable game-plan steps with review windows", () => {
    const steps = [1, 2, 3].map(index => ({
      id: String(index), title: "Review a video", studioTool: "Studio > Analytics > Reach",
      action: "Review the latest result.", whyItMatters: "Establish a baseline.",
      successMetric: "Record the current value.", checkInDays: 14, impact: 2, effort: 1,
      evidenceIds: ["channel:UC1"],
    }))
    expect(validateGuidedGamePlan({ summaryLine: "Start here.", steps, limitations: [] }, new Set(["channel:UC1"])).ok).toBe(true)
    expect(validateGuidedGamePlan({ summaryLine: "Start here.", steps: steps.slice(0, 2), limitations: [] }, new Set(["channel:UC1"])).ok).toBe(false)
  })

  it("ranks top videos by the shared multi-signal performance score when available", () => {
    const facts = computeDeterministicFacts({
      channelId: "UC1",
      videos: [
        { videoId: "views-only", title: "Views only", views: 100000, performanceScore: 10, publishedAt: "2026-12-01T00:00:00Z" },
        { videoId: "balanced", title: "Balanced", views: 50000, performanceScore: 40, publishedAt: "2026-12-02T00:00:00Z" },
      ],
      findings: [],
      answers: [],
    }, Date.parse("2026-12-30T00:00:00Z"))
    expect(facts.topVideos[0].videoId).toBe("balanced")
  })
})
