# Verification report

Record results or explain gaps in the relevant sections of docs/verification.md.

## Build and environment

Identify the toolkit, revision, Dev package, installed baseline and final artifact. How did you match them? Give build and lint results, environment and synthetic inputs.

## Cases

For each case record expected behavior, observation, verdict and redacted evidence. Include the oldest store upgrade, look-only visit, separately authorized effects and sound checks where applicable. Give cold start, first scroll and tab results with run counts and instrument checks.

## Visual changes

Record screen, dimensions, text scale, theme and synthetic state. What changed under the same conditions? Separate layout renders, observed interaction and measurements. Note expected and unexpected website visits.

For a new applet or redesign list the [independent sample](../references/quality/visual-review.md#independent-sample), image mismatches, motion interruptions, rechecks and totals by delivery status.

## Remaining work

Which checks lack evidence? What temporary resources remain and what cleanup was authorized?

## Journey evidence

| Flow and revision | Preconditions and permission | Action and expected result | Observed screen or independent effect | Pass, fail or untested | Recheck and remaining gap |
| --- | --- | --- | --- | --- | --- |
| Return to list | Synthetic long list | Open detail, Back | Record actual key and offset | Untested | Repeat while appending |

Record the first useful live row separately from first display. Give cold runs, warm returns, late and total frames, touch interruptions and cover counts. For each [motion row](feature-spec.md#motion-table) report first and repeated entry, cancelled gesture, reversal, disabled animations and focus return. Include large text, screen reader, cold offline, proof loss, lost reply and cleanup where relevant.

## Handoff

Give build and verification commands with their directories, artifact identity, installed result if authorized, document changes, unresolved inventory IDs, next safe check and decisions only the owner can make. Exclude private inputs and device identifiers.
