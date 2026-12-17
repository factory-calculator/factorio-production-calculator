# Factorio 2.1.25 Space Age research intake

This is a source-review inventory, **not** a production research dataset.

- Source: https://github.com/wube/factorio-data/tree/2.1.25/space-age/prototypes
- Source revision: `5c03eaa19ce840f4ab2d756934e45a5639826b99`
- Machine-readable inventory: `space-age-intake.json`
- Source technology definitions inspected: 75
- Omitted by conservative safety review: 39
- Candidate records retained for further review: 36
- Candidate prerequisite chains closed against the currently reviewed Base Game data and this candidate set: 1
- Candidate prerequisite chains still unresolved: 35

## Why the intake is not ready

The current reviewed Base Game dataset does not contain three prerequisite definitions needed by the Space Age candidate graph: `rocket-silo`, `space-science-pack`, and `worker-robots-speed-6`. The Space Age source also refers to `recycling`, which was not found as a technology definition in the pinned Base Game, Quality, or Space Age technology prototype files inspected for this intake. A repository-wide tree review also found `recycler/recycling.lua`; inspection shows recipe-generation logic there, not a `technology` prototype definition for the missing prerequisite. The separate Quality technology file was checked as well and does not supply it.

These are dependency gaps, not permission to guess or silently omit prerequisites. The intake records preserve source IDs and research parameters while marking affected chains as unresolved.

## Safety scope

The candidate list excludes combat, military, weapon, armor, biter/captivity-related technologies, entries with demolisher/corpse triggers, and all dependent chains. The omitted entries are not reproduced in this report or the machine-readable inventory.

## Release gates

Before this becomes `space-age.json`:

1. Resolve every prerequisite against the exact 2.1.25 source set and keep the graph closed.
2. Re-review the complete prerequisite closure against the non-combat scope.
3. Verify Japanese, English, and Simplified Chinese names against the permitted locale files; current names have not been added because those files were not present in the pinned source tree.
4. Record the Wube permission reference in provenance.
5. Validate the final dataset and run the full research planner test suite.

The inventory remains separate from `base-game.json` and is not loaded by the production planner.
