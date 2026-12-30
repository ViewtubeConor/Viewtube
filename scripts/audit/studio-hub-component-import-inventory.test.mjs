import test from "node:test";
import assert from "node:assert/strict";
import { analyzeSource, classifyComponent, isComponentLikeExportName, isLocalSpecifier, renderReports } from "./studio-hub-component-import-inventory.mjs";

test("captures named imports, aliases, JSX usage, and dynamic imports", () => {
  const result = analyzeSource(
    `import { StudioButton as Button } from "../studio-ui";
     import LocalCard from "./LocalCard";
     const LazyTool = React.lazy(() => import("./LazyTool"));
     export function Example() { return <><Button /><LocalCard /></>; }`,
    "/repo/src/views/Example.tsx",
  );
  assert.deepEqual(result.imports.map((item) => item.source), ["../studio-ui", "./LocalCard", "./LazyTool"]);
  assert.equal(result.imports[0].bindings[0].imported, "StudioButton");
  assert.equal(result.imports[0].bindings[0].local, "Button");
  assert.deepEqual(result.jsxComponents.sort(), ["Button", "LocalCard"]);
  assert.equal(result.imports[2].kind, "dynamic");
  assert.equal(result.jsxUsage.Button.count, 1);
  assert.ok(result.exports.some((item) => item.name === "Example"));
});

test("records default and namespace imports without counting them as JSX instances", () => {
  const result = analyzeSource(
    `import React from "react"; import * as Controls from "./controls";`,
    "/repo/src/Example.tsx",
  );
  assert.equal(result.imports.length, 2);
  assert.equal(result.jsxComponents.length, 0);
  assert.equal(result.imports[1].bindings[0].imported, "*");
});

test("captures re-export chains and export declarations", () => {
  const result = analyzeSource(
    `export { StudioButton as Button, default as Primary } from "./buttons";
     export * from "./fields";
     export const StudioPanel = () => <section />;`,
    "/repo/src/index.tsx",
  );
  assert.deepEqual(result.imports.map((item) => item.source), ["./buttons", "./fields"]);
  assert.equal(result.imports[0].kind, "re-export");
  assert.deepEqual(result.imports[0].bindings, [
    { imported: "StudioButton", local: "Button", typeOnly: false },
    { imported: "default", local: "Primary", typeOnly: false },
  ]);
  assert.equal(result.imports[1].bindings[0].imported, "*");
  assert.ok(result.exports.some((item) => item.name === "StudioPanel"));
});

test("captures member-expression JSX and component usage locations", () => {
  const result = analyzeSource(
    `export function Example() { return <><Controls.SplitButton /><Controls.Menu.Item /></>; }`,
    "/repo/src/views/Example.tsx",
  );
  assert.deepEqual(result.jsxComponents.sort(), ["Controls.Menu.Item", "Controls.SplitButton"]);
  assert.equal(result.jsxUsage["Controls.SplitButton"].count, 1);
  assert.ok(result.jsxUsage["Controls.SplitButton"].lines.length > 0);
});

test("classifies common control and composition families without relying on directory names", () => {
  assert.equal(classifyComponent("StudioSplitButton", "src/studio-ui/primitives/StudioControls.tsx"), "button");
  assert.equal(classifyComponent("StudioDropdownMenu", "src/studio-ui/primitives/StudioDropdown.tsx"), "dropdown-menu");
  assert.equal(classifyComponent("StudioDropdownTrigger", "src/studio-ui/primitives/StudioDropdown.tsx"), "dropdown-trigger");
  assert.equal(classifyComponent("StudioDropdownMenuItem", "src/studio-ui/primitives/StudioDropdown.tsx"), "dropdown-menu-item");
  assert.equal(classifyComponent("SubToolboxSelect", "src/components/subtoolbox/SubToolboxPrimitives.tsx"), "select-control");
  assert.equal(classifyComponent("StudioPublishingCard", "src/studio-ui/compositions/StudioPublishingCard.tsx"), "composition");
  assert.equal(classifyComponent("StudioSlider", "src/studio-ui/primitives/StudioControls.tsx"), "slider");
  assert.equal(classifyComponent("StudioPanelModule", "src/studio-ui/primitives/StudioPanelModule.tsx"), "module");
  assert.equal(classifyComponent("ActionableTactics", "src/views/ActionableTactics.tsx"), "module");
  assert.equal(classifyComponent("ArrowDown", "node_modules/lucide-react/dist/lucide-react.d.ts"), "icon");
  assert.equal(classifyComponent("AreaChart", "node_modules/recharts/types/index.d.ts"), "data-visualization");
});

