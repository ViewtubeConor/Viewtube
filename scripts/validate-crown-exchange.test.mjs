import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const validator = fileURLToPath(new URL("./validate-crown-exchange.mjs", import.meta.url));

function runExchange(records) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "vt-crown-exchange-"));
  for (const folder of ["missions", "work-orders", "receipts", "decisions", "artifacts", "handoffs", "conflicts"]) {
    fs.mkdirSync(path.join(root, ".viewtube/exchange", folder), { recursive: true });
  }
  for (const [folder, name, record] of records) {
    fs.writeFileSync(path.join(root, ".viewtube/exchange", folder, name), JSON.stringify(record, null, 2));
  }
  fs.mkdirSync(path.join(root, "docs/programs"), { recursive: true });
  fs.writeFileSync(path.join(root, "docs/programs/INTEGRATED_APPLICATION.md"), "# Integrated Application\n");
  return spawnSync(process.execPath, [validator], { cwd: root, encoding: "utf8" });
}

test("Crown validator accepts the existing in_progress mission state", () => {
  const mission = {
    schemaVersion: "viewtube.mission.v2",
    missionId: "VT-MISSION-LEGACY-STATE",
    objective: "Preserve compatibility with existing mission records.",
    acceptance: ["Existing mission state remains readable."],
    authorization: { externalWrites: false },
    state: "in_progress"
  };
  const result = runExchange([["missions", "mission.json", mission]]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test("Crown validator accepts legacy conflict question as the topic field", () => {
  const mission = {
    schemaVersion: "viewtube.mission.v2",
    missionId: "VT-MISSION-LEGACY-CONFLICT",
    objective: "Validate conflict record compatibility.",
    acceptance: ["Conflict record is retained."],
    authorization: { externalWrites: false },
    state: "executing"
  };
  const conflict = {
    schemaVersion: "viewtube.conflict.v1",
    conflictId: "VT-CONFLICT-LEGACY-QUESTION",
    missionId: mission.missionId,
    level: "L2",
    question: "Should this conflict remain open?",
    state: "open"
  };
  const result = runExchange([
    ["missions", "mission.json", mission],
    ["conflicts", "conflict.json", conflict]
  ]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
});

test("Crown validator resolves local artifact paths with Markdown anchors", () => {
  const mission = {
    schemaVersion: "viewtube.mission.v2",
    missionId: "VT-MISSION-ARTIFACT-ANCHOR",
    objective: "Validate local artifact links.",
    acceptance: ["Markdown anchor paths resolve to their underlying file."],
    authorization: { externalWrites: false },
    state: "executing"
  };
  const artifact = {
    schemaVersion: "viewtube.artifact-record.v1",
    artifactId: "VT-ARTIFACT-ANCHOR",
    missionId: mission.missionId,
    title: "Integrated Application section",
    type: "DOCUMENT",
    status: "ACTIVE",
    source: "docs/programs/INTEGRATED_APPLICATION.md#current-main-backlog-reconciliation-plan",
    verified: false
  };
  const result = runExchange([
    ["missions", "mission.json", mission],
    ["artifacts", "artifact.json", artifact]
  ]);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.doesNotMatch(result.stderr, /local artifact source does not currently exist/);
});
