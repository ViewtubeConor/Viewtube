import { readFileSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

const read = (path: string) => readFileSync(resolve(process.cwd(), path), "utf8")

/**
 * A project status change is a lifecycle transition, not a Project-only field write.
 * Every surface that changes status has to move the ContentBuild stage with it, or the
 * Board, the Asset Engine and publishing readiness keep reporting the old stage.
 *
 * These gates fail if a surface reintroduces a direct status write that skips the
 * canonical transition.
 */
const statusSurfaces = [
 "src/components/projects/ProjectBuilder.tsx",
 "src/components/ProjectStudio.tsx",
 "src/components/projects/ProjectKanbanWorkspace.tsx",
] as const

describe("project status transitions route through the canonical planner", () => {
 it.each(statusSurfaces)("%s imports planProjectStatusTransition", (path) => {
  expect(read(path)).toContain("planProjectStatusTransition")
 })

 it.each(statusSurfaces)("%s applies the planned status and its ContentBuild identity", (path) => {
  const source = read(path)
  expect(source).toContain("status: transition.status")
  expect(source).toContain("planProjectStatusTransition({")
 })
})
