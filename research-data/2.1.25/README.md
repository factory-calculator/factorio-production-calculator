# Factorio 2.1.25 Base Game research data

This dataset is pinned to Wube's public `factorio-data` tag `2.1.25`.

- Source revision: `5c03eaa19ce840f4ab2d756934e45a5639826b99`
- Source: https://github.com/wube/factorio-data/tree/2.1.25/base/prototypes
- Dataset file: `base-game.json`
- Current state: starter intake with 13 non-combat records; not complete and not loadable by the planner.

## Review and release requirements

- Keep Base Game and Space Age datasets separate.
- Include only non-combat research. Exclude combat-related research and any technology depending on excluded research; do not store excluded records or their details in this repository.
- Preserve exact prerequisites, research triggers, research time, unit count, science pack ingredients, and infinite-level formulas.
- Verify Japanese, English, and Simplified Chinese names against the locale files covered by the project's permission.
- Keep `provenance.localeStatus` as `draft` until every included name is checked; production validation requires `verified`.
- Keep `permissionStatus` as `pending` until the applicable source-use permission and its reference are documented.
- Do not mark the dataset available in the version registry until it is complete, reviewed, and passes validation.

The 13 current records are an initial normalization sample only. Localized names are draft translations pending locale-file verification, and `localeStatus` is `draft`. The intake validator now independently blocks production datasets unless locale verification is marked `verified`, in addition to the existing permission gate. The dataset intentionally remains blocked from production use.
