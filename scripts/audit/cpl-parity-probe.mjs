// Phase 0 probe: compares each primitive rendered in Representatives ("Direct Primitives") with the same primitive in family modules.
// Usage: node scripts/audit/cpl-parity-probe.mjs <url> [outFile]   e.g. http://localhost:5173/development
// Requires playwright and the running app. Key: data-vt-library-component="<ExportName>" (innermost element per name).
// Exits 1 with a message if the Representatives section or any specimens cannot be found.
import { writeFileSync } from "node:fs"

const url = process.argv[2]
const out = process.argv[3] ?? "cpl-parity-matrix.json"
if (!url) { console.error("usage: cpl-parity-probe.mjs <url> [outFile]"); process.exit(2) }

const PROPS = ["height", "width", "borderTopWidth", "borderTopColor", "borderTopLeftRadius", "backgroundColor", "color", "fontSize", "fontWeight", "letterSpacing", "boxShadow", "outlineWidth", "outlineColor", "transitionDuration", "paddingLeft", "paddingRight"]

const { chromium } = await import("playwright")
const browser = await chromium.launch()
const results = []
let failure = null
for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
  const page = await browser.newPage({ viewport })
  await page.goto(url, { waitUntil: "networkidle" })
  await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { d.open = true }))
  const report = await page.evaluate((props) => {
    const pick = (el) => { const cs = getComputedStyle(el); const o = {}; props.forEach((p) => { o[p] = cs[p] }); return o }
    const findReps = () => {
      const bySelector = document.querySelector('[data-vt-confirmed-representatives="true"], [data-vt-representatives="true"], .vt-confirmed-direct-representatives')
      if (bySelector) return { el: bySelector, via: "selector" }
      const heading = [...document.querySelectorAll("summary, h1, h2, h3, h4, [class*='title']")].find((e) => /^\s*direct primitives\s*$/i.test(e.textContent || ""))
      if (!heading) return null
      return { el: heading.closest("details") || heading.closest("section") || heading.parentElement, via: "heading" }
    }
    const found = findReps()
    if (!found || !found.el) return { error: "Representatives section not found (tried data-vt-confirmed-representatives, data-vt-representatives, .vt-confirmed-direct-representatives, and a 'Direct Primitives' heading)" }
    const reps = found.el
    const innermost = [...document.querySelectorAll("[data-vt-library-component]")].filter((el) => {
      const name = el.getAttribute("data-vt-library-component")
      return !el.querySelector(`[data-vt-library-component="${name}"]`)
    })
    const key = (el) => `${el.getAttribute("data-vt-library-component")}|${el.getAttribute("data-size") ?? el.getAttribute("data-vt-control-level") ?? ""}`
    const inReps = new Map(); const inModules = new Map()
    for (const el of innermost) {
      const bucket = reps.contains(el) ? inReps : inModules
      if (!bucket.has(key(el))) bucket.set(key(el), el)
    }
    const total = innermost.length
    if (!inReps.size) return { error: `zero Representatives specimens carry data-vt-library-component (found section via ${found.via}; ${total} specimens on page)` }
    if (!inModules.size) return { error: `zero module specimens carry data-vt-library-component (${total} specimens on page, all inside Representatives)` }
    const rows = []
    for (const [k, repEl] of inReps) {
      const modEl = inModules.get(k)
      if (!modEl) { rows.push({ key: k, status: "MISSING_IN_MODULES" }); continue }
      const a = pick(repEl); const b = pick(modEl)
      const changed = props.filter((p) => a[p] !== b[p]).map((p) => ({ prop: p, representative: a[p], module: b[p] }))
      rows.push({ key: k, status: changed.length ? "DIVERGENT" : "MATCH", changed })
    }
    for (const k of inModules.keys()) if (!inReps.has(k)) rows.push({ key: k, status: "MISSING_IN_REPRESENTATIVES" })
    if (!rows.some((r) => r.status === "MATCH" || r.status === "DIVERGENT")) return { error: "no key shared by Representatives and modules" }
    return { rows, via: found.via, counts: { representatives: inReps.size, modules: inModules.size } }
  }, PROPS)
  await page.close()
  if (report.error) { failure = `${viewport.width}px: ${report.error}`; break }
  results.push({ viewport, ...report })
}
await browser.close()
if (failure) { console.error(`PROBE FAILED: ${failure}. No matrix written.`); process.exit(1) }
writeFileSync(out, JSON.stringify(results, null, 2))
for (const r of results) {
  const c = r.rows.reduce((a, x) => ({ ...a, [x.status]: (a[x.status] ?? 0) + 1 }), {})
  console.log(`${r.viewport.width}px via=${r.via} reps=${r.counts.representatives} modules=${r.counts.modules}`, JSON.stringify(c))
}
console.log(`wrote ${out}`)
