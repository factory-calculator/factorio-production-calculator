"use strict";
const assert = require("node:assert/strict");
const versions = require("./research-planner-versions.js");

const cases = [
  ["current stable version is pinned exactly", () => {
    assert.equal(versions.getCurrentStable(), "2.1.25");
    assert.deepEqual(versions.listVersions(), ["2.1.25"]);
  }],
  ["Base Game and Space Age resolve to separate versioned paths", () => {
    const base = versions.resolve("2.1.25", "base");
    const space = versions.resolve("2.1.25", "spaceage");
    assert.equal(base.status, "planned");
    assert.equal(space.status, "planned");
    assert.equal(base.path, null);
    assert.equal(base.plannedPath, "research-data/2.1.25/base-game.json");
    assert.equal(space.plannedPath, "research-data/2.1.25/space-age.json");
    assert.notEqual(base.plannedPath, space.plannedPath);
  }],
  ["2.0 patch versions can be added later without mixing datasets", () => {
    const result = versions.resolve("2.0.72", "base");
    assert.equal(result.status, "not-added");
    assert.equal(result.series, "2.0");
    assert.equal(result.path, null);
  }],
  ["exact version is required", () => {
    assert.throws(() => versions.resolve("2.1.x", "base"), /exact Factorio game version/);
    assert.throws(() => versions.resolve("2.1", "base"), /exact Factorio game version/);
  }],
  ["unknown versions are rejected", () => {
    assert.throws(() => versions.resolve("1.1.110", "base"), /not registered/);
  }],
  ["edition must be explicit", () => {
    assert.throws(() => versions.resolve("2.1.25", "mixed"), /Base Game or Space Age/);
  }],
  ["unknown version metadata returns null", () => {
    assert.equal(versions.getVersion("2.0.72"), null);
    assert.equal(versions.getVersion(null), null);
  }]
];
for (const [name, fn] of cases) fn();
console.log(JSON.stringify({ status: "passed", checks: cases.length, names: cases.map(x => x[0]) }, null, 2));
