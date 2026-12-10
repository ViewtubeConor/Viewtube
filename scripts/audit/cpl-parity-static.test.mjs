// Static (no browser) CPL checks. Run: node --test scripts/audit/cpl-parity-static.test.mjs
import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const barrel = readFileSync("src/studio-ui/index.ts", "utf8")
const taxonomy = readFileSync("src/components/studio-hub/confirmedCatalogTaxonomy.ts", "utf8")

const valueExports = () => {
  const names = new Set()
  const noTypes = barrel.replace(/export\s+type\s*\{[^}]*\}\s*from\s*"[^"]*"\s*;?/g, "")
  for (const m of noTypes.matchAll(/export\s*\{([^}]*)\}\s*from/g)) {
    for (const part of m[1].split(",")) {
      const t = part.trim(); if (!t) continue
      const alias = t.split(/\s+as\s+/); names.add((alias[1] ?? alias[0]).trim())
    }
  }
  return names
}

const arrayBlock = (name) => {
  const start = taxonomy.indexOf(name); const end = taxonomy.indexOf("] as const", start)
  return [...taxonomy.slice(start, end).matchAll(/"([A-Za-z0-9_]+)"/g)].map((m) => m[1])
}

const KNOWN_STALE_NON_SPECIMEN = new Set(["STUDIO_CONTROL_GLOBAL_RULE_EXCEPTIONS", "useStudioInteractionFocus"]) // remove in Phase 6 (D7)

test("every required catalog export is exported by the barrel", () => {
  const exported = valueExports()
  const required = arrayBlock("CONFIRMED_CATALOG_REQUIRED_EXPORTS")
  assert.ok(required.length > 50)
  assert.deepEqual(required.filter((n) => !exported.has(n)), [])
})

test("non-specimen register has no unknown stale entries", () => {
  const exported = valueExports()
  const block = taxonomy.slice(taxonomy.indexOf("CONFIRMED_CATALOG_NON_SPECIMEN_EXPORTS"))
  const keys = [...block.matchAll(/^\s{2}([A-Za-z0-9_]+):\s*"/gm)].map((m) => m[1])
  const stale = keys.filter((k) => !exported.has(k) && !KNOWN_STALE_NON_SPECIMEN.has(k))
  assert.deepEqual(stale, [])
})

test("unsorted never silently falls back to Compositions", () => {
  assert.match(taxonomy, /return "unsorted"/)
})
