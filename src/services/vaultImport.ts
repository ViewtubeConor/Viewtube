import type { VaultAssetKind } from "../types"
import { normalizeTag } from "./vaultLibraryFilters"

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

const MIME_KIND: Record<string, VaultAssetKind> = {
 "application/json": "json",
 "application/pdf": "document",
 "application/zip": "document",
 "application/x-zip-compressed": "document",
 "application/x-7z-compressed": "document",
 "application/x-rar-compressed": "document",
 "application/font-woff": "font",
 "application/x-font-ttf": "font",
 "application/x-font-opentype": "font",
}

const EXTENSION_KIND: Record<string, VaultAssetKind> = {
 png: "image", jpg: "image", jpeg: "image", gif: "image", webp: "image",
 avif: "image", bmp: "image", svg: "image", tif: "image", tiff: "image",
 heic: "image", heif: "image", psd: "image",
 mp4: "video", m4v: "video", mov: "video", webm: "video", mkv: "video",
 avi: "video", mpg: "video", mpeg: "video", m2v: "video", "3gp": "video",
 mp3: "audio", wav: "audio", m4a: "audio", aac: "audio", ogg: "audio",
 opus: "audio", flac: "audio", aiff: "audio", aif: "audio", mid: "audio",
 midi: "audio",
 ttf: "font", otf: "font", woff: "font", woff2: "font",
 json: "json",
 pdf: "document", txt: "document", md: "document", markdown: "document",
 rtf: "document", csv: "document", tsv: "document", doc: "document",
 docx: "document", xls: "document", xlsx: "document", ppt: "document",
 pptx: "document", html: "document", htm: "document", xml: "document",
 zip: "document", "7z": "document", rar: "document", gz: "document",
 tar: "document",
}

const inferFromMime = (mimeType: string): VaultAssetKind | null => {
 const mime = mimeType.trim().toLowerCase().split(";")[0]
 if (!mime || mime === "application/octet-stream" || mime === "binary/octet-stream") return null
 if (mime.startsWith("image/")) return "image"
 if (mime.startsWith("video/")) return "video"
 if (mime.startsWith("audio/")) return "audio"
 if (mime.startsWith("font/")) return "font"
 if (mime.includes("json")) return "json"
 if (mime.startsWith("text/") || mime.includes("pdf")) return "document"
 return MIME_KIND[mime] || null
}

const inferFromExtension = (fileName: string): VaultAssetKind | null => {
 const dot = fileName.lastIndexOf(".")
 if (dot <= 0 || dot === fileName.length - 1) return null
 return EXTENSION_KIND[fileName.slice(dot + 1).toLowerCase()] || null
}

const ascii = (bytes: Uint8Array, start: number, end: number): string =>
 String.fromCharCode(...bytes.slice(start, end))

const sniffVaultAssetKind = async (file: File): Promise<VaultAssetKind> => {
 try {
  const bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer())
  const signature = ascii(bytes, 0, Math.min(bytes.length, 16))

  if (
   bytes.length >= 8
   && bytes[0] === 0x89
   && signature.slice(1, 4) === "PNG"
   && bytes[4] === 0x0d
   && bytes[5] === 0x0a
   && bytes[6] === 0x1a
   && bytes[7] === 0x0a
  ) return "image"
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image"
  if (signature.startsWith("GIF8")) return "image"
  if (signature.startsWith("BM")) return "image"
  if (signature.startsWith("II*\u0000") || signature.startsWith("MM\u0000*")) return "image"
  if (signature.startsWith("RIFF") && signature.slice(8, 12) === "WEBP") return "image"

  if (signature.slice(4, 8) === "ftyp") return "video"
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) return "video"
  if (signature.startsWith("RIFF") && signature.slice(8, 11) === "AVI") return "video"
  if (bytes[0] === 0x00 && bytes[1] === 0x00 && bytes[2] === 0x01 && bytes[3] === 0xba) return "video"

  if (signature.startsWith("ID3") || signature.startsWith("fLaC") || signature.startsWith("OggS")) return "audio"
  if (signature.startsWith("RIFF") && signature.slice(8, 12) === "WAVE") return "audio"
  if (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0) return "audio"

  if (signature.startsWith("%PDF-")) return "document"
  if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) return "document"
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) return "document"
  if (signature.startsWith("7z\u00bc\u00af'\u001c")) return "document"
  if (signature.startsWith("Rar!")) return "document"

  if (signature.startsWith("wOFF") || signature.startsWith("wOF2") || signature.startsWith("OTTO")) return "font"
  if (bytes[0] === 0x00 && bytes[1] === 0x01 && bytes[2] === 0x00 && bytes[3] === 0x00) return "font"
 } catch {
  // Some browser File implementations do not expose readable bytes.
 }
 return "other"
}

