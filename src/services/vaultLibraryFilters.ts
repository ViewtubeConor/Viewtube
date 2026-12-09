export type VaultLibraryTagAsset = {
 id: string
 tags?: readonly string[] | null
}

export type VaultLibraryGroup = {
 id: string
 name?: string
 assetIds: readonly string[]
}

export type VaultLibraryTagOption = {
 value: string
 label: string
 count: number
 special?: "untagged"
}

/**
 * Returns the stable, case-insensitive identity for a creator tag.
 * Display casing is kept separately by the first-seen option label.
 */
export const normalizeTag = (value: unknown): string =>
 typeof value === "string" ? value.trim().toLowerCase() : ""

/**
 * Migrates the legacy single-tag filter into a normalized multi-tag selection.
 * If a multi-tag value already exists, it is authoritative.
 */
export const migrateSelectedTag = (
 selectedTag: unknown,
 selectedTags: unknown,
): string[] => {
 const source = Array.isArray(selectedTags) && selectedTags.length > 0 ? selectedTags : [selectedTag]
 const seen = new Set<string>()
 const result: string[] = []

 for (const value of source) {
  const normalized = normalizeTag(value)
  if (!normalized || seen.has(normalized)) continue
  seen.add(normalized)
  result.push(normalized)
 }

 return result
}

/**
 * Builds one option per normalized tag. Counts are per asset, not per
 * duplicate tag occurrence. The first-seen spelling is the display label.
 * Untagged is always last and uses a reserved option value.
 */
export const buildTagOptions = (
 assets: readonly VaultLibraryTagAsset[],
): VaultLibraryTagOption[] => {
 const tags = new Map<string, { label: string; count: number }>()
 let untaggedCount = 0

 for (const asset of assets) {
  const seenOnAsset = new Set<string>()
  for (const rawTag of asset.tags || []) {
   const value = normalizeTag(rawTag)
   if (!value || seenOnAsset.has(value)) continue
   seenOnAsset.add(value)

   const current = tags.get(value)
   if (current) current.count += 1
   else tags.set(value, { label: rawTag.trim(), count: 1 })
  }
  if (seenOnAsset.size === 0) untaggedCount += 1
 }

 const options: VaultLibraryTagOption[] = [...tags.entries()]
  .map(([value, item]) => ({ value, label: item.label, count: item.count }))
  .sort((a, b) => a.label.localeCompare(b.label, undefined, { sensitivity: "base" }))

 options.push({
  value: "__untagged__",
  label: "Untagged",
  count: untaggedCount,
  special: "untagged",
 })

 return options
}

export const buildStableTagHotkeys = (
 tags: readonly string[],
 pinnedTags: readonly string[] = [],
): string[] => {
 const labels = new Map<string, string>()
 for (const rawTag of tags) {
  const value = normalizeTag(rawTag)
  if (value && !labels.has(value)) labels.set(value, rawTag.trim())
 }

 const ordered: string[] = []
 const pinned = new Set<string>()
 for (const rawTag of pinnedTags) {
  const value = normalizeTag(rawTag)
  const label = labels.get(value)
  if (!value || !label || pinned.has(value)) continue
  pinned.add(value)
  ordered.push(label)
 }

 const remaining = [...labels.entries()]
  .filter(([value]) => !pinned.has(value))
  .map(([, label]) => label)
  .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }))

 return [...ordered, ...remaining]
}

export type VaultLibraryGroupOption = {
 value: string
 label: string
 count: number
 special?: "ungrouped"
}

export const buildGroupOptions = (
 assets: readonly { id: string }[],
 groups: readonly VaultLibraryGroup[],
): VaultLibraryGroupOption[] => {
 const liveAssetIds = new Set(assets.map((asset) => asset.id))
 const groupedAssetIds = new Set<string>()
 const options: VaultLibraryGroupOption[] = groups.map((group) => {
  const groupAssetIds = new Set(group.assetIds.filter((assetId) => liveAssetIds.has(assetId)))
  groupAssetIds.forEach((assetId) => groupedAssetIds.add(assetId))
  return {
   value: group.id,
   label: group.name?.trim() || group.id,
   count: groupAssetIds.size,
  }
 })

 options.push({
  value: "__ungrouped__",
  label: "Ungrouped",
  count: assets.filter((asset) => !groupedAssetIds.has(asset.id)).length,
  special: "ungrouped",
 })
 return options
}

export const resolveGroupAllowList = (input: {
 assets: readonly { id: string }[]
 groups: readonly VaultLibraryGroup[]
 selectedGroupIds: readonly string[]
 includeUngrouped?: boolean
}): Set<string> | null => {
 const selectedIds = new Set(input.selectedGroupIds.filter(Boolean))
 const includeUngrouped = input.includeUngrouped === true
 if (selectedIds.size === 0 && !includeUngrouped) return null

 const liveAssetIds = new Set(input.assets.map((asset) => asset.id))
 const groupedAssetIds = new Set<string>()
 const allowedAssetIds = new Set<string>()

 for (const group of input.groups) {
  for (const assetId of group.assetIds) {
   if (!liveAssetIds.has(assetId)) continue
   groupedAssetIds.add(assetId)
   if (selectedIds.has(group.id)) allowedAssetIds.add(assetId)
  }
 }

 if (includeUngrouped) {
  for (const asset of input.assets) {
   if (!groupedAssetIds.has(asset.id)) allowedAssetIds.add(asset.id)
  }
 }

 return allowedAssetIds
}
