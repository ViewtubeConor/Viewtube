// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest"
import { addVaultAsset, searchVaultAssets } from "../vaultAdapter"

const createAsset = (name: string) => addVaultAsset({
 name,
 kind: "image",
 source: "local",
 projectId: null,
 projectName: null,
 toolId: null,
 generationId: null,
 driveFileId: null,
 folderId: null,
 url: null,
 previewUrl: null,
 mimeType: "image/png",
 tags: [],
 metadata: {},
})

describe("Vault asset search group allow-list", () => {
 beforeEach(() => localStorage.clear())

 it("applies the group allow-list before the result limit", () => {
  for (let index = 0; index < 105; index += 1) createAsset(`asset-${index}`)
  const target = createAsset("member-of-selected-group")

  const result = searchVaultAssets({
   sort: "name-asc",
   assetIdAllowList: [target.id],
   limit: 100,
  })

  expect(result.map((asset) => asset.id)).toEqual([target.id])
 })

 it("treats an empty allow-list as an intentional zero-result filter", () => {
  createAsset("visible-only-without-group-filter")

  expect(searchVaultAssets({ assetIdAllowList: [], limit: 100 })).toEqual([])
 })
})
