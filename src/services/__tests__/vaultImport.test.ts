// @vitest-environment jsdom
import { describe, expect, it } from "vitest"
import {
 addGroupsToPending,
 addTagsToPending,
 createPendingVaultImport,
 inferVaultAssetKind,
 updatePendingVaultImport,
} from "../vaultImport"

describe("Vault import preparation", () => {
 it("infers the canonical Vault kind from the browser file type", async () => {
  expect(await inferVaultAssetKind(new File(["x"], "shot.png", { type: "image/png" }))).toBe("image")
  expect(await inferVaultAssetKind(new File(["x"], "clip.mp4", { type: "video/mp4" }))).toBe("video")
  expect(await inferVaultAssetKind(new File(["x"], "mix.wav", { type: "audio/wav" }))).toBe("audio")
  expect(await inferVaultAssetKind(new File(["x"], "notes.md", { type: "text/markdown" }))).toBe("document")
 })

 it("prepares a staged import without creating a canonical Vault identity", async () => {
  const file = new File(["hello"], "notes.txt", { type: "text/plain" })
  const prepared = await createPendingVaultImport(
   file,
   ["research", "imported"],
   "pending-1",
   { width: 1200, height: 800 },
  )

  expect(prepared).toMatchObject({
   id: "pending-1",
   name: "notes.txt",
   kind: "document",
   mimeType: "text/plain",
   size: 5,
   tags: ["research", "imported"],
   metadata: { width: 1200, height: 800 },
  })
 })

 it("updates a staged draft without changing its temporary identity", async () => {
  const file = new File(["x"], "clip.mp4", { type: "video/mp4" })
  const pending = await createPendingVaultImport(file, ["imported"], "pending-9")
  const updated = updatePendingVaultImport(pending, {
   name: "Opening Charge.mp4",
   kind: "video",
   tags: ["imported", "b-roll"],
  })

  expect(updated).toMatchObject({
   id: "pending-9",
   name: "Opening Charge.mp4",
   kind: "video",
   tags: ["imported", "b-roll"],
  })
 })
 it("falls back from generic or empty MIME to a known file extension", async () => {
  expect(await inferVaultAssetKind(new File(["x"], "archive.zip", { type: "application/octet-stream" }))).toBe("document")
  expect(await inferVaultAssetKind(new File(["x"], "notes.md", { type: "" }))).toBe("document")
  expect(await inferVaultAssetKind(new File(["x"], "font.ttf", { type: "application/octet-stream" }))).toBe("font")
  expect(await inferVaultAssetKind(new File(["x"], "design.psd", { type: "" }))).toBe("image")
 })

 it("uses file signatures when MIME and extension do not identify the asset", async () => {
  const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  const pdfBytes = new TextEncoder().encode("%PDF-1.7")
  const fontBytes = new TextEncoder().encode("wOFF")

  expect(await inferVaultAssetKind(new File([pngBytes], "unknown.bin", { type: "application/octet-stream" }))).toBe("image")
  expect(await inferVaultAssetKind(new File([pdfBytes], "unknown.bin", { type: "" }))).toBe("document")
  expect(await inferVaultAssetKind(new File([fontBytes], "unknown.bin", { type: "application/octet-stream" }))).toBe("font")
 })

 it("prefers a reliable MIME type over a conflicting extension", async () => {
  expect(await inferVaultAssetKind(new File(["text"], "not-really.png", { type: "text/plain" }))).toBe("document")
 })

 it("applies tags and groups to exactly the selected pending imports", async () => {
  const file = new File(["x"], "asset.txt", { type: "text/plain" })
  const first = await createPendingVaultImport(file, ["Research"], "pending-a")
  const second = await createPendingVaultImport(file, ["Brand"], "pending-b")

  const tagged = addTagsToPending([first, second], ["pending-a"], [" research ", "Logo", "logo"])
  expect(tagged[0].tags).toEqual(["Research", "Logo"])
  expect(tagged[1].tags).toEqual(["Brand"])

  const grouped = addGroupsToPending(tagged, ["pending-b"], ["group-1", "group-1", "group-2"])
  expect(grouped[0].groupIds).toEqual([])
  expect(grouped[1].groupIds).toEqual(["group-1", "group-2"])
 })

})
