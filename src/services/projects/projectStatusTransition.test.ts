import { beforeEach, describe, expect, it } from "vitest"
import type { Project } from "@/types"
import { getContentBuild, listContentBuildEvents, resetContentBuildRepositoryForTests } from "../asset-engine/ContentBuildRepository"
import { planProjectStatusTransition } from "./projectStatusTransition"

const project = (overrides: Partial<Project> = {}): Project => ({
 id: "project-status-a",
 name: "Napoleon — The Last Charge",
 status: "ideation",
 concept: "The final cavalry charge",
 niche: "Napoleonic history",
 plan: {
  concept: "The final cavalry charge",
  niche: "Napoleonic history",
 },
 ...overrides,
})

describe("planProjectStatusTransition", () => {
 beforeEach(() => {
  resetContentBuildRepositoryForTests()
 })

 it("moves the ContentBuild stage with the project status", () => {
  const transition = planProjectStatusTransition({
   project: project(),
   status: "production",
   sourceToolId: "project-builder",
  })

  expect(transition).toMatchObject({
   status: "production",
   synced: true,
   stage: "media",
   contentBuildIdChanged: true,
  })
  expect(getContentBuild(transition.contentBuildId!)?.stage).toBe("media")
 })

 it("reuses the existing ContentBuild instead of creating a second identity", () => {
  const first = planProjectStatusTransition({ project: project(), status: "scripting" })
  const buildEvents = listContentBuildEvents(first.contentBuildId!)

  const second = planProjectStatusTransition({
   project: project({ contentBuildId: first.contentBuildId!, status: "scripting" }),
   status: "review",
  })

  expect(second.contentBuildId).toBe(first.contentBuildId)
  expect(second.contentBuildIdChanged).toBe(false)
  expect(second.stage).toBe("review")
  expect(listContentBuildEvents(first.contentBuildId!).filter(event => event.eventType === "build.created"))
   .toHaveLength(buildEvents.filter(event => event.eventType === "build.created").length)
 })

 it("keeps lifecycle progress when the project is moved to the blocked lane", () => {
  const producing = planProjectStatusTransition({ project: project(), status: "production" })
  const blocked = planProjectStatusTransition({
   project: project({ contentBuildId: producing.contentBuildId!, status: "production" }),
   status: "blocked",
  })

  expect(blocked.stage).toBe("media")
  expect(blocked.synced).toBe(true)
 })

 it("honours an explicit ContentBuild stage on the project plan", () => {
  const transition = planProjectStatusTransition({
   project: project({
    status: "scripting",
    plan: { concept: "The final cavalry charge", niche: "Napoleonic history", contentBuildStage: "storyboard" },
   }),
   status: "scripting",
  })

  expect(transition.stage).toBe("storyboard")
 })

 it("reports the legacy producing status as media rather than regressing the stage", () => {
  const transition = planProjectStatusTransition({ project: project(), status: "producing" })
  expect(transition.stage).toBe("media")
 })
})