/**
 * Detects the creator-facing asset kind using reliable MIME metadata first,
 * then a known extension, then a short file-signature read.
 */
export const inferVaultAssetKind = async (file: File): Promise<VaultAssetKind> => {
 const mimeKind = inferFromMime(file.type || "")
 if (mimeKind) return mimeKind
 const extensionKind = inferFromExtension(file.name)
 if (extensionKind) return extensionKind
 return sniffVaultAssetKind(file)
}

export const createPendingVaultImport = async (
 file: File,
 tags: string[],
 id: string = crypto.randomUUID(),
 metadata: Record<string, unknown> = {},
 previewUrl: string | null = null,
 groupIds: string[] = [],
): Promise<PendingVaultImport> => ({
 id,
 name: file.name,
 kind: await inferVaultAssetKind(file),
 mimeType: file.type || null,
 size: file.size,
 tags: [...tags],
 groupIds: [...groupIds],
 metadata: { ...metadata },
 previewUrl,
})

export const addTagsToPending = (
 items: readonly PendingVaultImport[],
 ids: readonly string[],
 tags: readonly string[],
): PendingVaultImport[] => {
 const selectedIds = new Set(ids)
 const additions: string[] = []
 const seen = new Set<string>()
 for (const rawTag of tags) {
  const tag = rawTag.trim()
  const identity = normalizeTag(tag)
  if (!identity || seen.has(identity)) continue
  seen.add(identity)
  additions.push(tag)
 }

 if (!selectedIds.size || !additions.length) return [...items]
 return items.map((item) => {
  if (!selectedIds.has(item.id)) return item
  const existing = new Set(item.tags.map(normalizeTag))
  const nextTags = [...item.tags]
  for (const tag of additions) {
   const identity = normalizeTag(tag)
   if (!existing.has(identity)) {
    existing.add(identity)
    nextTags.push(tag)
   }
  }
  return { ...item, tags: nextTags }
 })
}

export const addGroupsToPending = (
 items: readonly PendingVaultImport[],
 ids: readonly string[],
 groupIds: readonly string[],
): PendingVaultImport[] => {
 const selectedIds = new Set(ids)
 const additions = Array.from(new Set(groupIds.map((id) => id.trim()).filter(Boolean)))
 if (!selectedIds.size || !additions.length) return [...items]
 return items.map((item) => item.id !== undefined && selectedIds.has(item.id)
  ? { ...item, groupIds: Array.from(new Set([...item.groupIds, ...additions])) }
  : item)
}

export const updatePendingVaultImport = (
 item: PendingVaultImport,
 patch: Partial<Omit<PendingVaultImport, "id">>,
): PendingVaultImport => ({
 ...item,
 ...patch,
 id: item.id,
 tags: patch.tags ? [...patch.tags] : item.tags,
 groupIds: patch.groupIds ? [...patch.groupIds] : item.groupIds,
 metadata: patch.metadata ? { ...item.metadata, ...patch.metadata } : item.metadata,
})
