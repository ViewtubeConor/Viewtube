#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildInventory } from "./studio-hub-component-import-inventory.mjs";

const CONTROL_CATEGORIES = new Set([
  "button", "dropdown-trigger", "dropdown-menu", "dropdown-menu-item", "select-control", "input-field", "slider", "checkbox",
  "radio", "toggle-switch", "label", "badge-status", "overlay-feedback",
  "navigation", "header-navigation", "publishing-scheduling",
]);

function sumOccurrences(locations = []) {
  return locations.reduce((total, location) => total + (Number.isFinite(location.jsxCount) ? location.jsxCount : 0), 0);
}

function markdownTable(headers, rows) {
  return [
    "| " + headers.join(" | ") + " |",
    "| " + headers.map(() => "---").join(" | ") + " |",
    ...rows.map((row) => "| " + row.map((value) => String(value ?? "—").replaceAll("|", "\\|").replaceAll("\n", " ")).join(" | ") + " |"),
  ].join("\n");
}

function code(value) {
  return "`" + String(value ?? "unresolved").replaceAll("`", "'") + "`";
}

function componentRow(item) {
  return [
    code(item.name),
    code(item.sourceFile),
    item.jsxOccurrences,
    item.importingFiles,
    item.renderedFiles,
    item.toolboxCount,
  ];
}

