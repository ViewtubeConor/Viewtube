import test from "node:test";
import assert from "node:assert/strict";
import { buildStage2Inventory, classifyStudioDesign } from "./studio-controls-stage2-inventory.mjs";

test("classifies production exports into the requested CPL groups and architectural kinds", () => {
  assert.deepEqual(classifyStudioDesign("StudioTextArea"), {
    group: "Text Fields", module: "Text Areas", kind: "primitive", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioTextBox"), {
    group: "Text Fields", module: "Text Boxes", kind: "primitive", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioTagEditorBox"), {
    group: "Compositions", module: "Tag Editors", kind: "composition", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioWordToggle"), {
    group: "Controls", module: "Word Toggles", kind: "primitive", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("Studiotoggle"), {
    group: "Controls", module: "Word Toggles", kind: "primitive", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioResourceSplitButton"), {
    group: "Buttons", module: "Buttons", kind: "combination", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioVideoCatalogDropdown"), {
    group: "Controls", module: "Dropdowns", kind: "composition", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioTextInput"), {
    group: "Text Fields", module: "Text Inputs", kind: "primitive", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioSplitLeftButton"), {
    group: "Buttons", module: "Buttons", kind: "combination", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioThreePositionSwitch"), {
    group: "Unclassified", module: "Review required", kind: "unclassified", status: "review-required",
  });
  assert.deepEqual(classifyStudioDesign("StudioSwitch"), {
    group: "Controls", module: "Binary Controls", kind: "primitive", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioPublishingCard"), {
    group: "Compositions", module: "Publishing Cards", kind: "composition", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioLabeledDoubleSideToggle"), {
    group: "Controls", module: "Toggles", kind: "combination", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioCounterSideToggleDesign"), {
    group: "Controls", module: "Toggles", kind: "combination", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioConfirmedModuleLayoutBuilder"), {
    group: "Modules", module: "Design Tools", kind: "tool", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioMeterRow"), {
    group: "Controls", module: "Sliders", kind: "composition", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioProgressBar"), {
    group: "Controls", module: "Sliders", kind: "primitive", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioLayoutBuilder"), {
    group: "Modules", module: "Design Tools", kind: "tool", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioHubConfirmedPrimitiveCatalog"), {
    group: "Modules", module: "Design Tools", kind: "tool", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioSplitLeftSpectrumTag"), {
    group: "Elements", module: "Elements", kind: "combination", status: "classified",
  });
  for (const name of ["StudioSegmentedButton", "StudioSegmentedMultiSelect", "StudioSplitLeftSegmentedButton", "StudioSplitLeftSegmentedMultiSelect"]) {
    assert.deepEqual(classifyStudioDesign(name), {
      group: "Modules", module: "Segmented Controls", kind: "combination", status: "classified",
    });
  }
  assert.deepEqual(classifyStudioDesign("StudioSplitSwitchRow"), {
    group: "Controls", module: "Toggles", kind: "combination", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioChoice"), {
    group: "Elements", module: "Elements", kind: "element", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioSplitAccordion"), {
    group: "Modules", module: "Split Accordions", kind: "combination", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioSplitIconSection"), {
    group: "Elements", module: "Elements", kind: "element", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioBadgeSwitch"), {
    group: "Compounds", module: "Compounds", kind: "compound", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioSplitLeftBadgeSwitch"), {
    group: "Compounds", module: "Compounds", kind: "compound", status: "classified",
  });
  assert.deepEqual(classifyStudioDesign("StudioBetaButtonDesignModule"), {
    group: "Experiments", module: "Beta Button Group", kind: "tool", status: "classified",
  });
  assert.equal(classifyStudioDesign("StudioUnknownFutureControl").status, "review-required");
});

test("builds a complete export inventory with implementation, CSS, consumer and catalog edges", () => {
  const report = {
    summary: { publicStudioValueExports: 2, studioExportedDeclarations: 2 },
    publicExports: [
      { name: "StudioTextInput", origin: "StudioTextInput", source: "./primitives/StudioTextInput", implementationFile: "src/studio-ui/primitives/StudioTextInput.tsx", exportChain: ["src/studio-ui/index.ts", "src/studio-ui/primitives/StudioTextInput.tsx"], representativeMarker: true, rendered: true, status: "public-represented" },
      { name: "StudioSplitLeftButton", origin: "StudioSplitLeftButton", source: "./primitives/StudioControls", implementationFile: "src/studio-ui/primitives/StudioControls.tsx", exportChain: ["src/studio-ui/index.ts", "src/studio-ui/primitives/StudioControls.tsx"], representativeMarker: false, rendered: true, status: "public-imported-without-representative" },
    ],
    sourceDeclarations: [
      { name: "StudioTextInput", kind: "function", typeOnly: false, file: "src/studio-ui/primitives/StudioTextInput.tsx" },
      { name: "StudioSplitLeftButton", kind: "variable", typeOnly: false, file: "src/studio-ui/primitives/StudioControls.tsx" },
    ],
    sourceImportEdges: [
      { importer: "src/studio-ui/primitives/StudioControls.tsx", resolved: "src/studio-ui/primitives/StudioTextInput.tsx", specifier: "./StudioTextInput", bindings: [{ imported: "StudioTextInput", local: "StudioTextInput", typeOnly: false }] },
    ],
    stylesheetImports: [
      { importer: "src/studio-ui/primitives/StudioTextInput.tsx", resolved: "src/styles/studio-text-input.css", specifier: "../../styles/studio-text-input.css", exists: true },
    ],
    cssImportEdges: [
      { importer: "src/styles/studio-control-entry.css", resolved: "src/styles/studio-control-core.css", specifier: "./studio-control-core.css", exists: true },
    ],
    consumers: [
      { name: "StudioTextInput", consumerCount: 1, productionConsumers: ["src/views/Consumer.tsx"], testConsumers: ["src/views/Consumer.test.tsx"] },
      { name: "StudioSplitLeftButton", consumerCount: 1, productionConsumers: ["src/components/Consumer.tsx"], testConsumers: [] },
    ],
    catalogModules: ["src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx"],
    catalogOnlyUnexportedSymbols: [],
    unresolvedLocalImports: [],
  };
  const inventory = buildStage2Inventory(report);
  const input = inventory.designs.find((item) => item.name === "StudioTextInput");
  assert.equal(input.sourceFile, "src/studio-ui/primitives/StudioTextInput.tsx");
  assert.deepEqual(input.cssDependencies, ["src/styles/studio-text-input.css"]);
  assert.deepEqual(input.productionConsumers, ["src/views/Consumer.tsx"]);
  assert.deepEqual(input.testConsumers, ["src/views/Consumer.test.tsx"]);
  assert.equal(input.catalog.status, "public-represented");
  const split = inventory.designs.find((item) => item.name === "StudioSplitLeftButton");
  assert.equal(split.kind, "combination");
  assert.deepEqual(split.productionConsumers, ["src/components/Consumer.tsx"]);
  assert.ok(split.directSourceDependencies.some((edge) => edge.module === "src/studio-ui/primitives/StudioTextInput.tsx"));
  assert.ok(split.sourceDependencies.some((edge) => edge.module === "src/studio-ui/primitives/StudioTextInput.tsx"));
  assert.ok(inventory.summary.publicExports === 2);
  assert.ok(inventory.summary.classifiedDesigns === 2);
});

test("includes internal Studio declarations, transitive source dependencies and migration decisions without duplicating export origins", () => {
  const report = {
    summary: { publicStudioValueExports: 2, studioExportedDeclarations: 2 },
    publicExports: [
      { name: "StudioSplitLeftBadgeSwitch", origin: "StudioBadgeSwitch", implementationFile: "src/studio-ui/compositions/StudioBadgeSwitch.tsx", exportChain: ["src/studio-ui/index.ts", "src/studio-ui/compositions/StudioBadgeSwitch.tsx"], representativeMarker: true, rendered: true, status: "public-represented" },
    ],
    sourceDeclarations: [
      { name: "StudioBadgeSwitch", kind: "function", typeOnly: false, file: "src/studio-ui/compositions/StudioBadgeSwitch.tsx" },
      { name: "Studiotoggle", kind: "variable", typeOnly: false, file: "src/studio-ui/primitives/StudioControls.tsx" },
      { name: "StudioCounterSideToggleDesign", kind: "function", typeOnly: false, file: "src/components/studio-hub/StudioCounterSideToggleDesign.tsx" },
    ],
    sourceImportEdges: [
      { importer: "src/components/studio-hub/StudioCounterSideToggleDesign.tsx", resolved: "src/studio-ui/primitives/StudioControls.tsx", specifier: "../../studio-ui/primitives/StudioControls", bindings: [{ imported: "StudioCounter", local: "StudioCounter", typeOnly: false }] },
    ],
    stylesheetImports: [],
    cssImportEdges: [],
    consumers: [
      { name: "StudioCounterSideToggleDesign", consumerCount: 1, productionConsumers: ["src/views/development/StudioControlsCplSpecimens.tsx"], testConsumers: [] },
    ],
    catalogModules: ["src/views/development/StudioControlsReconstructionLibrary.tsx", "src/views/development/StudioControlsCplSpecimens.tsx"],
    catalogOnlyUnexportedSymbols: [
      { name: "StudioCounterSideToggleDesign", source: "src/components/studio-hub/StudioCounterSideToggleDesign.tsx", representativeMarker: true, rendered: true },
    ],
    unresolvedLocalImports: [],
  };
  const inventory = buildStage2Inventory(report);
  const internal = inventory.internalDesigns.find((item) => item.name === "StudioCounterSideToggleDesign");
  assert.equal(internal.group, "Controls");
  assert.equal(internal.module, "Toggles");
  assert.equal(internal.catalog.representativeMarker, true);
  assert.ok(internal.sourceDependencies.some((edge) => edge.module === "src/studio-ui/primitives/StudioControls.tsx"));
  assert.match(internal.migrationDecision, /parameterized StudioSplitShell/);
  assert.equal(inventory.internalDesigns.some((item) => item.name === "StudioBadgeSwitch"), false);
});

test("retains unresolved ownership and dependency edges as explicit review findings", () => {
  const report = {
    summary: {},
    publicExports: [
      { name: "StudioMystery", implementationFile: null, exportChain: ["src/studio-ui/index.ts"], representativeMarker: false, rendered: false, status: "public-not-imported" },
    ],
    sourceDeclarations: [],
    sourceImportEdges: [],
    stylesheetImports: [],
    cssImportEdges: [],
    consumers: [],
    catalogModules: [],
    catalogOnlyUnexportedSymbols: [],
    unresolvedLocalImports: [{ importer: "src/studio-ui/a.tsx", specifier: "./missing" }],
  };
  const inventory = buildStage2Inventory(report);
  assert.equal(inventory.designs[0].status, "review-required");
  assert.equal(inventory.designs[0].sourceFile, null);
  assert.equal(inventory.findings.filter((finding) => finding.type === "unresolved-local-import").length, 1);
});
