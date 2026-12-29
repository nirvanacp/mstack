# Feature plan

Use this in SPEC.md for each requested outcome. Give a reason for any decision that does not apply.

## Screen and flow inventory

Use one row per [screen or flow](../references/design/journeys.md). Track progress in the owner's task list.

| Frame or flow | Entry, action, result and Back | Native, site page or not possible | SDK or site evidence and gap | Motion preset, cancellation and return | Done, partial, handoff or blocked and why |
| --- | --- | --- | --- | --- | --- |
| Detail | Tap title, read, Back to same row | Native | Name the reader and stable key | Page, cancel keeps detail, reverse to list | Partial until rendered and reviewed |

## Decisions before building

- Which shared components and [motion defaults](../references/design/motion.md) apply? How will you render slow, empty and failed states and check reduced motion?
- Which fields are public? What proves the owner? What survives [launch, failed reads, upgrades and interrupted deletion](../references/data/persistence.md)?
- Which actions have [observed controls](../references/interactions/commands.md#one-gate-for-website-changes), confirmation and recovery? Where does each other action open on the site?
- Who owns [sound](../references/interactions/files-and-media.md#sound-policy), when does permission expire and what permits background playback? What will the first phone check prove?
- Which build, interruption cases, performance measurements and independent image comparison establish acceptance?
