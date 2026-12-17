"use strict";
const assert = require("node:assert/strict");
const intake = require("./research-planner-data.js");

const valid = {
  schemaVersion: 1,
  edition: "base",
  gameVersion: "2.0.72",
  provenance: {
    sourceName: "Synthetic test fixture",
    sourceUrl: "https://example.invalid/test-fixture",
    sourceRevision: "fixture-revision-1",
    retrievedAt: "2026-11-22",
    permissionStatus: "test-fixture",
    localeStatus: "verified"
  },
  technologies: [{
    id: "fixture-tech",
    name: { ja: "架空技術", en: "Fictional technology", "zh-CN": "虚构科技" },
    category: "production",
    policyReview: "approved",
    prerequisites: [],
    researchType: "science",
    timeSeconds: 30,
    unitCount: 10,
    maxLevel: 1,
    sciencePacks: [{ id: "fixture-pack", amountPerUnit: 1 }]
  }]
};

const cases = [
  ["policy review approval is required for every technology", () => {
    const copy = structuredClone(valid);
    delete copy.technologies[0].policyReview;
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /policyReview approval/);
  }],
  ["restricted categories and excluded entries are rejected", () => {
    for (const category of ["combat", "military", "weapon", "weapons"]) {
      const copy = structuredClone(valid);
      copy.technologies[0].category = category;
      assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /not eligible/);
    }
    const excluded = structuredClone(valid);
    excluded.technologies[0].policyExcluded = true;
    assert.throws(() => intake.validate(excluded, { allowTestFixture: true }), /not eligible/);
  }],
  ["dependent entries cannot remain after an excluded prerequisite is removed", () => {
    const copy = structuredClone(valid);
    copy.technologies[0].prerequisites = ["excluded-prerequisite"];
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /Unknown prerequisite/);
  }],
  ["valid fixture is accepted only in test mode", () => {
    assert.equal(intake.validate(valid, { allowTestFixture: true }).valid, true);
    assert.throws(() => intake.validate(valid), /permissionStatus/);
  }],
  ["approved provenance is required", () => {
    const copy = structuredClone(valid);
    copy.provenance.permissionStatus = "pending";
    assert.throws(() => intake.validate(copy), /permissionStatus/);
  }],
  ["production datasets require verified locale names", () => {
    const copy = structuredClone(valid);
    copy.provenance.permissionStatus = "approved";
    copy.provenance.permissionReference = "Documented permission";
    copy.provenance.localeStatus = "draft";
    assert.throws(() => intake.validate(copy), /localeStatus/);
    copy.provenance.localeStatus = "verified";
    assert.equal(intake.validate(copy).localeStatus, "verified");
  }],
  ["all three localized names are required", () => {
    const copy = structuredClone(valid);
    delete copy.technologies[0].name["zh-CN"];
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /zh-CN/);
  }],
  ["edition and specific game version are validated", () => {
    const copy = structuredClone(valid);
    copy.edition = "mixed";
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /edition/);
    copy.edition = "base";
    copy.gameVersion = "2.0.x";
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /gameVersion/);
  }],
  ["approved data must include a permission reference", () => {
    const copy = structuredClone(valid);
    copy.provenance.permissionStatus = "approved";
    copy.provenance.localeStatus = "draft";
    assert.throws(() => intake.validate(copy), /permissionReference/);
    copy.provenance.permissionReference = "Written permission email, 2026-11-24";
    assert.throws(() => intake.validate(copy), /localeStatus/);
    copy.provenance.localeStatus = "verified";
    assert.equal(intake.validate(copy).permissionStatus, "approved");
  }],
  ["invalid calendar dates and malformed HTTPS URLs are rejected", () => {
    const copy = structuredClone(valid);
    copy.provenance.retrievedAt = "2026-02-31";
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /real YYYY-MM-DD/);
    copy.provenance.retrievedAt = "2026-11-22";
    copy.provenance.sourceUrl = "https://";
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /valid HTTPS/);
  }],
  ["prerequisites must be valid string IDs", () => {
    const copy = structuredClone(valid);
    copy.technologies[0].prerequisites = [42];
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /valid technology IDs/);
  }],
  ["source revision must be pinned for reproducible datasets", () => {
    const copy = structuredClone(valid);
    delete copy.provenance.sourceRevision;
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /sourceRevision/);
  }],
  ["provenance URL and retrieval date are validated", () => {
    const copy = structuredClone(valid);
    copy.provenance.sourceUrl = "http://example.invalid";
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /HTTPS/);
  }],
  ["duplicate IDs and missing prerequisites are rejected", () => {
    const copy = structuredClone(valid);
    copy.technologies.push(structuredClone(copy.technologies[0]));
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /Duplicate technology id/);
    const missingPrerequisite = structuredClone(valid);
    missingPrerequisite.technologies[0].prerequisites = ["missing-tech"];
    assert.throws(() => intake.validate(missingPrerequisite, { allowTestFixture: true }), /Unknown prerequisite/);
  }],
  ["cycles are rejected", () => {
    const copy = structuredClone(valid);
    copy.technologies.push({
      id: "second-tech", name: { ja: "二番", en: "Second", "zh-CN": "第二" },
      category: "production", policyReview: "approved",
      prerequisites: ["fixture-tech"], timeSeconds: 1, unitCount: 1,
      sciencePacks: [{ id: "fixture-pack", amountPerUnit: 1 }]
    });
    copy.technologies[0].prerequisites = ["second-tech"];
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /Circular/);
  }],
  ["invalid science pack quantities are rejected", () => {
    const copy = structuredClone(valid);
    copy.technologies[0].sciencePacks[0].amountPerUnit = 0;
    assert.throws(() => intake.validate(copy, { allowTestFixture: true }), /science pack/);
  }]
];

