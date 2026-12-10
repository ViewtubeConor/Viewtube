// Phase 0 probe: compares the same primitive kind inside Representatives vs family modules.
// Usage: node scripts/audit/cpl-parity-probe.mjs <url> [outFile]
// Requires playwright. Selectors below are ASSUMPTIONS taken from source (data-vt-confirmed-representatives,
// data-vt-studio-control-kind, data-vt-control-level); adjust after first run.
import { writeFileSync } from "node:fs"

const url = process.argv[2]
const out = process.argv[3] ?? "cpl-parity-matrix.json"
if (!url) { console.error("usage: cpl-parity-probe.mjs <url> [outFile]"); process.exit(2) }

const PROPS = ["height", "width", "borderTopWidth", "borderTopColor", "borderTopLeftRadius", "backgroundColor", "color", "fontSize", "fontWeight", "letterSpacing", "boxShadow", "outlineWidth", "outlineColor", "transitionDuration", "paddingLeft", "paddingRight"]

const { chromium } = await import("playwright")
const browser = await chromium.launch()
const results = []
for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const page = await browser.newPage({ viewport })
  await page.goto(url, { waitUntil: "networkidle" })
  await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true }))
  const rows = await page.evaluate((props) => {
    const pick = (el) => { const cs = getComputedStyle(el); const o = {}; props.forEach((p) => { o[p] = cs[p] }); return o }
    const reps = document.querySelector('[data-vt-confirmed-representatives="true"]')
    const all = [...document.querySelectorAll("[data-vt-studio-control-kind]")]
    const key = (el) => `${el.getAttribute("data-vt-studio-control-kind")}|${el.getAttribute("data-vt-control-level") ?? ""}`
    const inReps = new Map(); const inModules = new Map()
    for (const el of all) {
      const bucket = reps && reps.contains(el) ? inReps : inModules
      if (!bucket.has(key(el))) bucket.set(key(el), el)
    }
    const diffs = []
    for (const [k, repEl] of inReps) {
      const modEl = inModules.get(k)
      if (!modEl) { diffs.push({ key: k, status: "MISSING_IN_MODULES" }); continue }
      const a = pick(repEl); const b = pick(modEl)
      const changed = props.filter((p) => a[p] !== b[p]).map((p) => ({ prop: p, representative: a[p], module: b[p] }))
      diffs.push({ key: k, status: changed.length ? "DIVERGENT" : "MATCH", changed })
    }
    for (const k of inModules.keys()) if (!inReps.has(k)) diffs.push({ key: k, status: "MISSING_IN_REPRESENTATIVES" })
    return diffs
  }, PROPS)
  results.push({ viewport, rows })
  await page.close()
}
await browser.close()
writeFileSync(out, JSON.stringify(results, null, 2))
const divergent = results.flatMap((r) => r.rows).filter((r) => r.status !== "MATCH").length
console.log(`wrote ${out}; non-matching rows: ${divergent}`)
process.exit(0)
