# Factorio 2.1.25 Base Game research data

This directory is pinned to the official `wube/factorio-data` tag `2.1.25`.

- Source revision: `5c03eaa19ce840f4ab2d756934e45a5639826b99`
- Source: https://github.com/wube/factorio-data/tree/2.1.25/base/prototypes
- Dataset file: `base-game.json`
- Current state: intake skeleton only; no technology records have been approved or added.

## Inclusion rules

- Add only non-combat research after manual review.
- Exclude combat/weapon-related research and every technology that depends on excluded research.
- Do not store excluded source records in this repository.
- Localized names must be verified against permitted Factorio locale data in Japanese, English, and Simplified Chinese.
- Preserve exact prerequisites, research time, unit count, science pack ingredients, and infinite-level formulas.
- Do not change `permissionStatus` to `approved` until the source and permission reference have been documented and each included record has `policyReview: "approved"`.

The empty `technologies` array is intentional: it prevents an incomplete or unreviewed dataset from being mistaken for a usable research catalog.
