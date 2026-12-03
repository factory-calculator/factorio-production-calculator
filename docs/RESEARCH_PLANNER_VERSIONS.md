# Versioned research datasets

The research planner uses a strict version + edition key. A dataset for one game version or edition must never be silently reused for another.

## Initial target

- Current stable baseline: **Factorio 2.1.25**
- Initial editions: Base Game and Space Age, each stored separately.
- Future compatibility: the 2.0 series can be added as separate exact-patch datasets (for example, 2.0.72) without changing the 2.1.25 files or calculation engine.

## Layout

```text
research-data/
├── 2.1.25/
│   ├── base-game.json
│   └── space-age.json
└── 2.0.72/                 # future addition
    ├── base-game.json
    └── space-age.json
```

The registry in `research-planner-versions.js` currently records the intended paths and reports both 2.1.25 editions as `planned`. A planned path is not a published dataset: the resolver returns no loadable path until a dataset has been reviewed, validated, and explicitly marked `available`.

## Adding a game version

1. Obtain source data for the exact Factorio patch and record its provenance.
2. Normalize Base Game and Space Age into separate files.
3. Review every included technology. Do not include combat/weapon-related research or any research depending on excluded content.
4. Validate localized labels, prerequisite references, science pack quantities, research time, unit counts, and infinite-research formulas.
5. Add the exact patch and edition paths to the registry; only mark an edition `available` after its dataset passes validation and tests.
6. Keep older version files unchanged so existing plans remain reproducible.

The version registry contains metadata only; it does not contain game technology data.
