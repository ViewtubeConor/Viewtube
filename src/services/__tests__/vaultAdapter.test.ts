// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"
import {
 createImportedVaultAssets,
 searchVaultAssets,
} from "../vaultAdapter"

describe("Vault asset adapter", () => {
 beforeEach(() => localStorage.clear())

 it("applies group allow-lists before the 100-result cap", () => {
  const assets = Array.from({ length: 120 }, (_, index) => ({
   id: `asset-${index}`,
   name: `Asset ${index}`,
   kind: "image",
   source: "local",
   tags: [],
   metadata: {},
   updatedAt: index,
  }))
  localStorage.setItem("vt_creator_vault_assets_v1", JSON.stringify(assets))

  const groupIds = assets.slice(105).map((asset) => asset.id)
  const result = searchVaultAssets({ assetIds: groupIds, limit: 100 })

  expect(result).toHaveLength(15)
  expect(result.map((asset) => asset.id)).toEqual(groupIds.slice().reverse())
 })

 it("creates a batch of canonical assets with one storage write", () => {
  const setItem = vi.spyOn(Storage.prototype, "setItem")
  const inputs = [
   { name: "One", kind: "image", source: "imported", tags: [], metadata: {} },
   { name: "Two", kind: "video", source: "imported", tags: [], metadata: {} },
  ] as never[]

  const created = createImportedVaultAssets(inputs)

  expect(created).toHaveLength(2)
  expect(new Set(created.map((asset) => asset.id)).size).toBe(2)
  expect(JSON.parse(localStorage.getItem("vt_creator_vault_assets_v1") || "[]")).toHaveLength(2)
  expect(setItem).toHaveBeenCalledTimes(1)
 })
})
