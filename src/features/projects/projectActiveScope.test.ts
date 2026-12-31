import { describe, expect, it } from "vitest"
import { activeProjectIdAfterRemoval } from "./projectActiveScope"

describe("activeProjectIdAfterRemoval", () => {
 it("clears the active project when the removed project was active", () => {
  expect(activeProjectIdAfterRemoval({ activeProjectId: "project-1", removedProjectId: "project-1" })).toBeNull()
 })

 it("keeps a different active project selected", () => {
  expect(activeProjectIdAfterRemoval({ activeProjectId: "project-2", removedProjectId: "project-1" })).toBe("project-2")
 })

 it("stays empty when nothing was active", () => {
  expect(activeProjectIdAfterRemoval({ activeProjectId: null, removedProjectId: "project-1" })).toBeNull()
  expect(activeProjectIdAfterRemoval({ removedProjectId: "project-1" })).toBeNull()
 })
})
