// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest"
import { projectScriptArchitectPath, resolveScriptArchitectProject, seedProjectScript } from "./scriptProjectHandoff"
import { clearScriptProjectState, readScriptProjectState, readScriptVault, saveScriptDraft, writeScriptProjectState } from "./scriptProjectStore"
import type { Project } from "../../types"

const source: Project = {
 id: "creator/project & 1", name: "Working title", status: "active", videoTitle: "How to compost",
 plan: { concept: "Composting", niche: "Gardening", audience: "Beginners", hook: "Start with one bucket" },
 script: "Show the bucket.\nExplain what goes in it.",
}

beforeEach(() => localStorage.clear())

describe("Project to Script Architect handoff", () => {
 it("round-trips the exact project ID and never falls back to another project", () => {
  const url = new URL(projectScriptArchitectPath(source.id), "https://example.test")
  expect(url.pathname).toBe("/script-architect")
  expect(resolveScriptArchitectProject([source], url.searchParams.get("projectId")!)).toBe(source)
  expect(resolveScriptArchitectProject([source], "missing")).toBeNull()
 })

 it("carries the selected brief and existing narration into the editor", () => {
  const seed = seedProjectScript(source)
  expect(seed.project).toMatchObject({ topic: "How to compost", niche: "Gardening", audience: "Beginners", angle: "Start with one bucket" })
  expect(seed.result?.fullScript).toBe(source.script)
  expect(seedProjectScript({ ...source, script: " " }).result).toBeNull()
 })

 it("keeps working and named drafts separate per project and channel", () => {
  const { project, result } = seedProjectScript(source)
  const a = JSON.stringify(["channel-1", source.id])
  const b = JSON.stringify(["channel-2", source.id])
  const c = JSON.stringify(["channel-1", "other-project"])
  for (const [index, scope] of [undefined, a, b, c].entries()) {
   const brief = { ...project, topic: `Topic ${index}` }
   writeScriptProjectState(brief, result, scope)
   saveScriptDraft("Same name", brief, result, scope)
  }
  for (const [index, scope] of [undefined, a, b, c].entries()) {
   expect(readScriptProjectState(scope)?.project.topic).toBe(`Topic ${index}`)
   expect(readScriptVault(scope).map(draft => draft.project.topic)).toEqual([`Topic ${index}`])
  }
  clearScriptProjectState(a)
  expect(readScriptProjectState(a)).toBeNull()
  expect(readScriptProjectState()?.project.topic).toBe("Topic 0")
  expect(readScriptVault(a)).toHaveLength(1)
 })
})
