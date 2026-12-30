#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildStudioHubComponentInventory } from "./studio-hub-component-import-inventory.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../..");
const OUT_DIR = path.join(ROOT, "reports", "studio-hub-component-import-inventory");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

export function buildPrimitiveUsageReport(inventory) {
  const components = (inventory.components ?? []).map((component) => {
    const jsxOccurrences = (component.importLocations ?? []).reduce(
      (sum, loc) => sum + (loc.jsxCount ?? 0),
      0,
    );
    const importingFiles = new Set((component.importedBy ?? []).concat(component.renderedIn ?? [])).size;
    const toolboxCount = (inventory.toolboxRoots ?? []).filter((root) =>
      (root.components ?? []).some((item) => item.id === component.id || item.name === component.name),
    ).length;
    return {
      id: component.id,
      name: component.name,
      category: component.category,
      sourceFile: component.sourceFile,
      jsxOccurrences,
      importingFiles,
      toolboxCount,
    };
  });

  const byCategory = (category) =>
    components.filter((item) => item.category === category).sort((a, b) => b.jsxOccurrences - a.jsxOccurrences || a.name.localeCompare(b.name));

  const buttons = byCategory("button");
  const dropdowns = byCategory("dropdown-menu");
  const toolboxes = byCategory("toolbox");

  const summary = {
    buttonJsxOccurrences: buttons.reduce((sum, item) => sum + item.jsxOccurrences, 0),
    dropdownMenuJsxOccurrences: dropdowns.reduce((sum, item) => sum + item.jsxOccurrences, 0),
    toolboxJsxOccurrences: toolboxes.reduce((sum, item) => sum + item.jsxOccurrences, 0),
    componentCount: components.length,
  };

  const table = (rows) => {
    if (!rows.length) return "_No components in this category._\n";
    const header = "| Name | JSX occurrences | Importing files | Toolbox appearances |\n| --- | ---: | ---: | ---: |";
    const body = rows
      .map(
        (row) =>
          `| ${row.name} | ${row.jsxOccurrences} | ${row.importingFiles} | ${row.toolboxCount} |`,
      )
      .join("\n");
    return `${header}\n${body}\n`;
  };

  return {
    components,
    summary,
    markdown: {
      buttons: table(buttons),
      dropdowns: table(dropdowns),
      toolboxes: table(toolboxes),
    },
  };
}

function writeReports(report) {
  ensureDir(OUT_DIR);
  const jsonPath = path.join(OUT_DIR, "primitive-usage-report.json");
  const mdPath = path.join(OUT_DIR, "primitive-usage-report.md");
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2) + "\n");
  const md = [
    "# Studio Hub primitive usage report",
    "",
    `Generated from the Studio Hub component import inventory.`,
    "",
    "## Summary",
    "",
    `- Button JSX occurrences: **${report.summary.buttonJsxOccurrences}**`,
    `- Dropdown menu JSX occurrences: **${report.summary.dropdownMenuJsxOccurrences}**`,
    `- Toolbox JSX occurrences: **${report.summary.toolboxJsxOccurrences}**`,
    `- Tracked components: **${report.summary.componentCount}**`,
    "",
    "## Buttons",
    "",
    report.markdown.buttons,
    "## Dropdown menus",
    "",
    report.markdown.dropdowns,
    "## Toolboxes",
    "",
    report.markdown.toolboxes,
  ].join("\n");
  fs.writeFileSync(mdPath, md + "\n");
  return { jsonPath, mdPath };
}

async function main() {
  const inventory = await buildStudioHubComponentInventory(ROOT);
  const report = buildPrimitiveUsageReport(inventory);
  const paths = writeReports(report);
  console.log(`Wrote ${paths.jsonPath}`);
  console.log(`Wrote ${paths.mdPath}`);
  console.log(
    `Buttons JSX: ${report.summary.buttonJsxOccurrences} · Dropdowns JSX: ${report.summary.dropdownMenuJsxOccurrences} · Toolboxes JSX: ${report.summary.toolboxJsxOccurrences}`,
  );
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("studio-hub-primitive-usage-report.mjs")) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
