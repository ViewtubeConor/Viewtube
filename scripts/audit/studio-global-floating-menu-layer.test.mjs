import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "../..")
const read = (file) => fs.readFileSync(path.join(root, file), "utf8")
const floating = read("src/studio-ui/primitives/StudioFloatingMenu.tsx")
const controls = read("src/studio-ui/primitives/StudioControls.tsx")
const chevrons = read("src/studio-ui/primitives/StudioChevronDropdowns.tsx")
const video = read("src/studio-ui/primitives/StudioVideoCatalogDropdown.tsx")
const css = read("src/styles/studio-floating-menu.css")
const entry = read("src/styles/studio-control-entry.css")

test("the shared floating menu escapes component and module stacking contexts through a body portal", () => {
  assert.match(floating, /createPortal\(/)
  assert.match(floating, /document\.body/)
  assert.match(floating, /position:\s*fixed/)
  assert.match(css, /z-index:\s*2147483647/)
})

test("every Studio dropdown family uses the same floating menu layer", () => {
  for (const [name, source] of [["standard and legend dropdowns", controls], ["chevron dropdowns", chevrons], ["video catalog dropdown", video]]) {
    assert.match(source, /<StudioFloatingMenu\b/, name)
  }
})

test("floating menus preserve inherited Studio tokens and reposition on scroll and resize", () => {
  assert.match(floating, /getComputedStyle\(/)
  assert.match(floating, /addEventListener\(["']scroll["']/)
  assert.match(floating, /addEventListener\(["']resize["']/)
  assert.match(floating, /ResizeObserver/)
})

test("the global floating-menu stylesheet is loaded by the canonical Studio entry", () => {
  assert.match(entry, /studio-floating-menu\.css/)
})
