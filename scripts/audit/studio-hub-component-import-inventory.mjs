#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".mts", ".cts", ".js", ".jsx", ".mjs", ".cjs"]);
const IGNORED_DIRS = new Set(["node_modules", "dist", "build", "coverage", ".git"]);

function flattenJsxName(node) {
  if (ts.isIdentifier(node)) return node.text;
  if (ts.isPropertyAccessExpression(node)) return flattenJsxName(node.expression) + "." + node.name.text;
  return null;
}

function addUsage(target, name, line) {
  if (!name || !/^[A-Z]/.test(name)) return;
  const item = target[name] ?? (target[name] = { count: 0, lines: [] });
  item.count += 1;
  if (!item.lines.includes(line)) item.lines.push(line);
}

function exportedNameFromDeclaration(node) {
  if (node.name && (ts.isIdentifier(node.name) || ts.isStringLiteral(node.name))) return node.name.text;
  return null;
}

export function analyzeSource(source, fileName = "unknown.tsx") {
  const file = ts.createSourceFile(fileName, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imports = [];
  const exports = [];
  const jsxUsage = {};

  for (const statement of file.statements) {
    if (ts.isImportDeclaration(statement) && ts.isStringLiteral(statement.moduleSpecifier)) {
      const bindings = [];
      const clause = statement.importClause;
      if (clause?.name) bindings.push({ imported: "default", local: clause.name.text, typeOnly: !!clause.isTypeOnly });
      if (clause?.namedBindings && ts.isNamespaceImport(clause.namedBindings)) {
        bindings.push({ imported: "*", local: clause.namedBindings.name.text, typeOnly: !!clause.isTypeOnly });
      }
      if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings)) {
        for (const element of clause.namedBindings.elements) {
          bindings.push({
            imported: element.propertyName?.text ?? element.name.text,
            local: element.name.text,
            typeOnly: !!clause.isTypeOnly || !!element.isTypeOnly,
          });
        }
      }
      imports.push({
        source: statement.moduleSpecifier.text,
        kind: "static",
        line: file.getLineAndCharacterOfPosition(statement.getStart(file)).line + 1,
        bindings,
      });
    }

    if (ts.isExportDeclaration(statement) && statement.moduleSpecifier && ts.isStringLiteral(statement.moduleSpecifier)) {
      const bindings = [];
      if (statement.exportClause && ts.isNamedExports(statement.exportClause)) {
        for (const element of statement.exportClause.elements) {
          bindings.push({
            imported: element.propertyName?.text ?? element.name.text,
            local: element.name.text,
            typeOnly: !!statement.isTypeOnly || !!element.isTypeOnly,
          });
          exports.push({
            name: element.name.text,
            kind: "re-export",
            line: file.getLineAndCharacterOfPosition(element.getStart(file)).line + 1,
          });
        }
      } else {
        bindings.push({ imported: "*", local: "*", typeOnly: !!statement.isTypeOnly });
        exports.push({
          name: "*",
          kind: "re-export-all",
          line: file.getLineAndCharacterOfPosition(statement.getStart(file)).line + 1,
        });
      }
      imports.push({
        source: statement.moduleSpecifier.text,
        kind: "re-export",
        line: file.getLineAndCharacterOfPosition(statement.getStart(file)).line + 1,
        bindings,
      });
    } else if (ts.isExportDeclaration(statement) && statement.exportClause && ts.isNamedExports(statement.exportClause)) {
      for (const element of statement.exportClause.elements) {
        exports.push({
          name: element.name.text,
          kind: "local-re-export",
          local: element.propertyName?.text ?? element.name.text,
          line: file.getLineAndCharacterOfPosition(element.getStart(file)).line + 1,
        });
      }
    }

    if (ts.isExportAssignment(statement)) {
      exports.push({
        name: statement.isExportEquals ? "export=" : "default",
        kind: "default",
        line: file.getLineAndCharacterOfPosition(statement.getStart(file)).line + 1,
      });
    }

    const modifiers = ts.canHaveModifiers(statement) ? ts.getModifiers(statement) ?? [] : [];
    if (modifiers.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)) {
      const isDefault = modifiers.some((modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword);
      const name = exportedNameFromDeclaration(statement);
      const line = file.getLineAndCharacterOfPosition(statement.getStart(file)).line + 1;
      if (ts.isVariableStatement(statement)) {
        for (const declaration of statement.declarationList.declarations) {
          if (ts.isIdentifier(declaration.name)) exports.push({ name: declaration.name.text, kind: "declaration", line });
        }
      } else if (name) {
        exports.push({ name: isDefault ? "default" : name, kind: isDefault ? "default" : "declaration", line });
      } else if (isDefault) {
        exports.push({ name: "default", kind: "default", line });
      }
    }
  }

  const toolboxInstances = [];
  const readJsxAttribute = (opening, attributeName) => {
    for (const attribute of opening.attributes.properties) {
      if (!ts.isJsxAttribute(attribute) || attribute.name.text !== attributeName) continue;
      if (attribute.initializer && ts.isStringLiteral(attribute.initializer)) return attribute.initializer.text;
      if (attribute.initializer && ts.isJsxExpression(attribute.initializer) && attribute.initializer.expression && ts.isStringLiteral(attribute.initializer.expression)) return attribute.initializer.expression.text;
      return true;
    }
    return null;
  };
  const collectDescendantTags = (node, rootTag) => {
    const found = new Set();
    const walk = (child) => {
      if (ts.isJsxOpeningElement(child) || ts.isJsxSelfClosingElement(child)) {
        const name = flattenJsxName(child.tagName);
        if (name && name !== rootTag) found.add(name);
      }
      ts.forEachChild(child, walk);
    };
    ts.forEachChild(node, walk);
    return [...found].sort();
  };

  const visit = (node) => {
    if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
      let ancestor = node.parent;
      while (ancestor && !ts.isVariableDeclaration(ancestor)) ancestor = ancestor.parent;
      const localName = ancestor && ts.isIdentifier(ancestor.name) ? ancestor.name.text : null;
      imports.push({
        source: node.arguments[0].text,
        kind: "dynamic",
        line: file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1,
        bindings: localName ? [{ imported: "default", local: localName, typeOnly: false }] : [],
      });
    }
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "require" && node.arguments[0] && ts.isStringLiteral(node.arguments[0])) {
      let ancestor = node.parent;
      while (ancestor && !ts.isVariableDeclaration(ancestor)) ancestor = ancestor.parent;
      const localName = ancestor && ts.isIdentifier(ancestor.name) ? ancestor.name.text : null;
      imports.push({
        source: node.arguments[0].text,
        kind: "require",
        line: file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1,
        bindings: localName ? [{ imported: "default", local: localName, typeOnly: false }] : [],
      });
    }
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = flattenJsxName(node.tagName);
      addUsage(jsxUsage, tag, file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1);
      const hasToolboxProps = readJsxAttribute(node, "collapsible") !== null || readJsxAttribute(node, "isOpenInitial") !== null;
      if (hasToolboxProps || tag === "ToolboxScaffold" || /Toolbox|Cockpit/.test(tag ?? "")) {
        const parentElement = ts.isJsxOpeningElement(node) && ts.isJsxElement(node.parent) ? node.parent : node;
        toolboxInstances.push({
          tag,
          title: readJsxAttribute(node, "title") || tag,
          line: file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1,
          descendantTags: collectDescendantTags(parentElement, tag),
        });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(file);

  return {
    imports,
    exports: exports.filter((item, index, all) => all.findIndex((candidate) => candidate.name === item.name && candidate.line === item.line) === index),
    jsxComponents: Object.keys(jsxUsage).sort(),
    jsxUsage,
    toolboxInstances,
    parseDiagnostics: file.parseDiagnostics.map((diagnostic) => ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n")),
  };
}

export function isComponentLikeExportName(name) {
  return /^[A-Z]/.test(name) && !/^[A-Z0-9_]+$/.test(name) && name !== "default" && name !== "export=";
}

export function classifyComponent(name, sourcePath = "") {
  const value = name.toLowerCase();
  const file = sourcePath.toLowerCase();
  if (file.includes("/compositions/") || /composition|assembly/.test(value)) return "composition";
  if (/menuitem|menu-item|menuoption|menu-option/.test(value)) return "dropdown-menu-item";
  if (/dropdownmenu|contextmenu|menubar|menu$/.test(value)) return "dropdown-menu";
  if (/dropdowntrigger|menutrigger|selecttrigger/.test(value)) return "dropdown-trigger";
  if (/^select$|selectcontrol|selectinput|selectfield/.test(value)) return "select-control";
  if (/dropdown/.test(value)) return "dropdown-trigger";
  if (/slider|range/.test(value)) return "slider";
  if (/checkbox|checkcontrol/.test(value)) return "checkbox";
  if (/radio/.test(value)) return "radio";
  if (/switch|toggle/.test(value)) return "toggle-switch";
  if (/button|actionbutton|actionbtn/.test(value)) return "button";
  if (/input|textarea|textfield|textbox|field|search/.test(value)) return "input-field";
  if (/label/.test(value)) return "label";
  if (/badge|status/.test(value)) return "badge-status";
  if (/tooltip|popover|modal|drawer|toast|alert|overlay/.test(value)) return "overlay-feedback";
  if (/tab|segment|navigation|navrail/.test(value)) return "navigation";
  if (/header|iconrail/.test(value)) return "header-navigation";
  if (/publisher|publishing|schedule|calendar/.test(value)) return "publishing-scheduling";
  if (file.includes("/lucide-react/") || /(^|[.])icon$|iconbutton|customicon/.test(value)) return "icon";
  if (/recharts|chart|graph|plot/.test(value) || file.includes("/recharts/")) return "data-visualization";
  if (/manager|director|architect|generator|analyzer|studio|cockpit|toolbox|module|panel|card|section|workspace|master|tactics|priming/.test(value)) return "module";
  if (/layout|grid|stack|row|column|container|divider/.test(value)) return "layout";
  if (/thumbnail|preview|media|image|asset|upload/.test(value)) return "media-asset";
  if (/primitive/.test(file)) return "primitive-other";
  return "component-other";
}

function optionsFromConfig(root) {
  const configPath = ts.findConfigFile(root, ts.sys.fileExists, "tsconfig.app.json")
    ?? ts.findConfigFile(root, ts.sys.fileExists, "tsconfig.json");
  if (!configPath) return {};
  const read = ts.readConfigFile(configPath, ts.sys.readFile);
  if (read.error) return {};
  return ts.parseJsonConfigFileContent(read.config, ts.sys, path.dirname(configPath)).options;
}

function walkSourceFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  const found = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) found.push(...walkSourceFiles(path.join(directory, entry.name)));
    } else if (entry.isFile() && SOURCE_EXTENSIONS.has(path.extname(entry.name))) {
      found.push(path.join(directory, entry.name));
    }
  }
  return found;
}

