import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import postcss from "postcss";

const read = (path) => readFileSync(path, "utf8");
const entry = read("src/styles/studio-control-entry.css");
const foundation = read("src/styles/studio-split-foundation.css");
const splitFamily = read("src/styles/studio-control-split.css");
const buttonGeometry = read("src/styles/studio-split-button-geometry.css");
const iconSections = read("src/styles/studio-split-icon-section.css");
const sideRails = read("src/styles/studio-side-rail-unify.css");

test("split foundation is registered immediately after the split family layer", () => {
  assert.ok(entry.indexOf('studio-control-split.css') >= 0);
  assert.ok(entry.indexOf('studio-split-foundation.css') > entry.indexOf('studio-control-split.css'));
  assert.ok(entry.indexOf('studio-split-foundation.css') < entry.indexOf('studio-control-fields.css'));
  assert.equal((entry.match(/studio-split-foundation\.css/g) || []).length, 1);
});

test("shared left, right and double shell grid geometry has one stylesheet owner", () => {
  for (const layout of ["left", "right", "double"]) {
    assert.ok(foundation.includes(`[data-vt-studio-control="true"][data-vt-studio-split="${layout}"]`));
  }
  assert.match(foundation, /grid-template-columns:\s*var\(--vt-studio-control-height, 44px\) minmax\(0, 1fr\)/);
  assert.match(foundation, /grid-template-columns:\s*minmax\(0, 1fr\) var\(--vt-studio-control-height, 44px\)/);
  assert.match(foundation, /var\(--vt-studio-control-height, 44px\)[\s\S]*?minmax\(0, 1fr\)[\s\S]*?var\(--vt-studio-control-height, 44px\)/);
  assert.doesNotMatch(splitFamily, /\[data-vt-studio-control="true"\]\[data-vt-studio-split\]\s*\{/);
});

test("foundation owns one shell perimeter and interior rail dividers", () => {
  assert.match(foundation, /\.vt-studio-split-shell\s*\{[^}]*border:\s*var\(--vt-studio-control-stroke, 3px\) solid #000/);
  assert.match(foundation, /\.vt-studio-split-shell\s*\{[^}]*border-radius:\s*var\(--vt-studio-control-radius, 6px\)/);
  assert.match(foundation, /\[data-rail="start"\]\s*\{[^}]*border-right:\s*var\(--vt-studio-control-stroke, 3px\) solid #000/s);
  assert.match(foundation, /\[data-rail="end"\]\s*\{[^}]*border-left:\s*var\(--vt-studio-control-stroke, 3px\) solid #000/s);
  assert.doesNotMatch(splitFamily, /\.vt-studio-split-shell\s*\{[^}]*border:/s);
});

test("foundation preserves face-only buttons and protects native split-input label geometry", () => {
  assert.match(foundation, /\[data-vt-studio-split-face\]/);
  assert.match(foundation, /data-vt-studio-split\]:not\(\[data-vt-studio-split-input="true"\]\) \[data-vt-studio-split-label\]/);
  assert.match(foundation, /data-vt-studio-split-rail\]\[data-rail="start"\]/);
  assert.match(foundation, /data-vt-studio-split-rail\]\[data-rail="end"\]/);
});

test("icon sizing and side-stepper interactions remain in their existing owners", () => {
  assert.match(iconSections, /\[data-vt-studio-split-rail\][\s\S]*?width:\s*var\(--vt-studio-control-height\)/);
  assert.match(iconSections, /--vt-split-icon-size/);
  assert.match(sideRails, /\.vt-studio-side-counter__actions/);
  assert.match(sideRails, /vt-studio-counter-pop/);
  assert.doesNotMatch(foundation, /\.vt-studio-side-counter__actions|\.vt-studio-value-toggle__arrow-stack/);
});

test("foundation and split family stylesheets parse as valid CSS", () => {
  assert.doesNotThrow(() => postcss.parse(foundation));
  assert.doesNotThrow(() => postcss.parse(splitFamily));
  assert.doesNotThrow(() => postcss.parse(buttonGeometry));
});


test("split buttons and badges share one shell perimeter owner", async () => {
  const controls = read("src/studio-ui/primitives/StudioControls.tsx");
  for (const [name, layout] of [
    ["StudioSplitLeftButton", "left"],
    ["StudioSplitRightButton", "right"],
    ["StudioDoubleSplitButton", "double"],
  ]) {
    const start = controls.indexOf(`export const ${name} =`);
    const end = controls.indexOf(`${name}.displayName`, start);
    const component = controls.slice(start, end);
    assert.ok(component.includes(`<StudioSplitShell layout="${layout}"`), `${name} must use StudioSplitShell`);
    assert.match(component, /faceOnly/);
  }
  const badgeBaseStart = controls.indexOf("const StudioSplitBadgeBase");
  const badgeBaseEnd = controls.indexOf("export const StudioSplitLeftBadge", badgeBaseStart);
  assert.match(controls.slice(badgeBaseStart, badgeBaseEnd), /<StudioSplitShell layout=\{layout\}/);
  assert.doesNotMatch(splitFamily, /\.vt-studio-split-left-badge,\s*\.vt-studio-split-right-badge,\s*\.vt-studio-double-split-badge\s*\{[^}]*border:/s);
  assert.match(
    foundation,
    /\[data-vt-studio-control="true"\]\[data-vt-studio-split\]:not\(\.vt-studio-split-shell\):not\(\.vt-studio-split-face\):not\(\[data-vt-studio-button="true"\]\)/,
    "the generic split-shell perimeter must not add a second border to button roots",
  );
});

test("editable split text fields never expose the counter shell's saturated primary background", () => {
  const fields = read("src/styles/studio-control-fields.css");
  assert.match(
    fields,
    /\.vt-studio-split-text-input[\s\S]*?background:\s*transparent\s*!important/s,
    "split-right and double-split input shells must not show the counter's primary backing fill",
  );
  assert.match(
    fields,
    /\.vt-studio-side-text-counter[\s\S]*?background:\s*transparent\s*!important/s,
    "editable text-counter shells must leave the mixed field fill visible",
  );
});


test("split buttons use one root perimeter and a contained borderless face", () => {
  assert.ok(entry.indexOf("studio-split-button-geometry.css") > entry.indexOf("studio-split-icon-section.css"));
  assert.match(
    buttonGeometry,
    /button\[data-vt-studio-button="true"\]:is\(\[data-vt-studio-split\], \[data-split-left="true"\]\)\s*\{[^}]*border:\s*var\(--vt-studio-control-stroke, 3px\) solid #000/s,
  );
  assert.match(
    buttonGeometry,
    /button\[data-vt-studio-button="true"\]:is\(\[data-vt-studio-split\], \[data-split-left="true"\]\) > \[data-vt-studio-button-face\]\s*\{[^}]*box-sizing:\s*border-box[^}]*height:\s*100%[^}]*border:\s*0/s,
  );
  assert.match(buttonGeometry, /overflow:\s*hidden/);
});
