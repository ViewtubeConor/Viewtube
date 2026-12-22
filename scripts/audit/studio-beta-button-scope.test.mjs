/**
 * Guard: the beta button design is a scoped exception, never a new default.
 *
 * Canonical Studio buttons are flat: no shadow, no travel, no transition.
 * `src/styles/studio-beta-button-design.css` is the only stylesheet allowed to
 * give buttons a shadow or movement, and every one of its rules must be scoped
 * under `.vt-studio-beta-button-design`.
 */
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "../..")
const stylesDir = path.join(root, "src", "styles")
const BETA = "studio-beta-button-design.css"
const SCOPE = ".vt-studio-beta-button-design"

const sheets = fs
  .readdirSync(stylesDir)
  .filter((name) => name.startsWith("studio-") && name.endsWith(".css"))
  .map((name) => ({ name, css: fs.readFileSync(path.join(stylesDir, name), "utf8") }))

/** Split a stylesheet into `{ selector, body }` pairs, ignoring at-rule wrappers. */
const rulesOf = (css) => {
  const rules = []
  const re = /([^{}]+)\{([^{}]*)\}/g
  let match
  while ((match = re.exec(css))) {
    const selector = match[1].split("\n").filter((line) => !line.trim().startsWith("/*") && !line.trim().startsWith("*")).join(" ").trim()
    if (selector.startsWith("@")) continue
    rules.push({ selector, body: match[2] })
  }
  return rules
}

/** Documented legacy exception: the resource split button keeps its hover/press cast. */
const LEGACY_MOTION = /button\.vt-studio-resource-split-button/

test("only the beta sheet gives buttons shadow or travel", () => {
  const offenders = []
  for (const sheet of sheets) {
    if (sheet.name === BETA) continue
    for (const rule of rulesOf(sheet.css)) {
      if (!/button/i.test(rule.selector) || LEGACY_MOTION.test(rule.selector)) continue
      if (/box-shadow\s*:/.test(rule.body) || /(^|[\s;{])translate\s*:/.test(rule.body)) {
        const declarations = rule.body.match(/(box-shadow|translate)\s*:[^;}]+/g) ?? []
        if (declarations.some((d) => !/^\s*(box-shadow|translate)\s*:\s*(none|0)\b/.test(d))) {
          offenders.push(`${sheet.name}: ${rule.selector}`)
        }
      }
    }
  }
  assert.deepEqual(offenders, [], `Canonical buttons must stay flat:\n${offenders.join("\n")}`)
})

test("every beta shadow or travel rule is scoped to the beta class", () => {
  const beta = sheets.find((sheet) => sheet.name === BETA)
  assert.ok(beta, "the beta button design sheet must exist")
  const scoped = rulesOf(beta.css).filter((rule) => /box-shadow\s*:|(^|[\s;{])translate\s*:/.test(rule.body))
  assert.ok(scoped.length >= 3, "beta rules must cover rest, hover and press")
  for (const rule of scoped) assert.ok(rule.selector.includes(SCOPE), `unscoped beta rule: ${rule.selector}`)
})

test("the beta sheet is imported without displacing the final geometry owners", () => {
  const entry = fs.readFileSync(path.join(stylesDir, "studio-control-entry.css"), "utf8")
  const imports = [...entry.matchAll(/@import\s+"([^"]+)"/g)].map((match) => match[1])
  const at = (name) => imports.indexOf(name)
  assert.ok(at("./studio-beta-button-design.css") >= 0, "the beta sheet must be imported by the control entry")
  assert.ok(at("./studio-control-corrections-10-31.css") < at("./studio-beta-button-design.css"), "beta must load after the corrections layer")
  assert.ok(at("./studio-beta-button-design.css") < at("./studio-split-icon-section.css"), "beta must load before the shared icon geometry")
  assert.ok(at("./studio-split-icon-section.css") < at("./studio-split-button-geometry.css"), "icon sections must precede split perimeters")
  assert.ok(at("./studio-split-button-geometry.css") < at("./studio-text-caret.css"), "the caret stays the final control layer")
})


test("beta button geometry uses the approved five-pixel rest and 2.5-pixel hover", () => {
  const beta = sheets.find((sheet) => sheet.name === BETA);
  assert.match(beta.css, /--vt-beta-button-lift:\s*5px/);
  assert.match(beta.css, /--vt-beta-button-hover-lift:\s*2\.5px/);
  assert.match(beta.css, /--vt-beta-button-timing:\s*120ms cubic-bezier\(\.2, \.8, \.2, 1\)/);
});

test("standalone interaction explorer contains ten concepts and all four button families", () => {
  const explorer = fs.readFileSync(path.join(root, "docs", "design-labs", "beta-button-spring-lab.html"), "utf8");
  assert.equal((explorer.match(/\['0[1-9]'|\['10'/g) ?? []).length, 10);
  for (const family of ["Primary button", "Split action", "Square icon", "Circle icon"]) {
    assert.ok(explorer.includes(family), `missing button family: ${family}`);
  }
  for (const skin of ["v1", "v2", "v3", "v4"]) assert.ok(explorer.includes(skin), `missing square icon skin ${skin}`);
  for (const effect of ["notification", "rotated-toggle", "flip", "morph", "tooltip", "success", "pop"]) {
    assert.ok(explorer.toLowerCase().includes(effect), `missing square icon effect ${effect}`);
  }
  assert.match(explorer, /prefers-reduced-motion/);
});