function normalize(root, file) {
  return path.relative(root, file).split(path.sep).join("/");
}

function resolveLocal(specifier, importer, options) {
  return ts.resolveModuleName(specifier, importer, options, ts.sys).resolvedModule?.resolvedFileName ?? null;
}

function isResourceSpecifier(specifier) {
  return /\.(?:css|scss|sass|less|svg|png|jpe?g|gif|webp|avif|ico|woff2?|ttf|otf|eot|mp4|webm|mp3|wav|json|md|txt)(?:\?.*)?$/i.test(specifier);
}

export function isLocalSpecifier(specifier, options) {
  if (
    specifier.startsWith(".") ||
    specifier.startsWith("/") ||
    specifier.startsWith("@/") ||
    specifier.startsWith("~/") ||
    specifier.startsWith("src/")
  ) return true;
  return Object.keys(options.paths ?? {}).some((alias) => {
    const prefix = alias.endsWith("*") ? alias.slice(0, -1) : alias;
    return prefix.length > 0 && specifier.startsWith(prefix);
  });
}

function collectGraph(startFile, records, root) {
  const seen = new Set();
  const queue = [startFile];
  while (queue.length) {
    const file = path.resolve(queue.shift());
    if (seen.has(file)) continue;
    seen.add(file);
    const record = records.get(file);
    if (!record) continue;
    for (const item of record.imports) {
      if (item.resolvedAbsolute && item.resolvedAbsolute.startsWith(path.join(root, "src") + path.sep)) {
        queue.push(item.resolvedAbsolute);
      }
    }
  }
  return seen;
}

