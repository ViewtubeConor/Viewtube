import { describe, expect, it } from "vitest"
import {
 buildGroupOptions,
 buildStableTagHotkeys,
 buildTagOptions,
 migrateSelectedTag,
 normalizeTag,
 resolveGroupAllowList,
} from "../vaultLibraryFilters"

describe("Vault library filter helpers", () => {
 it("normalizes tag identity by trimming whitespace and ignoring case", () => {
  expect(normalizeTag("  Brand  ")).toBe("brand")
  expect(normalizeTag("BRAND")).toBe("brand")
  expect(normalizeTag("   ")).toBe("")
 })

 it("migrates the legacy single selected tag and deduplicates multi-tag values", () => {
  expect(migrateSelectedTag(" Brand ", undefined)).toEqual(["brand"])
  expect(migrateSelectedTag(" Brand ", [])).toEqual(["brand"])
  expect(migrateSelectedTag("Brand", ["brand", " Logo ", "LOGO"])).toEqual(["brand", "logo"])
  expect(migrateSelectedTag(null, [])).toEqual([])
 })

 it("builds case-insensitive tag options with first-seen labels and live per-asset counts", () => {
  const options = buildTagOptions([
   { id: "a", tags: ["Brand", "brand", "Logo"] },
   { id: "b", tags: ["brand"] },
   { id: "c", tags: [] },
   { id: "d", tags: ["Logo", "Research"] },
  ])

  expect(options).toEqual([
   { value: "brand", label: "Brand", count: 2 },
   { value: "logo", label: "Logo", count: 2 },
   { value: "research", label: "Research", count: 1 },
   { value: "__untagged__", label: "Untagged", count: 1, special: "untagged" },
  ])
 })

 it("resolves selected groups as a union and includes only truly ungrouped live assets", () => {
  const allowList = resolveGroupAllowList({
   assets: [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }],
   groups: [
    { id: "logos", assetIds: ["a", "b", "deleted"] },
    { id: "research", assetIds: ["b", "c"] },
   ],
   selectedGroupIds: ["logos", "research"],
   includeUngrouped: true,
  })

  expect([...allowList || []].sort()).toEqual(["a", "b", "c", "d"])
 })

 it("returns null when no group restriction is active and an empty set for stale selected groups", () => {
  const assets = [{ id: "a" }]
  const groups = [{ id: "logos", assetIds: ["a"] }]

  expect(resolveGroupAllowList({ assets, groups, selectedGroupIds: [] })).toBeNull()
  expect([...resolveGroupAllowList({ assets, groups, selectedGroupIds: ["deleted"] }) || []]).toEqual([])
 })

 it("treats ungrouped as assets with no membership in any current group", () => {
  const allowList = resolveGroupAllowList({
   assets: [{ id: "a" }, { id: "b" }, { id: "c" }],
   groups: [{ id: "logos", assetIds: ["a", "deleted"] }],
   selectedGroupIds: [],
   includeUngrouped: true,
  })

  expect([...allowList || []].sort()).toEqual(["b", "c"])
 })
 it("builds group counts from live asset IDs and places Ungrouped last", () => {
  const options = buildGroupOptions(
   [{ id: "a" }, { id: "b" }, { id: "c" }],
   [
    { id: "logos", name: "Logos", assetIds: ["a", "a", "deleted"] },
    { id: "research", name: "Research", assetIds: ["b"] },
   ],
  )

  expect(options).toEqual([
   { value: "logos", label: "Logos", count: 1 },
   { value: "research", label: "Research", count: 1 },
   { value: "__ungrouped__", label: "Ungrouped", count: 1, special: "ungrouped" },
  ])
 })

 it("keeps an Untagged option available even when its live count is zero", () => {
  const options = buildTagOptions([{ id: "a", tags: ["Brand"] }])
  expect(options[options.length - 1]).toEqual({
   value: "__untagged__",
   label: "Untagged",
   count: 0,
   special: "untagged",
  })
 })

 it("orders pinned tag hotkeys first and keeps the remainder alphabetical", () => {
  expect(buildStableTagHotkeys(
   ["Research", "Brand", "brand", "Logo", "Draft"],
   ["Logo", "Brand"],
  )).toEqual(["Logo", "Brand", "Draft", "Research"])
 })

})
