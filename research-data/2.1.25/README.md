# Factorio 2.1.25 Base Game research data

This dataset is pinned to Wube's public `factorio-data` tag `2.1.25`.

- Source revision: `5c03eaa19ce840f4ab2d756934e45a5639826b99`
- Source: https://github.com/wube/factorio-data/tree/2.1.25/base/prototypes
- Dataset file: `base-game.json`
- Current intake: 96 reviewed non-combat technology records (91 science-based and 5 trigger-based).
- Scope: technologies whose prerequisite chains remain entirely inside the reviewed non-combat set. Combat/military/weapon-related research and dependent technologies are intentionally omitted.
- This is a broad research-data intake, not a claim that every technology in the game is represented. The omitted categories are outside this dataset's permitted scope.

## Review and release requirements

- Keep Base Game and Space Age datasets separate.
- Preserve exact prerequisites, research triggers, research time, unit count, science pack ingredients, and infinite-level formulas from the pinned source.
- Japanese, English, and Simplified Chinese names are draft translations pending verification against the locale files covered by the project's permission.
- Keep `provenance.localeStatus` as `draft` until every included name is checked; production validation requires `verified`.
- Keep `permissionStatus` as `pending` until the applicable source-use permission and its reference are documented in the dataset.
- Do not mark the dataset available in the version registry or load it in production until the scope review, locale verification, permission record, and automated checks are complete.

The dataset remains intentionally blocked from production use. The current permission and locale gates are not to be bypassed.


## Space Age intake

A separate Space Age source inventory is being reviewed. It is not a production dataset yet. See [SPACE_AGE_RESEARCH_INTAKE.md](SPACE_AGE_RESEARCH_INTAKE.md) and `space-age-intake.json` for the dependency and safety review. Base Game and Space Age remain separate.