function resolveExport(filePath, symbol, records, visited = new Set()) {
  const key = filePath + "::" + symbol;
  if (visited.has(key)) return null;
  visited.add(key);
  const record = records.get(filePath);
  if (!record) return null;
  const direct = record.analysis.exports.find((item) => item.name === symbol && item.kind !== "re-export" && item.kind !== "re-export-all" && item.kind !== "local-re-export");
  if (direct) return { file: filePath, symbol, line: direct.line };
  const localAlias = record.analysis.exports.find((item) => item.name === symbol && item.kind === "local-re-export");
  if (localAlias) return resolveExport(filePath, localAlias.local, records, visited);
  for (const item of record.imports) {
    if (!item.resolvedAbsolute) continue;
    if (item.kind === "re-export") {
      const binding = item.bindings.find((candidate) => candidate.local === symbol);
      if (binding) return resolveExport(item.resolvedAbsolute, binding.imported, records, visited);
      if (item.bindings.some((candidate) => candidate.imported === "*")) {
        const match = resolveExport(item.resolvedAbsolute, symbol, records, visited);
        if (match) return match;
      }
    }
    if (item.kind === "static" && item.bindings.some((candidate) => candidate.imported === symbol || candidate.local === symbol)) {
      const binding = item.bindings.find((candidate) => candidate.imported === symbol || candidate.local === symbol);
      if (binding) return resolveExport(item.resolvedAbsolute, binding.imported, records, visited);
    }
  }
  return null;
}

