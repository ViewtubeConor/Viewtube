import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const file = path.resolve(import.meta.dirname, "../../docs/design-labs/beta-button-position-easing-lab.html");
const html = fs.readFileSync(file, "utf8");

test("Studio beta motion lab uses the canonical Studio control geometry and palette", () => {
  assert.equal((html.match(/class="sample"/g) ?? []).length, 10);
  assert.match(html, /--studio-standard-height:\s*44px/);
  assert.match(html, /--studio-standard-stroke:\s*3px/);
  assert.match(html, /--studio-standard-radius:\s*6px/);
  assert.match(html, /--pair-a/);
  assert.match(html, /--pair-b/);
  assert.match(html, /font:\s*1000\s+14px\/1/);
  assert.match(html, /text-transform:\s*uppercase/);
});

test("hover and press animate actual positional translate values, not custom-property proxies", () => {
  assert.match(html, /transition:\s*translate var\(--return-duration\) var\(--return-curve\)/);
  assert.match(html, /translate:\s*-2\.5px -2\.5px/);
  assert.match(html, /translate:\s*-5px -5px/);
  assert.match(html, /translate:\s*0 0/);
  assert.doesNotMatch(html, /--tx\s*:|--ty\s*:/);
  assert.doesNotMatch(html, /transform:\s*[^;]*(?:scale|rotate|skew)\s*\(/i);
});

test("short pointer and keyboard clicks remain visibly pressed before easing back", () => {
  assert.match(html, /pointerdown/);
  assert.match(html, /pointerup/);
  assert.match(html, /pointercancel/);
  assert.match(html, /data-press-holding/);
  assert.match(html, /setTimeout\(\(\) => \{/);
  assert.match(html, /keydown/);
  assert.match(html, /keyup/);
});

test("split controls move as one shell and reduced motion disables travel", () => {
  assert.match(html, /class="motion-surface split-surface"/);
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
  assert.match(html, /translate:\s*0 0 !important/);
});
