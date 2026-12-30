# Feature plan

Use this in SPEC.md for each requested outcome. Give a reason for any decision that does not apply.

## Screen and flow inventory

Use one row per [screen or flow](../references/design/journeys.md). Track progress in the owner's task list.

| Frame or flow | Entry, action, result and Back | Native, site page or not possible | SDK or site evidence and gap | Motion preset, cancellation and return | Done, partial, handoff or blocked and why |
| --- | --- | --- | --- | --- | --- |
| Detail | Tap title, read, Back to same row | Native | Name the reader and stable key | Page, cancel keeps detail, reverse to list | Partial until rendered and reviewed |
| Reply | Choose a comment, write, send, see the reply under that comment and return to the same row | Native | Match post and parent IDs and read the new reply ID | Keep text while pending, insert once, respect reduced motion | Partial until the parent, submission and lost reply checks pass |

## Decisions before building

- Which shared components and [motion defaults](../references/design/motion.md) apply? How will you render slow, empty and failed states and check reduced motion?
- Which fields are public? What proves the owner? What survives [launch, failed reads, upgrades and interrupted deletion](../references/data/persistence.md)?
- For each tap, hold, swipe and editor submission, what changes in the applet and on the site? Which [control and target](../references/interactions/commands.md#one-gate-for-website-changes) produce the change? What proves it, which other screens update and how does the person recover? Identify required visible visits and temporary fallbacks separately.
- Who owns [sound](../references/interactions/files-and-media.md#sound-policy), when does permission expire and what permits background playback? What will the first phone check prove?
- Which build, interruption cases, performance measurements and independent image comparison establish acceptance?

## State inventory

Repeat per screen, panel and editor. Include first load, slow load, content, refresh, pagination, confirmed empty, offline with and without a copy, partial failure, changed site, access pending, guest, denied, expired proof and return. For an effect include pending, refusal, uncertain, confirmed and reviewed. Explain omitted cases.

| Flow and state | Trigger and evidence | Visible content and blocked fields | Enabled actions and focus | Deadline, recovery and return | Render and device result |
| --- | --- | --- | --- | --- | --- |
| Detail, offline | Local public file verified | Article without private marks | Read, Retry, Back | Reconnect once, keep paragraph | Pending cold offline check |

Record [performance limits](../references/quality/performance.md#set-acceptance-limits) for first display, live result, first usable input, scrolling and warm return.

## Motion table

Use one row per direction or describe both. Include gestures, system Back, first draw, keyboard, overlays and changes within a page. Refer to shared presets by name and specify any difference.

| Source, event and destination | Shared bounds, fading parts and fixed elements | Preset or values and reason | Input owner, cancellation, reversal and proof loss | Reduced motion, focus and feedback | First and repeat device check |
| --- | --- | --- | --- | --- | --- |
| Shelf to detail and Back | Cover image, separate titles, fixed bars | List to detail | Detail owns input, cancel restores shelf, drop private cover on loss | Snap, restore row focus | Remove source before return |

## Data and effects

| Field or operation | Source and stable key | Public evidence or required proof | Storage, lifetime and invalidation | Pending owner, success evidence and recovery |
| --- | --- | --- | --- | --- |
| Reading position | Local paragraph key | Verified reader | Owner store, hide on switch | Serialize edits, read back revision, retain unsaved copy on failure |

Name the tab model, scroll anchor, deep-link fallback and one-time focus request. For each feed give the filter, cursor, end signal and retry limit. For files give grant scope, cleanup and discard behavior. For playback list every start gesture, interruption, output owner, deadline, queue transition and offline case.