function componentRecordsForFiles(files, records, root) {
  const components = new Map();
  const importers = new Map();
  const rendered = new Map();
  for (const file of files) {
    const record = records.get(file);
    if (!record) continue;
    for (const item of record.imports) {
      if (!item.resolvedAbsolute) continue;
      for (const binding of item.bindings) {
        if (binding.typeOnly) continue;
        const namespaceMembers = binding.imported === "*"
          ? record.analysis.jsxComponents.filter((name) => name.startsWith(binding.local + ".")).map((name) => ({
              imported: name.slice(binding.local.length + 1).split(".")[0],
              local: name,
            }))
          : (record.analysis.jsxUsage[binding.local] ? [binding] : []);
        for (const member of namespaceMembers) {
        const canonical = resolveExport(item.resolvedAbsolute, member.imported, records) ?? {
          file: item.resolvedAbsolute,
          symbol: member.imported,
          line: null,
        };
        const id = canonical.file + "::" + canonical.symbol;
        if (!components.has(id)) {
          components.set(id, {
            id,
            name: canonical.symbol,
            sourceFile: normalize(root, canonical.file),
            category: classifyComponent(canonical.symbol, normalize(root, canonical.file)),
            importedNames: new Set(),
            importedBy: new Set(),
            renderedIn: new Set(),
            importLocations: [],
          });
        }
        const component = components.get(id);
        component.importedNames.add(member.local);
        component.importedBy.add(normalize(root, file));
        component.importLocations.push({
          file: normalize(root, file),
          line: item.line,
          moduleSpecifier: item.source,
          imported: member.imported,
          local: member.local,
        });
        const usage = record.analysis.jsxUsage[member.local];
        if (usage) {
          component.renderedIn.add(normalize(root, file));
          component.importLocations[component.importLocations.length - 1].jsxCount = usage.count;
          component.importLocations[component.importLocations.length - 1].jsxLines = usage.lines;
        }
        }
      }
    }
  }
  return [...components.values()].map((component) => ({
    ...component,
    importedNames: [...component.importedNames].sort(),
    importedBy: [...component.importedBy].sort(),
    renderedIn: [...component.renderedIn].sort(),
  })).sort((a, b) => a.name.localeCompare(b.name) || a.sourceFile.localeCompare(b.sourceFile));
}