const spaceAgeIntake = require("./research-data/2.1.25/space-age-intake.json");
cases.push(["Space Age source inventory remains blocked until prerequisite closure is complete", () => {
  assert.equal(spaceAgeIntake.edition, "spaceage");
  assert.equal(spaceAgeIntake.status, "intake-only-not-a-release-dataset");
  assert.equal(spaceAgeIntake.summary.sourceTechnologyCount, 75);
  assert.equal(spaceAgeIntake.summary.excludedByConservativePolicy, 39);
  assert.equal(spaceAgeIntake.summary.candidateCount, 36);
  assert.equal(spaceAgeIntake.summary.candidatesWithUnresolvedPrerequisiteChains, 35);
  assert.equal(spaceAgeIntake.summary.candidatesWithClosedPrerequisiteChains, 1);
  const ids = new Set(spaceAgeIntake.technologies.map(tech => tech.id));
  assert.equal(ids.size, spaceAgeIntake.technologies.length);
  assert.ok(spaceAgeIntake.technologies.every(tech => !/(weapon|artillery|railgun|turret|military|combat|biter|captiv|armor|demolisher|corpse)/i.test(tech.id + " " + (tech.researchTrigger || ""))));
  for (const tech of spaceAgeIntake.technologies) {
    if (tech.prerequisiteStatus === "closed-with-current-reviewed-data") {
      for (const prerequisite of tech.prerequisites) assert.ok(ids.has(prerequisite) || baseGameDataset.technologies.some(baseTech => baseTech.id === prerequisite), "unclosed prerequisite: " + tech.id + " -> " + prerequisite);
    }
  }
}]);

const baseGameDataset = require("./research-data/2.1.25/base-game.json");
cases.push(["Base Game intake has a closed, normalized non-combat prerequisite graph", () => {
  assert.equal(baseGameDataset.edition, "base");
  assert.equal(baseGameDataset.gameVersion, "2.1.25");
  assert.equal(baseGameDataset.technologies.length, 96);
  const byId = new Map(baseGameDataset.technologies.map(tech => [tech.id, tech]));
  assert.equal(byId.size, baseGameDataset.technologies.length);
  for (const tech of byId.values()) {
    assert.equal(tech.policyReview, "approved");
    assert.ok(tech.name.ja && tech.name.en && tech.name["zh-CN"]);
    for (const prerequisite of tech.prerequisites) assert.ok(byId.has(prerequisite), "missing prerequisite: " + tech.id);
    if (tech.researchType === "condition") {
      assert.ok(tech.researchTrigger && typeof tech.researchTrigger.type === "string");
    } else {
      assert.ok(tech.timeSeconds > 0);
      assert.ok(tech.unitCount > 0);
      assert.ok(Array.isArray(tech.sciencePacks) && tech.sciencePacks.length > 0);
    }
  }
  assert.equal(baseGameDataset.technologies.filter(tech => tech.researchType === "condition").length, 5);
  assert.equal(baseGameDataset.technologies.filter(tech => tech.researchType !== "condition").length, 91);
  assert.equal(baseGameDataset.provenance.permissionStatus, "pending");
  assert.equal(baseGameDataset.provenance.localeStatus, "draft");
}]);

for (const [name, fn] of cases) { fn(); }
console.log(JSON.stringify({ status: "passed", checks: cases.length, names: cases.map(x => x[0]) }, null, 2));