test("identifies individual toolbox instances and their nested component tags", () => {
  const result = analyzeSource(
    `import { ToolboxScaffold } from "./Toolbox";
     import { CommunityPostGenerator } from "./CommunityPostGenerator";
     import VideoManager from "./VideoManager";
     export function StudioHub() { return <><VideoManager collapsible isOpenInitial /><ToolboxScaffold title="Community Posts"><CommunityPostGenerator /></ToolboxScaffold></>; }`,
    "/repo/src/views/StudioHub.tsx",
  );
  assert.equal(result.toolboxInstances.length, 2);
  assert.equal(result.toolboxInstances[0].tag, "VideoManager");
  const community = result.toolboxInstances.find((item) => item.title === "Community Posts");
  assert.ok(community);
  assert.ok(community.descendantTags.includes("CommunityPostGenerator"));
});

test("resolves local path aliases consistently", () => {
  const options = { aliases: { "@": "src", "@components": "src/components", "~": "src" } };
  assert.equal(isLocalSpecifier("./LocalCard", options), true);
  assert.equal(isLocalSpecifier("../studio-ui", options), true);
  assert.equal(isLocalSpecifier("@/studio-ui", options), true);
  assert.equal(isLocalSpecifier("@components/Button", options), true);
  assert.equal(isLocalSpecifier("~/views/StudioHub", options), true);
  assert.equal(isLocalSpecifier("react", options), false);
});

test("renders a full per-toolbox list with source and dependency components separated", () => {
  const reports = renderReports({
    summary: { toolboxInstances: 1 },
    files: [],
    components: [
      { name: "StudioButton", category: "button", sourceFile: "src/studio-ui/StudioButton.tsx", importedBy: ["src/views/StudioHub.tsx"], renderedIn: ["src/views/StudioHub.tsx"] },
      { name: "ArrowDown", category: "icon", sourceFile: "node_modules/lucide-react/dist/lucide-react.d.ts", importedBy: ["src/components/Toolbox.tsx"], renderedIn: ["src/components/Toolbox.tsx"] },
    ],
    toolboxRoots: [{
      name: "Community Posts",
      tag: "ToolboxScaffold",
      line: 60,
      sourceFile: "src/components/Toolbox.tsx",
      componentCount: 3,
      fileCount: 4,
      files: ["src/components/Toolbox.tsx"],
      rootComponents: [{ name: "CommunityPostGenerator", category: "module", sourceFile: "src/components/CommunityPostGenerator.tsx" }],
      components: [
        { name: "StudioButton", category: "button", sourceFile: "src/studio-ui/StudioButton.tsx", importedBy: ["src/components/Toolbox.tsx"], renderedIn: ["src/components/Toolbox.tsx"] },
        { name: "ArrowDown", category: "icon", sourceFile: "node_modules/lucide-react/dist/lucide-react.d.ts", importedBy: ["src/components/Toolbox.tsx"], renderedIn: ["src/components/Toolbox.tsx"] },
      ],
    }],
    sharedComponents: [],
    duplicateCandidates: [],
    unresolved: [],
    unusedExports: [],
  });
  const byToolbox = reports["STUDIO_HUB_TOOLBOX_BY_TOOLBOX_INVENTORY.md"];
  assert.match(byToolbox, /Community Posts/);
  assert.match(byToolbox, /CommunityPostGenerator/);
  assert.match(byToolbox, /StudioButton/);
  assert.match(byToolbox, /ArrowDown/);
  assert.match(byToolbox, /Application-source dependencies/);
  assert.match(byToolbox, /Third-party dependency components/);
});

test("limits export review candidates to PascalCase component-like names", () => {
  assert.equal(isComponentLikeExportName("StudioButton"), true);
  assert.equal(isComponentLikeExportName("StudioButtonProps"), true);
  assert.equal(isComponentLikeExportName("apiFetch"), false);
  assert.equal(isComponentLikeExportName("API_BASE"), false);
  assert.equal(isComponentLikeExportName("default"), false);
});