function renderTable(headers, rows) {
  return ["| " + headers.join(" | ") + " |", "| " + headers.map(() => "---").join(" | ") + " |", ...rows.map((row) => "| " + row.map((cell) => String(cell ?? "—").replaceAll("|", "\\|").replaceAll("\n", " ")).join(" | ") + " |")].join("\n");
}

export function renderReports(report) {
  const tick = String.fromCharCode(96);
  const mdCode = (value) => tick + value + tick;
  const fileRows = report.files.map((file) => [
    mdCode(file.file),
    mdCode(file.importedBy ?? "Studio Hub entry"),
    file.jsxComponents.map(mdCode).join(", ") || "—",
    file.imports.filter((item) => item.resolvedPath).length,
  ]);
  const componentRows = report.components.map((item) => [
    mdCode(item.name), item.category, mdCode(item.sourceFile), item.importedBy.length, item.renderedIn.length,
  ]);
  const toolboxRows = report.toolboxRoots.map((root) => [
    mdCode(root.name), mdCode(root.tag), mdCode(root.sourceFile ?? "unresolved"), root.componentCount, root.fileCount,
  ]);
  const sharedRows = report.sharedComponents.map((item) => [
    mdCode(item.name), mdCode(item.sourceFile), item.importedBy.map(mdCode).join(", "),
  ]);
  const duplicateRows = report.duplicateCandidates.map((item) => [
    mdCode(item.name), item.sourceFiles.map(mdCode).join(", "),
  ]);
  const unresolvedRows = report.unresolved.map((item) => [
    mdCode(item.importer), mdCode(item.specifier), item.kind, item.line,
  ]);
  const unusedRows = report.unusedExports.map((item) => [
    mdCode(item.name), mdCode(item.file), item.line,
  ]);
  const toolboxDetails = report.toolboxRoots.map((root) => {
    const directRows = (root.rootComponents ?? []).map((item) => [
      mdCode(item.name), item.category, mdCode(item.sourceFile),
    ]);
    const applicationComponents = (root.components ?? []).filter((item) => item.sourceFile.startsWith("src/"));
    const dependencyComponents = (root.components ?? []).filter((item) => item.sourceFile.startsWith("node_modules/"));
    const renderComponentGroup = (title, items) => "#### " + title + " (" + items.length + ")\n\n"
      + (items.length
        ? renderTable(["Component", "Category", "Canonical source", "Importing files", "Rendered files"], items.map((item) => [
            mdCode(item.name), item.category, mdCode(item.sourceFile), item.importedBy.length, item.renderedIn.length,
          ]))
        : "_None recorded._");
    return "### " + root.name + " (" + mdCode(root.tag) + ")\n\n"
      + "- **Studio Hub entry line:** " + root.line + "\n"
      + "- **Root source:** " + mdCode(root.sourceFile ?? "unresolved") + "\n"
      + "- **Reachable source files:** " + root.fileCount + "\n"
      + "- **Directly rendered root components:** " + (root.rootComponents ?? []).length + "\n\n"
      + "#### Directly rendered in Studio Hub\n\n"
      + (directRows.length ? renderTable(["Component", "Category", "Canonical source"], directRows) : "_No resolved root imports._")
      + "\n\n" + renderComponentGroup("Application-source dependencies", applicationComponents)
      + "\n\n" + renderComponentGroup("Third-party dependency components", dependencyComponents);
  }).join("\n\n");
  const reportHeader = "# Studio Hub Component Import Inventory\n\nGenerated by "
    + mdCode("scripts/audit/studio-hub-component-import-inventory.mjs")
    + ". Static source analysis; runtime-only registries, computed component names, and conditional rendering require manual/runtime verification.\n\n";
  const groupedComponents = Object.entries(report.components.reduce((groups, item) => {
    (groups[item.category] ??= []).push(item);
    return groups;
  }, {})).map(([category, items]) => {
    const renderOrigin = (label, originItems) => "#### " + label + " (" + originItems.length + ")\n\n"
      + renderTable(["Component", "Canonical source", "Imported by", "Rendered in"], originItems.map((item) => [
        mdCode(item.name), mdCode(item.sourceFile), item.importedBy.length, item.renderedIn.length,
      ]));
    return "### " + category + "\n\n"
      + renderOrigin("Application source", items.filter((item) => item.sourceFile.startsWith("src/")))
      + "\n\n" + renderOrigin("Third-party dependencies", items.filter((item) => item.sourceFile.startsWith("node_modules/")));
  }).join("\n\n");
  return {
    "STUDIO_HUB_MASTER_COMPONENT_INVENTORY.md": reportHeader
      + "## Summary\n\n" + Object.entries(report.summary).map(([key, value]) => "- **" + key + ":** " + value).join("\n")
      + "\n\n## All reachable source files\n\n" + renderTable(["Source file", "Imported by", "JSX tags", "Resolved imports"], fileRows)
      + "\n\n## Unique imported components\n\n" + renderTable(["Component", "Category", "Canonical source", "Importing files", "Rendered files"], componentRows),
    "STUDIO_HUB_TOOLBOX_BY_TOOLBOX_INVENTORY.md": reportHeader
      + "## Entry-rendered toolbox/component roots\n\n" + renderTable(["Toolbox title", "Root component", "Resolved source", "Unique dependencies", "Reachable files"], toolboxRows)
      + "\n\nThe detailed lists below are transitive import closures for each root. Application-source components and third-party dependency components are separated. Repeated shared components intentionally appear under every toolbox that reaches them.\n\n"
      + toolboxDetails,
    "STUDIO_HUB_PRIMITIVES_INVENTORY.md": reportHeader
      + "## Imported components by category\n\n" + groupedComponents,
    "STUDIO_HUB_COMPOSITIONS_AND_MODULES.md": reportHeader
      + "## Composition, module, layout, and control candidates\n\n" + renderTable(["Component", "Category", "Canonical source"], report.components.filter((item) => ["composition", "module", "layout"].includes(item.category)).map((item) => [mdCode(item.name), item.category, mdCode(item.sourceFile)]))
      + "\n\nCategory assignment is heuristic and should be reviewed against the implementation.",
    "STUDIO_HUB_SHARED_COMPONENTS.md": reportHeader
      + "## Components imported by multiple source files\n\n" + renderTable(["Component", "Canonical source", "Importing files"], sharedRows),
    "STUDIO_HUB_DUPLICATES_AND_UNRESOLVED.md": reportHeader
      + "## Duplicate-name candidates\n\n" + renderTable(["Export name", "Distinct source files"], duplicateRows)
      + "\n\n## Unresolved local imports\n\n" + renderTable(["Importer", "Specifier", "Kind", "Line"], unresolvedRows)
      + "\n\n## PascalCase exports not imported by local files\n\n" + renderTable(["Export", "File", "Line"], unusedRows)
      + "\n\nThis list is limited to PascalCase declarations that resemble components or component types. It is a review candidate list, not proof of dead code; route discovery, external consumers, type-only imports, and dynamic registries may use these exports."
  };
}

