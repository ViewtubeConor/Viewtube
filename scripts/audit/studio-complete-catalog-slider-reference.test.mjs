import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"

const source = readFileSync(new URL("../../src/components/studio-hub/StudioHubCompletePrimitiveCatalog.tsx", import.meta.url), "utf8")

test("complete primitive catalog imports every canonical slider component it renders", () => {
  const rendersDoubleSplitSlider = /<StudioDoubleSplitSlider\\b/.test(source)
  const importsDoubleSplitSlider = /\\bStudioDoubleSplitSlider\\b/.test(
    source.match(/import \\{[\\s\\S]*?\\} from "\.\\.\\/\\.\\.\\/studio-ui\\/primitives\\/StudioControls"/)?.[0] ?? ""
  )
  assert.equal(rendersDoubleSplitSlider, false, "catalog should render the canonical StudioSlider API")
  assert.equal(importsDoubleSplitSlider, false, "catalog should not depend on the removed compatibility identifier")
  assert.match(source, /<StudioSlider\\b[^>]*layout="double"/, "double layout specimen should use StudioSlider with layout=double")
})
