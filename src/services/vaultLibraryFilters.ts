export type VaultLibraryTagOption = {
 value: string
 label: string
 count: number
}

type TaggedAsset = { id: string; tags?: string[] }
type GroupRecord = { id: string; assetIds: string[] }

export const normalizeVaultLibraryTag = (tag: string): string =>
 tag.trim().toLocaleLowerCase()

export const buildVaultTagOptions = (
 assets: TaggedAsset[],
): VaultLibraryTagOption[] => {
 const options = new Map<string, VaultLibraryTagOption>()
 for (const asset of assets) {
  const seenOnAsset = new Set<string>()
  for (const rawTag of asset.tags || []) {
   const value = normalizeVaultLibraryTag(String(rawTag))
   if (!value || seenOnAsset.has(value)) continue
   seenOnAsset.add(value)
   const current = options.get(value)
   if (current) current.count += 1
   else options.set(value, { value, label: String(rawTag).trim(), count: 1 })
  }
 }
 return [...options.values()].sort((a, b) => a.value.localeCompare(b.value))
}

export const migrateSelectedTags = (
 legacyTag: string | null | undefined,
 selectedTags: string[] | null | undefined,
): string[] => {
 const values = [legacyTag || "", ...(selectedTags || [])]
 const seen = new Set<string>()
 const result: string[] = []
 for (const raw of values) {
  const label = String(raw || "").trim()
  const key = normalizeVaultLibraryTag(label)
  if (!key || seen.has(key)) continue
  seen.add(key)
  result.push(label)
 }
 return result
}

/**
 * Resolve selected manual groups to a de-duplicated asset allow-list.
 * "ungrouped" is a virtual option and means assets absent from every live group.
 * Null means no group filter is active.
 */
export const resolveGroupAllowList = (
 groups: GroupRecord[],
 selectedGroupIds: string[],
 assets: Array<{ id: string }>,
): string[] | null => {
 if (!selectedGroupIds.length) return null
 const liveAssetIds = new Set(assets.map((asset) => asset.id))
 const membership = new Set<string>()
 const selected = new Set(selectedGroupIds)
 const includeUngrouped = selected.has("ungrouped")
 for (const group of groups) {
  if (!selected.has(group.id)) continue
  for (const id of group.assetIds || []) {
   if (liveAssetIds.has(id)) membership.add(id)
  }
 }
 if (includeUngrouped) {
  const groupedIds = new Set(groups.flatMap((group) => group.assetIds || []))
  for (const asset of assets) if (!groupedIds.has(asset.id)) membership.add(asset.id)
 }
 return [...membership]
}