export function buildPrimitiveUsageReport(inventory) {
  const toolboxNamesById = new Map();
  for (const toolbox of inventory.toolboxRoots ?? []) {
    for (const component of toolbox.components ?? []) {
      const id = component.id ?? component.sourceFile + "::" + component.name;
      if (!toolboxNamesById.has(id)) toolboxNamesById.set(id, new Set());
      toolboxNamesById.get(id).add(toolbox.name);
    }
  }

  const components = (inventory.components ?? []).map((component) => {
    const id = component.id ?? component.sourceFile + "::" + component.name;
    const locations = component.importLocations ?? [];
    const toolboxNames = [...(toolboxNamesById.get(id) ?? [])].sort();
    return {
      id,
      name: component.name,
      category: component.category ?? "component-other",
      sourceFile: component.sourceFile,
      jsxOccurrences: sumOccurrences(locations),
      importingFiles: new Set(locations.map((location) => location.file)).size || (component.importedBy ?? []).length,
      renderedFiles: (component.renderedIn ?? []).length,
      toolboxCount: toolboxNames.length,
      toolboxes: toolboxNames,
      importLocations: locations,
    };
  }).sort((a, b) => b.jsxOccurrences - a.jsxOccurrences || a.name.localeCompare(b.name));

  const byCategory = {};
  for (const item of components) {
    const bucket = byCategory[item.category] ??= { uniqueComponents: 0, jsxOccurrences: 0 };
    bucket.uniqueComponents += 1;
    bucket.jsxOccurrences += item.jsxOccurrences;
  }

  const summary = {
    uniqueComponents: components.length,
    totalJsxOccurrences: components.reduce((total, item) => total + item.jsxOccurrences, 0),
    totalImportingFileLinks: components.reduce((total, item) => total + item.importingFiles, 0),
    toolboxInstances: (inventory.toolboxRoots ?? []).length,
    buttonComponents: components.filter((item) => item.category === "button").length,
    buttonJsxOccurrences: components.filter((item) => item.category === "button").reduce((total, item) => total + item.jsxOccurrences, 0),
    dropdownTriggerComponents: components.filter((item) => item.category === "dropdown-trigger").length,
    dropdownTriggerJsxOccurrences: components.filter((item) => item.category === "dropdown-trigger").reduce((total, item) => total + item.jsxOccurrences, 0),
    dropdownMenuComponents: components.filter((item) => item.category === "dropdown-menu").length,
    dropdownMenuJsxOccurrences: components.filter((item) => item.category === "dropdown-menu").reduce((total, item) => total + item.jsxOccurrences, 0),
    dropdownMenuItemComponents: components.filter((item) => item.category === "dropdown-menu-item").length,
    dropdownMenuItemJsxOccurrences: components.filter((item) => item.category === "dropdown-menu-item").reduce((total, item) => total + item.jsxOccurrences, 0),
    selectControlComponents: components.filter((item) => item.category === "select-control").length,
    selectControlJsxOccurrences: components.filter((item) => item.category === "select-control").reduce((total, item) => total + item.jsxOccurrences, 0),
    controlComponents: components.filter((item) => CONTROL_CATEGORIES.has(item.category)).length,
    controlJsxOccurrences: components.filter((item) => CONTROL_CATEGORIES.has(item.category)).reduce((total, item) => total + item.jsxOccurrences, 0),
  };

  const categoryRows = Object.entries(byCategory).sort(([a], [b]) => a.localeCompare(b)).map(([category, counts]) => [
    category, counts.uniqueComponents, counts.jsxOccurrences,
  ]);
  const usageRows = components.map(componentRow);
  const buttonRows = components.filter((item) => item.category === "button").map(componentRow);
  const dropdownRows = components.filter((item) => ["dropdown-trigger", "dropdown-menu", "dropdown-menu-item", "select-control"].includes(item.category)).map(componentRow);
  const controlRows = components.filter((item) => CONTROL_CATEGORIES.has(item.category)).map(componentRow);

  const toolboxSections = (inventory.toolboxRoots ?? []).map((toolbox) => {
    const rows = (toolbox.components ?? []).map((component) => {
      const id = component.id ?? component.sourceFile + "::" + component.name;
      const matching = components.find((item) => item.id === id);
      const localOccurrences = sumOccurrences(component.importLocations ?? []);
      return [
        code(component.name),
        component.category ?? "component-other",
        code(component.sourceFile),
        localOccurrences,
        matching?.importingFiles ?? (component.importedBy ?? []).length,
      ];
    }).sort((a, b) => String(a[1]).localeCompare(String(b[1])) || String(a[0]).localeCompare(String(b[0])));
    return "## " + toolbox.name + "\n\n"
      + "- Root: " + code(toolbox.tag) + " (" + code(toolbox.sourceFile) + ")\n"
      + "- Reachable source files: " + toolbox.fileCount + "\n"
      + "- Unique dependency components: " + (toolbox.components ?? []).length + "\n\n"
      + markdownTable(["Component", "Category", "Canonical source", "JSX occurrences in toolbox closure", "Global importing files"], rows);
  }).join("\n\n");

  const headers = ["Primitive/component", "Canonical source", "JSX occurrences", "Importing files", "Rendered files", "Toolboxes"];
  const summaryMarkdown = "# Studio Hub Primitive Usage Frequency\n\n"
    + "Counts are static JSX element occurrences, not runtime instances. Importing-file counts are distinct source files. Toolbox counts are distinct discovered toolbox closures.\n\n"
    + "## Summary\n\n"
    + Object.entries(summary).map(([key, value]) => "- **" + key + ":** " + value).join("\n")
    + "\n\n## Usage by category\n\n"
    + markdownTable(["Category", "Unique components", "JSX occurrences"], categoryRows)
    + "\n\n## All imported component usage\n\n"
    + markdownTable(headers, usageRows);

  return {
    generatedAt: new Date().toISOString(),
    summary,
    byCategory,
    components,
    toolboxRoots: inventory.toolboxRoots ?? [],
    markdown: {
      frequency: summaryMarkdown,
      buttons: "# Studio Hub Button Usage Inventory\n\n" + markdownTable(headers, buttonRows),
      dropdowns: "# Studio Hub Dropdown & Menu Usage Inventory\n\n" + markdownTable(headers, dropdownRows),
      controls: "# Studio Hub Primitive Controls Usage Inventory\n\n" + markdownTable(headers, controlRows),
      toolboxes: "# Studio Hub Toolbox-by-Toolbox Primitive Usage\n\n" + toolboxSections,
    },
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  const root = process.cwd();
  const inventory = buildInventory(root, path.resolve(root, process.argv[2] ?? "src/views/StudioHub.tsx"));
  const report = buildPrimitiveUsageReport(inventory);
  const output = path.join(root, "reports/studio-hub-component-import-inventory");
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, "studio-hub-primitive-usage-inventory.json"), JSON.stringify(report, null, 2) + "\n");
  const outputs = {
    "STUDIO_HUB_USAGE_FREQUENCY_REPORT.md": report.markdown.frequency,
    "STUDIO_HUB_BUTTON_USAGE_INVENTORY.md": report.markdown.buttons,
    "STUDIO_HUB_DROPDOWN_MENU_INVENTORY.md": report.markdown.dropdowns,
    "STUDIO_HUB_PRIMITIVE_CONTROLS_USAGE.md": report.markdown.controls,
    "STUDIO_HUB_TOOLBOX_PRIMITIVE_USAGE.md": report.markdown.toolboxes,
  };
  for (const [name, contents] of Object.entries(outputs)) fs.writeFileSync(path.join(output, name), contents + "\n");
  console.log(JSON.stringify(report.summary, null, 2));
}
