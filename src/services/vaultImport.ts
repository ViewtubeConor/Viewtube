import type { VaultAssetKind } from "../types"

export type PendingVaultImport = {
 id: string
 name: string
 kind: VaultAssetKind
 mimeType: string | null
 size: number
 tags: string[]
 groupIds: string[]
 metadata: Record<string, unknown>
 previewUrl: string | null
}

const EXTENSION_KIND: Record<string, VaultAssetKind> = {
 avif: "image", bmp: "image", gif: "image", heic: "image", jpeg: "image", jpg: "image",
 png: "image", svg: "image", tif: "image", tiff: "image", webp: "image",
 mov: "video", mp4: "video", m4v: "video", mkv: "video", webm: "video", avi: "video",
 mp3: "audio", m4a: "audio", aac: "audio", flac: "audio", ogg: "audio", wav: "audio",
 ttf: "font", otf: "font", woff: "font", woff2: "font",
 json: "json",
 csv: "document", doc: "document", docx: "document", md: "document", pdf: "document",
 rtf: "document", txt: "document", xls: "document", xlsx: "document", zip: "document",
}

const kindFromMimeType = (mimeType: string): VaultAssetKind | null => {
 const mime = mimeType.toLowerCase().trim()
 if (!mime || mime === "application/octet-stream" || mime === "binary/octet-stream") return null
 if (mime.startsWith("image/")) return "image"
 if (mime.startsWith("video/")) return "video"
 if (mime.startsWith("audio/")) return "audio"
 if (mime.startsWith("font/") || mime.includes("font") || mime.includes("woff")) return "font"
 if (mime.includes("json")) return "json"
 if (mime.startsWith("text/") || mime.includes("pdf") || mime.includes("zip") || mime.includes("word") || mime.includes("spreadsheet")) return "document"
 return null
}

export const inferVaultAssetKind = (file: File): VaultAssetKind => {
 const mimeKind = kindFromMimeType(file.type)
 if (mimeKind) return mimeKind
 const extension = file.name.split(".").pop()?.toLowerCase() || ""
 return EXTENSION_KIND[extension] || "other"
}

/** Byte-signature fallback for files whose MIME and extension are missing or generic. */
export const inferVaultAssetKindFromFile = async (file: File): Promise<VaultAssetKind> => {
 const inferred = inferVaultAssetKind(file)
 if (inferred !== "other" || typeof file.slice !== "function") return inferred
 let bytes: Uint8Array
 try { bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer()) } catch { return inferred }
 const ascii = (start: number, length: number) => String.fromCharCode(...bytes.slice(start, start + length))
 if (bytes[0] === 0x89 && ascii(1, 3) === "PNG") return "image"
 if (ascii(0, 3) === "GIF") return "image"
 if (ascii(0, 2) === "BM") return "image"
 if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return "image"
 if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image"
 if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) return "document"
 if (ascii(0, 4) === "%PDF") return "document"
 if (ascii(0, 4) === "wOFF" || ascii(0, 4) === "wOF2") return "font"
 if (ascii(0, 4) === "OTTO" || ascii(0, 4) === "true" || ascii(0, 4) === "typ1") return "font"
 if (bytes[0] === 0x00 && bytes[1] === 0x01 && bytes[2] === 0x00 && bytes[3] === 0x00) return "font"
 if (ascii(0, 3) === "ID3" || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0)) return "audio"
 if (ascii(0, 4) === "OggS" || ascii(0, 4) === "fLaC") return "audio"
 if (ascii(4, 4) === "ftyp") return "video"
 return "other"
}

export const normalizeVaultTag = (tag: string): string => tag.trim().toLocaleLowerCase()

const mergeTags = (current: string[], additions: string[]): string[] => {
 const next = [...current]
 const seen = new Set(current.map(normalizeVaultTag).filter(Boolean))
 for (const raw of additions) {
  const tag = raw.trim()
  const key = normalizeVaultTag(tag)
  if (!key || seen.has(key)) continue
  seen.add(key)
  next.push(tag)
 }
 return next
}

export const addTagsToPending = (
 items: PendingVaultImport[],
 ids: string[] | null,
 tags: string[],
): PendingVaultImport[] => {
 const targets = ids ? new Set(ids) : null
 return items.map((item) => targets && !targets.has(item.id)
  ? item
  : { ...item, tags: mergeTags(item.tags, tags) })
}

export const addGroupsToPending = (
 items: PendingVaultImport[],
 ids: string[] | null,
 groupIds: string[],
): PendingVaultImport[] => {
 const targets = ids ? new Set(ids) : null
 const additions = Array.from(new Set(groupIds.filter(Boolean)))
 return items.map((item) => targets && !targets.has(item.id)
  ? item
  : { ...item, groupIds: Array.from(new Set([...(item.groupIds || []), ...additions])) })
}

export const createPendingVaultImport = (
 file: File,
 tags: string[],
 id: string = crypto.randomUUID(),
 metadata: Record<string, unknown> = {},
 previewUrl: string | null = null,
 detectedKind: VaultAssetKind = inferVaultAssetKind(file),
): PendingVaultImport => ({
 id,
 name: file.name,
 kind: detectedKind,
 mimeType: file.type || null,
 size: file.size,
 tags: mergeTags([], tags),
 groupIds: [],
 metadata: { ...metadata },
 previewUrl,
})

export const updatePendingVaultImport = (
 item: PendingVaultImport,
 patch: Partial<Omit<PendingVaultImport, "id" | "kind">>,
): PendingVaultImport => ({
 ...item,
 ...patch,
 id: item.id,
 kind: item.kind,
 tags: patch.tags ? mergeTags([], patch.tags) : item.tags,
 groupIds: patch.groupIds ? Array.from(new Set(patch.groupIds)) : item.groupIds,
 metadata: patch.metadata ? { ...item.metadata, ...patch.metadata } : item.metadata,
})
