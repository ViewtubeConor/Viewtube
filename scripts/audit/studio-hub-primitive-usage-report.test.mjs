import test from "node:test";
import assert from "node:assert/strict";
import { buildPrimitiveUsageReport } from "./studio-hub-primitive-usage-report.mjs";

test("aggregates exact JSX occurrences separately from imports and toolbox counts", () => {
  const inventory = {
    components: [
      {
        id: "src/ui/Button.tsx::StudioButton",
        name: "StudioButton",
        category: "button",
        sourceFile: "src/ui/Button.tsx",
        importedBy: ["src/a.tsx", "src/b.tsx"],
        renderedIn: ["src/a.tsx", "src/b.tsx"],
        importLocations: [
          { file: "src/a.tsx", line: 2, local: "Button", jsxCount: 3, jsxLines: [8, 9, 10] },
          { file: "src/b.tsx", line: 4, local: "StudioButton", jsxCount: 2, jsxLines: [20, 21] },
        ],
      },
      {
        id: "src/ui/Menu.tsx::StudioDropdownMenu",
        name: "StudioDropdownMenu",
        category: "dropdown-menu",
        sourceFile: "src/ui/Menu.tsx",
        importedBy: ["src/a.tsx"],
        renderedIn: ["src/a.tsx"],
        importLocations: [{ file: "src/a.tsx", line: 3, local: "Menu", jsxCount: 4, jsxLines: [11, 12, 13, 14] }],
      },
    ],
    toolboxRoots: [
      { name: "Toolbox A", components: [{ id: "src/ui/Button.tsx::StudioButton", name: "StudioButton", category: "button", sourceFile: "src/ui/Button.tsx", importLocations: [{ file: "src/a.tsx", jsxCount: 3 }] }] },
      { name: "Toolbox B", components: [{ id: "src/ui/Button.tsx::StudioButton", name: "StudioButton", category: "button", sourceFile: "src/ui/Button.tsx", importLocations: [{ file: "src/b.tsx", jsxCount: 2 }] }] },
    ],
  };

  const report = buildPrimitiveUsageReport(inventory);
  const button = report.components.find((item) => item.name === "StudioButton");
  assert.equal(button.jsxOccurrences, 5);
  assert.equal(button.importingFiles, 2);
  assert.equal(button.toolboxCount, 2);
  assert.equal(report.summary.buttonJsxOccurrences, 5);
  assert.equal(report.summary.dropdownMenuJsxOccurrences, 4);
  assert.match(report.markdown.buttons, /StudioButton/);
  assert.match(report.markdown.buttons, /5/);
  assert.match(report.markdown.dropdowns, /StudioDropdownMenu/);
});
