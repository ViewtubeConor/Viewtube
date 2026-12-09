// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest"
import { addVaultAsset, searchVaultAssets } from "../vaultAdapter"

const createAsset = (name: string, tags: string[]) => addVaultAsset({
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
 tags,
 metadata: {},
})

describe("Vault asset tag search normalization", () => {
 beforeEach(() => localStorage.clear())

 it("matches tags case-insensitively and ignores surrounding whitespace", () => {
  const asset = createAsset("brand-reference.png", [" Brand ", "Logo"])

  expect(searchVaultAssets({ tags: ["brand"], tagMode: "all" }).map((item) => item.id)).toEqual([asset.id])
  expect(searchVaultAssets({ tags: [" BRAND ", " logo "], tagMode: "all" }).map((item) => item.id)).toEqual([asset.id])
 })

 it("preserves ANY and ALL semantics after tag normalization", () => {
  const first = createAsset("brand.png", ["Brand"])
  const second = createAsset("research.png", [" Research "])

  const any = searchVaultAssets({ tags: ["brand", " research "], tagMode: "any" })
  const all = searchVaultAssets({ tags: ["brand", "research"], tagMode: "all" })

  expect(any.map((item) => item.id).sort()).toEqual([first.id, second.id].sort())
  expect(all).toEqual([])
 })
})
