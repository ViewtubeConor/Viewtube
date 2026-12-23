/**
 * One-time migration: multi-membership manual collections → exclusive groupId on assets.
 * Safe to call repeatedly (idempotent once the migration flag is set).
 */
import { listVaultAssets, updateVaultAsset } from "./vaultAdapter"
import { listVaultCollections } from "./vaultManualCollections"
import {
  deleteVaultGroupTree,
  listVaultGroups,
  resolveExclusiveGroupIdsFromMemberships,
  seedGroupsFromManualCollections,
} from "./vaultGroups"

const FLAG_KEY = "vt_creator_vault_org_migration_v2"

const canUseStorage = () => typeof window !== "undefined" && typeof localStorage !== "undefined"

export const migrateVaultOrganizationExclusiveGroups = (): {
  seededGroups: number
  assetsAssigned: number
  skipped: boolean
} => {
  if (!canUseStorage()) return { seededGroups: 0, assetsAssigned: 0, skipped: true }
  if (localStorage.getItem(FLAG_KEY) === "done") {
    return { seededGroups: 0, assetsAssigned: 0, skipped: true }
  }

  const allCollections = listVaultCollections()
  const brandKitIds = new Set(allCollections.filter((collection) => collection.role === "brand-kit").map((collection) => collection.id))
  for (const asset of listVaultAssets()) {
    if (asset.groupId && brandKitIds.has(asset.groupId)) updateVaultAsset(asset.id, { groupId: null })
  }
  for (const id of brandKitIds) deleteVaultGroupTree(id)

  const collections = allCollections.filter((collection) => collection.role === "standard")
  const seeded = seedGroupsFromManualCollections(
    collections.map((c) => ({ id: c.id, name: c.name })),
  )

  const memberships = collections.map((c) => ({ groupId: c.id, assetIds: c.assetIds || [] }))
  const exclusive = resolveExclusiveGroupIdsFromMemberships(memberships)

  let assetsAssigned = 0
  for (const asset of listVaultAssets()) {
    if (asset.groupId) continue
    const gid = exclusive.get(asset.id)
    if (!gid) continue
    if (updateVaultAsset(asset.id, { groupId: gid })) assetsAssigned += 1
  }

  for (const asset of listVaultAssets()) {
    const ids = Array.isArray(asset.projectIds) ? asset.projectIds : []
    if (ids.length) continue
    const seed = [asset.projectId, asset.projectName].filter(Boolean).map(String)
    if (!seed.length) continue
    updateVaultAsset(asset.id, { projectIds: Array.from(new Set(seed)) })
  }

  localStorage.setItem(FLAG_KEY, "done")
  return { seededGroups: seeded.length, assetsAssigned, skipped: false }
}

export const syncVaultGroupsFromManualCollections = () => {
  const collections = listVaultCollections().filter((collection) => collection.role === "standard")
  return seedGroupsFromManualCollections(collections.map((collection) => ({
    id: collection.id,
    name: collection.name,
  })))
}

export const listOrganizationGroupsForLibrary = () => {
  syncVaultGroupsFromManualCollections()
  return listVaultGroups()
}
