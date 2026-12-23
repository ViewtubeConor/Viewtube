import { listVaultAssets, updateVaultAsset } from "./vaultAdapter"

export type VaultManualCollectionRole = "standard" | "brand-kit"

export type VaultManualCollection = {
 id: string
 name: string
 role: VaultManualCollectionRole
 assetIds: string[]
 createdAt: number
 updatedAt: number
}

const STORAGE_KEY = "vt_creator_vault_manual_collections_v1"

const canUseStorage = () => typeof window !== "undefined" && typeof localStorage !== "undefined"

const writeCollections = (items: VaultManualCollection[]) => {
 if (!canUseStorage()) return
 localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const listVaultCollections = (): VaultManualCollection[] => {
 if (!canUseStorage()) return []
 try {
  const raw = localStorage.getItem(STORAGE_KEY)
  const parsed = raw ? JSON.parse(raw) : []
  return Array.isArray(parsed)
   ? (parsed as Array<Partial<VaultManualCollection>>).map((item) => ({
     ...item,
     id: String(item.id || crypto.randomUUID()),
     name: String(item.name || "Untitled Collection"),
     role: item.role === "brand-kit" ? "brand-kit" : "standard",
     assetIds: Array.isArray(item.assetIds) ? item.assetIds.filter((id): id is string => typeof id === "string") : [],
     createdAt: typeof item.createdAt === "number" ? item.createdAt : Date.now(),
     updatedAt: typeof item.updatedAt === "number" ? item.updatedAt : Date.now(),
    }))
   : []
 } catch {
  return []
 }
}

export const createVaultCollection = (name: string): VaultManualCollection => {
 const now = Date.now()
 const collection: VaultManualCollection = {
  id: crypto.randomUUID(),
  name: name.trim() || "Untitled Collection",
  role: "standard",
  assetIds: [],
  createdAt: now,
  updatedAt: now,
 }
 writeCollections([collection, ...listVaultCollections()])
 return collection
}

export const addAssetsToVaultCollection = (
 id: string,
 assetIds: string[],
): VaultManualCollection | null => {
 const items = listVaultCollections()
 const current = items.find((item) => item.id === id)
 if (!current) return null
 const additions = Array.from(new Set(assetIds.filter(Boolean)))
 const now = Date.now()
 if (current.role === "standard") {
  const moving = new Set(additions)
  for (const assetId of additions) updateVaultAsset(assetId, { groupId: id })
  const updatedItems = items.map((item) => {
   if (item.role !== "standard") return item
   const nextIds = item.id === id
    ? Array.from(new Set([...item.assetIds.filter((value) => !moving.has(value)), ...additions]))
    : item.assetIds.filter((value) => !moving.has(value))
   return nextIds.length === item.assetIds.length && nextIds.every((value, index) => value === item.assetIds[index])
    ? item
    : { ...item, assetIds: nextIds, updatedAt: now }
  })
  writeCollections(updatedItems)
  return updatedItems.find((item) => item.id === id) || null
 }
 const updated = { ...current, assetIds: Array.from(new Set([...current.assetIds, ...additions])), updatedAt: now }
 writeCollections(items.map((item) => item.id === id ? updated : item))
 return updated
}

export const addAssetsToVaultCollections = (
 groupIds: string[],
 assetIds: string[],
): VaultManualCollection[] => {
 const firstGroupId = groupIds.find((groupId) => (
  listVaultCollections().some((item) => item.id === groupId && item.role === "standard")
 ))
 if (!firstGroupId || !assetIds.length) return []
 const updated = addAssetsToVaultCollection(firstGroupId, assetIds)
 return updated ? [updated] : []
}

export const assignVaultAssetsToGroups = (
 assignments: Array<{ groupId: string; assetIds: string[] }>,
): VaultManualCollection[] => {
 const firstGroupByAsset = new Map<string, string>()
 for (const assignment of assignments) {
  if (!assignment.groupId) continue
  for (const assetId of assignment.assetIds) {
   if (assetId && !firstGroupByAsset.has(assetId)) firstGroupByAsset.set(assetId, assignment.groupId)
  }
 }
 if (!firstGroupByAsset.size) return []
 const items = listVaultCollections()
 const validGroupIds = new Set(items.filter((item) => item.role === "standard").map((item) => item.id))
 const assignmentsByGroup = new Map<string, string[]>()
 for (const [assetId, groupId] of firstGroupByAsset) {
  if (!validGroupIds.has(groupId)) continue
  updateVaultAsset(assetId, { groupId })
  const ids = assignmentsByGroup.get(groupId) || []
  ids.push(assetId)
  assignmentsByGroup.set(groupId, ids)
 }
 const assignedIds = new Set(firstGroupByAsset.keys())
 const now = Date.now()
 const updated = items.map((item) => {
  if (item.role !== "standard") return item
  const additions = assignmentsByGroup.get(item.id) || []
  const nextIds = Array.from(new Set([
   ...item.assetIds.filter((assetId) => !assignedIds.has(assetId)),
   ...additions,
  ]))
  return nextIds.length === item.assetIds.length && nextIds.every((value, index) => value === item.assetIds[index])
   ? item
   : { ...item, assetIds: nextIds, updatedAt: now }
 })
 writeCollections(updated)
 return updated.filter((item) => assignmentsByGroup.has(item.id))
}

export const removeAssetFromVaultCollections = (assetId: string): void => {
 if (!assetId) return
 const items = listVaultCollections()
 let changed = false
 const updated = items.map((item) => {
  if (!item.assetIds.includes(assetId)) return item
  changed = true
  return { ...item, assetIds: item.assetIds.filter((id) => id !== assetId), updatedAt: Date.now() }
 })
 if (changed) writeCollections(updated)
}

export const removeAssetFromVaultCollection = (
 id: string,
 assetId: string,
): VaultManualCollection | null => {
 const items = listVaultCollections()
 const current = items.find((item) => item.id === id)
 if (!current) return null
 const updated = {
  ...current,
  assetIds: current.assetIds.filter((value) => value !== assetId),
  updatedAt: Date.now(),
 }
 if (current.role === "standard") {
  const asset = listVaultAssets().find((value) => value.id === assetId)
  if (asset?.groupId === id) updateVaultAsset(assetId, { groupId: null })
 }
 writeCollections(items.map((item) => item.id === id ? updated : item))
 return updated
}

export const deleteVaultCollection = (id: string): void => {
 const current = listVaultCollections().find((item) => item.id === id)
 if (current?.role === "standard") {
  for (const asset of listVaultAssets()) {
   if (asset.groupId === id) updateVaultAsset(asset.id, { groupId: null })
  }
 }
 writeCollections(listVaultCollections().filter((item) => item.id !== id))
}


export const getVaultBrandKit = (): VaultManualCollection | null =>
 listVaultCollections().find((item) => item.role === "brand-kit") || null

export const setVaultCollectionRole = (
 id: string,
 role: VaultManualCollectionRole,
): VaultManualCollection | null => {
 const items = listVaultCollections()
 const current = items.find((item) => item.id === id)
 if (!current) return null

 const now = Date.now()
 const nextItems = items.map((item) => {
  if (role === "brand-kit" && item.id !== id && item.role === "brand-kit") {
   return { ...item, role: "standard" as const, updatedAt: now }
  }
  if (item.id === id) return { ...item, role, updatedAt: now }
  return item.role ? item : { ...item, role: "standard" as const }
 })
 writeCollections(nextItems)
 return nextItems.find((item) => item.id === id) || null
}


export const renameVaultCollection = (
 id: string,
 nextName: string,
): VaultManualCollection | null => {
 const name = nextName.trim()
 if (!name) return null
 const items = listVaultCollections()
 const current = items.find((item) => item.id === id)
 if (!current) return null
 const duplicate = items.some((item) => item.id !== id && item.name.trim().toLowerCase() === name.toLowerCase())
 if (duplicate) return null
 const updated: VaultManualCollection = {
  ...current,
  name,
  updatedAt: Date.now(),
 }
 writeCollections(items.map((item) => item.id === id ? updated : item))
 return updated
}


export const createVaultBrandKit = (
 assetIds: string[] = [],
): VaultManualCollection => {
 const existing = getVaultBrandKit()
 if (existing) {
  return addAssetsToVaultCollection(existing.id, assetIds) || existing
 }

 const collection = createVaultCollection("Brand Kit")
 const promoted = setVaultCollectionRole(collection.id, "brand-kit") || collection
 return addAssetsToVaultCollection(promoted.id, assetIds) || promoted
}
