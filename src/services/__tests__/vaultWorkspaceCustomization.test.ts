// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest"
import {
 DEFAULT_VAULT_WORKSPACE_STATE,
 readVaultWorkspaceState,
 writeVaultWorkspaceState,
} from "../vaultWorkspaceState"

describe("Vault workspace customization", () => {
 beforeEach(() => localStorage.clear())

 it("persists density, Arrange Mode, module visibility and module order", () => {
  writeVaultWorkspaceState({
   ...DEFAULT_VAULT_WORKSPACE_STATE,
   density: "compact",
   arrangeMode: true,
   visibleModules: ["asset-library", "inspector"],
   moduleOrder: ["asset-library", "inspector"],
  })

  expect(readVaultWorkspaceState()).toMatchObject({
   density: "compact",
   arrangeMode: true,
   visibleModules: ["asset-library", "inspector"],
   moduleOrder: ["asset-library", "inspector"],
  })
 })

 it("keeps all core modules visible by default", () => {
  expect(DEFAULT_VAULT_WORKSPACE_STATE.visibleModules).toContain("asset-library")
  expect(DEFAULT_VAULT_WORKSPACE_STATE.visibleModules).toContain("import-tags")
  expect(DEFAULT_VAULT_WORKSPACE_STATE.visibleModules).toContain("inspector")
 })
})

describe("Vault Library-first module order", () => {
 beforeEach(() => localStorage.clear())

 it("leads the default order with the Asset Library ahead of secondary tools", () => {
  const order = DEFAULT_VAULT_WORKSPACE_STATE.moduleOrder
  expect(order[0]).toBe("asset-library")
  for (const secondary of ["import-tags", "text-editor", "workspace-notes"] as const) {
   expect(order.indexOf(secondary)).toBeGreaterThan(order.indexOf("asset-library"))
  }
 })

 it("upgrades a never-customized previous default order to Library-first", () => {
  localStorage.setItem("vt_creator_vault_workspace_v1", JSON.stringify({
   ...DEFAULT_VAULT_WORKSPACE_STATE,
   moduleOrder: ["workspace-notes", "import-tags", "text-editor", "asset-library", "image-workbench", "video-workbench", "compare-versions", "task-center", "health-center", "relationship-review", "inspector"],
  }))
  expect(readVaultWorkspaceState().moduleOrder[0]).toBe("asset-library")
 })

 it("preserves a creator-arranged order", () => {
  writeVaultWorkspaceState({ ...DEFAULT_VAULT_WORKSPACE_STATE, moduleOrder: ["inspector", "asset-library"] })
  expect(readVaultWorkspaceState().moduleOrder).toEqual(["inspector", "asset-library"])
 })
})