export function buildInventory(root = process.cwd(), entry = path.join(root, "src/views/StudioHub.tsx")) {
  const options = optionsFromConfig(root);
  const sourceRoot = path.join(root, "src");
  const allFiles = walkSourceFiles(sourceRoot);
  const records = new Map();
  for (const filePath of allFiles) {
    let source;
    try { source = fs.readFileSync(filePath, "utf8"); } catch { continue; }
    const analysis = analyzeSource(source, filePath);
    records.set(path.resolve(filePath), {
      file: normalize(root, filePath),
      analysis,
      imports: analysis.imports.map((item) => {
        const resource = isResourceSpecifier(item.source);
        const resolved = resolveLocal(item.source, filePath, options);
        const local = isLocalSpecifier(item.source, options);
        return {
          ...item,
          resource,
          resolvedAbsolute: resolved ? path.resolve(resolved) : null,
          resolvedPath: resolved ? normalize(root, resolved) : null,
          external: !local && !resource,
        };
      }),
    });
  }

  const entryPath = path.resolve(entry);
  if (!records.has(entryPath)) throw new Error("Studio Hub entry not found or is outside src: " + entry);
  const reachable = collectGraph(entryPath, records, root);
  const reachableFiles = [...reachable].filter((file) => records.has(file)).sort();
  const components = componentRecordsForFiles(reachableFiles, records, root);
  const entryRecord = records.get(entryPath);
  const rootImports = [];
  for (const instance of entryRecord.analysis.toolboxInstances) {
    const rootTags = [instance.tag, ...instance.descendantTags];
    const rootSources = [];
    for (const tag of rootTags) {
      const binding = entryRecord.imports.flatMap((item) => item.bindings.map((candidate) => ({ item, candidate })))
        .find(({ candidate }) => candidate.local === tag || tag.startsWith(candidate.local + "."));
      if (!binding || !binding.item.resolvedAbsolute) continue;
      const canonical = resolveExport(binding.item.resolvedAbsolute, binding.candidate.imported, records);
      const sourceFile = canonical?.file ?? binding.item.resolvedAbsolute;
      rootSources.push({
        name: tag,
        importedSymbol: binding.candidate.imported,
        sourceFile,
        category: classifyComponent(tag, normalize(root, sourceFile)),
      });
    }
    const closure = new Set();
    for (const source of rootSources) {
      for (const file of collectGraph(source.sourceFile, records, root)) closure.add(file);
    }
    const closureFiles = [...closure].filter((file) => records.has(file)).sort();
    const closureComponents = componentRecordsForFiles(closureFiles, records, root);
    rootImports.push({
      name: instance.title || instance.tag,
      tag: instance.tag,
      line: instance.line,
      descendantTags: instance.descendantTags,
      rootComponents: rootSources.map((source) => ({
        name: source.name,
        importedSymbol: source.importedSymbol,
        sourceFile: normalize(root, source.sourceFile),
        category: source.category,
      })),
      sourceFile: rootSources[0] ? normalize(root, rootSources[0].sourceFile) : null,
      componentCount: closureComponents.length + rootSources.length,
      fileCount: closureFiles.length,
      files: closureFiles.map((file) => normalize(root, file)),
      components: closureComponents,
    });
  }

  const allImported = new Set();
  for (const record of records.values()) {
    for (const item of record.imports) {
      if (!item.resolvedAbsolute) continue;
      for (const binding of item.bindings) {
        const namespaceMembers = binding.imported === "*"
          ? record.analysis.jsxComponents.filter((name) => name.startsWith(binding.local + ".")).map((name) => name.slice(binding.local.length + 1).split(".")[0])
          : (isComponentLikeExportName(binding.imported) ? [binding.imported] : []);
        for (const importedName of namespaceMembers) {
          const canonical = resolveExport(item.resolvedAbsolute, importedName, records);
          if (canonical) allImported.add(canonical.file + "::" + canonical.symbol);
          else allImported.add(item.resolvedAbsolute + "::" + importedName);
        }
      }
    }
  }
  const allExports = [];
  const namesToFiles = new Map();
  for (const [filePath, record] of records) {
    for (const item of record.analysis.exports) {
      if (!isComponentLikeExportName(item.name) || item.kind === "re-export" || item.kind === "re-export-all" || item.kind === "local-re-export") continue;
      const id = filePath + "::" + item.name;
      allExports.push({ id, name: item.name, file: normalize(root, filePath), line: item.line });
      if (!namesToFiles.has(item.name)) namesToFiles.set(item.name, new Set());
      namesToFiles.get(item.name).add(normalize(root, filePath));
    }
  }
  const duplicateCandidates = [...namesToFiles.entries()]
    .filter(([name, files]) => name !== "default" && name !== "export=" && files.size > 1)
    .map(([name, files]) => ({ name, sourceFiles: [...files].sort() }))
    .sort((a, b) => a.name.localeCompare(b.name));
  const unusedExports = allExports.filter((item) => !allImported.has(item.id));
  const unresolved = [];
  for (const filePath of reachableFiles) {
    const record = records.get(filePath);
    for (const item of record.imports) {
      if (!item.resolvedAbsolute && !item.external && !item.resource) unresolved.push({
        importer: record.file,
        specifier: item.source,
        kind: item.kind,
        line: item.line,
      });
    }
  }
  const sharedComponents = components.filter((item) => item.importedBy.length > 1);
  const report = {
    generatedAt: new Date().toISOString(),
    entry: normalize(root, entryPath),
    summary: {
      discoveredSourceFiles: allFiles.length,
      reachableFiles: reachableFiles.length,
      toolboxInstances: rootImports.length,
      uniqueImportedComponents: components.length,
      directlyRenderedComponentNames: entryRecord.analysis.jsxComponents.length,
      sharedComponents: sharedComponents.length,
      duplicateNameCandidates: duplicateCandidates.length,
      unresolvedLocalImports: unresolved.length,
      pascalCaseExportsNotImportedByLocalFiles: unusedExports.length,
    },
    toolboxRoots: rootImports.sort((a, b) => a.name.localeCompare(b.name)),
    components,
    sharedComponents,
    duplicateCandidates,
    unresolved,
    unusedExports,
    files: reachableFiles.map((filePath) => {
      const record = records.get(filePath);
      return {
        file: record.file,
        jsxComponents: record.analysis.jsxComponents,
        jsxUsage: record.analysis.jsxUsage,
        exports: record.analysis.exports,
        imports: record.imports.map((item) => ({
          source: item.source,
          kind: item.kind,
          line: item.line,
          bindings: item.bindings,
          resolvedPath: item.resolvedPath,
          external: item.external,
          resource: item.resource,
        })),
        parseDiagnostics: record.analysis.parseDiagnostics,
      };
    }),
  };
  report.reports = renderReports(report);
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const root = process.cwd();
  const entry = path.resolve(root, process.argv[2] ?? "src/views/StudioHub.tsx");
  const report = buildInventory(root, entry);
  const output = path.join(root, "reports/studio-hub-component-import-inventory");
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, "studio-hub-component-import-inventory.json"), JSON.stringify(report, null, 2) + "\n");
  for (const [name, content] of Object.entries(report.reports)) {
    fs.writeFileSync(path.join(output, name), content + "\n");
  }
  console.log(JSON.stringify(report.summary, null, 2));
  if (report.unresolved.length) process.exitCode = 1;
}
