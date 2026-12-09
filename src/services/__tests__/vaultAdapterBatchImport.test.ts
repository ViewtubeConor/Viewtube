// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"
import { addVaultAsset, createImportedVaultAssets, deleteVaultAsset, listVaultAssets, setVaultAssetState } from "../vaultAdapter"
import { addAssetsToVaultCollection, createVaultCollection, listVaultCollections } from "../vaultManualCollections"

const assetInput = (name: string) => ({
 name,
 kind: "image" as const,
 source: "imported" as const,
 projectId: null,
 projectName: null,
 toolId: null,
 generationId: null,
 driveFileId: null,
 folderId: null,
 url: null,
 previewUrl: null,
 mimeType: "image/png",
 tags: ["imported"],
 metadata: {},
})

describe("Vault batch asset storage", () => {
 beforeEach(() => localStorage.clear())

 it("creates a batch of imported assets with one asset-store write", () => {
  const setItem = vi.spyOn(Storage.prototype, "setItem")
  setItem.mockClear()

  const created = createImportedVaultAssets([
   assetInput("one.png"),
   assetInput("two.png"),
   assetInput("three.png"),
  ])

  expect(created).toHaveLength(3)
  expect(new Set(created.map((asset) => asset.id)).size).toBe(3)
  expect(listVaultAssets().map((asset) => asset.name)).toEqual(["one.png", "two.png", "three.png"])
  expect(setItem.mock.calls.filter(([key]) => key === "vt_creator_vault_assets_v1")).toHaveLength(1)
  setItem.mockRestore()
 })

 it("cleans a deleted asset out of its manual group without deleting other members", () => {
  const asset = addVaultAsset(assetInput("keep.png"))
  const removed = addVaultAsset(assetInput("remove.png"))
  const group = createVaultCollection("References")
  addAssetsToVaultCollection(group.id, [asset.id, removed.id])

  expect(setVaultAssetState(removed.id, { trashed: true })).not.toBeNull()
  expect(deleteVaultAsset(removed.id)).toBe(true)
  expect(listVaultCollections()[0].assetIds).toEqual([asset.id])
  expect(listVaultAssets().map((item) => item.id)).toEqual([asset.id])
 })
})
