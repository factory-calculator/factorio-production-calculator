/* Factorio Production Calculator — versioned research dataset registry
 * Registry metadata only. It deliberately contains no technology records.
 */
(function (root) {
  "use strict";

  const CURRENT_STABLE = "2.1.25";
  const VERSIONS = Object.freeze({
    "2.1.25": Object.freeze({
      version: "2.1.25",
      series: "2.1",
      channel: "stable",
      editions: Object.freeze({
        base: Object.freeze({ status: "planned", path: "research-data/2.1.25/base-game.json" }),
        spaceage: Object.freeze({ status: "planned", path: "research-data/2.1.25/space-age.json" })
      })
    })
  });
  const FUTURE_SERIES = Object.freeze({
    "2.0": Object.freeze({ status: "planned", versionPattern: /^2\.0\.\d+$/ })
  });

  function listVersions() {
    return Object.keys(VERSIONS).sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  }

  function getVersion(version) {
    if (typeof version !== "string") return null;
    return VERSIONS[version] || null;
  }

  function resolve(version, edition) {
    if (typeof version !== "string" || !/^[0-9]+\.[0-9]+\.[0-9]+$/.test(version)) {
      throw new Error("Choose an exact Factorio game version");
    }
    if (edition !== "base" && edition !== "spaceage") {
      throw new Error("Choose either Base Game or Space Age");
    }
    const entry = VERSIONS[version];
    if (!entry) {
      const series = version.split(".").slice(0, 2).join(".");
      if (FUTURE_SERIES[series] && FUTURE_SERIES[series].versionPattern.test(version)) {
        return Object.freeze({
          version,
          series,
          edition,
          status: "not-added",
          path: null,
          message: "This game version is planned but its research dataset has not been added."
        });
      }
      throw new Error("This Factorio version is not registered");
    }
    const dataset = entry.editions[edition];
    return Object.freeze({
      version,
      series: entry.series,
      edition,
      status: dataset.status,
      path: dataset.status === "available" ? dataset.path : null,
      plannedPath: dataset.path
    });
  }

  function getCurrentStable() { return CURRENT_STABLE; }

  const api = Object.freeze({ getCurrentStable, listVersions, getVersion, resolve });
  root.FactorioResearchVersions = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
