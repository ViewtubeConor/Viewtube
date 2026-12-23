import test from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"

const html = await readFile(new URL("../../docs/prototypes/youtube-studio-publisher.html", import.meta.url), "utf8")

test("renders the four Studio publishing steps", () => {
  for (const label of ["Details", "Video elements", "Checks", "Visibility"]) assert.ok(html.includes(label))
})

test("covers the metadata and advanced settings inventory", () => {
  for (const label of ["Title", "Description", "Thumbnail", "Playlists", "Related video", "Audience", "Age restriction", "Paid promotion", "Altered or synthetic content", "Automatic chapters", "Featured places", "Tags", "Video language", "Caption certification", "Recording date", "Recording location", "License", "Allow embedding", "notify subscribers", "Shorts remixing", "Category", "Education details", "Monetization", "Comments and ratings"]) {
    assert.ok(html.includes(label), "Missing field: " + label)
  }
})

test("covers video elements, checks, and visibility choices", () => {
  for (const label of ["Subtitles and captions", "End screen", "Cards", "Copyright", "Likeness detection", "Ad suitability", "Private", "Unlisted", "Public", "Schedule", "Premiere"]) assert.ok(html.includes(label))
})

test("uses a safe private default and conditional field containers", () => {
  assert.match(html, /value="private" checked/)
  assert.ok(html.includes('id="schedule-fields"'))
  assert.ok(html.includes('id="education-fields"'))
  assert.ok(html.includes('id="paid-promotion-details"'))
  assert.ok(html.includes('id="problem-fields"'))
})

test("enforces the Studio title and description limits", () => {
  assert.match(html, /maxlength="100"/)
  assert.match(html, /maxlength="5000"/)
  assert.ok(html.includes("title-count"))
  assert.ok(html.includes("description-count"))
})

test("keeps the prototype disconnected from YouTube", () => {
  assert.ok(html.includes("DESIGN PROTOTYPE — NO YOUTUBE CONNECTION"))
  assert.ok(html.includes("Demonstration data"))
  assert.doesNotMatch(html, /googleapis\.com|youtube\.com\/upload/)
})

test("includes responsive and accessible foundations", () => {
  assert.match(html, /name="viewport"/)
  assert.match(html, /@media\s*\(max-width:/)
  assert.match(html, /aria-live="polite"/)
  assert.match(html, /:focus-visible/)
})

test("uses the canonical Studio Controls visual contract", () => {
  for (const token of ["--pair-a:", "--pair-b:", "--studio-standard:44px", "--studio-stroke:3px", "--studio-radius:6px", "font-weight:1000", "text-transform:uppercase", "grid-template-columns:repeat(4,minmax(0,1fr))", ".panel.active", ".card>summary"]) {
    assert.ok(html.includes(token), "Missing Studio Controls design token or primitive: " + token)
  }
  assert.match(html, /\.layout\{display:block;width:100%\}/)
  assert.match(html, /\.aside\{position:static/)
  assert.ok(html.includes("color-scheme:light"))
})
