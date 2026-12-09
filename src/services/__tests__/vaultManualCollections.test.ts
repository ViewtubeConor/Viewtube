// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest"
import {
 addAssetsToVaultCollection,
 addAssetsToVaultCollections,
 createVaultCollection,
 listVaultCollections,
 removeAssetFromVaultCollection,
 removeVaultAssetFromCollections,
} from "../vaultManualCollections"

describe("Vault manual collections", () => {
 beforeEach(() => localStorage.clear())

 it("creates a named collection and adds canonical asset IDs without copies", () => {
  const collection = createVaultCollection("Campaign A")
  const updated = addAssetsToVaultCollection(collection.id, ["asset-1", "asset-2", "asset-1"])

  expect(updated?.assetIds).toEqual(["asset-1", "asset-2"])
  expect(listVaultCollections()[0].name).toBe("Campaign A")
 })

 it("removes one asset from a collection without deleting the asset", () => {
  const collection = createVaultCollection("Refs")
  addAssetsToVaultCollection(collection.id, ["a", "b"])
  const updated = removeAssetFromVaultCollection(collection.id, "a")

  expect(updated?.assetIds).toEqual(["b"])
 })
 it("adds assets to multiple groups with one collection-store write", () => {
  const first = createVaultCollection("First")
  const second = createVaultCollection("Second")
  const setItem = vi.spyOn(Storage.prototype, "setItem")
  setItem.mockClear()

  const updated = addAssetsToVaultCollections([first.id, second.id], ["asset-1", "asset-2", "asset-1"])

  expect(updated.map((item) => item.assetIds)).toEqual([
   ["asset-1", "asset-2"],
   ["asset-1", "asset-2"],
  ])
  expect(setItem.mock.calls.filter(([key]) => key === "vt_creator_vault_manual_collections_v1")).toHaveLength(1)
  setItem.mockRestore()
 })

 it("removes a deleted asset from every manual group in one operation", () => {
  const first = createVaultCollection("First")
  const second = createVaultCollection("Second")
  addAssetsToVaultCollections([first.id, second.id], ["asset-1", "asset-2"])

  expect(removeVaultAssetFromCollections("asset-1")).toBe(true)
  expect(listVaultCollections().map((item) => item.assetIds)).toEqual([
   ["asset-2"],
   ["asset-2"],
  ])
 })

})
