// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest"
import { createVaultGroup, listVaultGroups, seedGroupsFromManualCollections } from "../vaultGroups"

describe("Vault Group synchronization", () => {
 beforeEach(() => localStorage.clear())

 it("adds newly created manual Groups without discarding existing hierarchy", () => {
  const parent = createVaultGroup("Parent")
  const child = createVaultGroup("Child", parent.id, "manual-collection-child")

  const synced = seedGroupsFromManualCollections([
   { id: parent.id, name: "Renamed Parent" },
   { id: "legacy-group", name: "Legacy Group" },
  ])

  expect(synced.map((group) => group.id)).toEqual(expect.arrayContaining([parent.id, "manual-collection-child", "legacy-group"]))
  expect(listVaultGroups().find((group) => group.id === parent.id)?.name).toBe("Renamed Parent")
  expect(listVaultGroups().find((group) => group.id === "manual-collection-child")?.parentId).toBe(parent.id)
 })

 it("does not create duplicate Groups when synchronization repeats", () => {
  const input = [{ id: "group-a", name: "Group A" }]
  seedGroupsFromManualCollections(input)
  seedGroupsFromManualCollections(input)
  expect(listVaultGroups().filter((group) => group.id === "group-a")).toHaveLength(1)
 })
})
