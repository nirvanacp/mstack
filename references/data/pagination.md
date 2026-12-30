# Pagination

Prefer the site's stable cursor. Capture the query identity with each request and discard superseded pages. Permit one pending extension per cursor. Merge by stable key, update repeated items and stop on a repeated cursor or confirmed end.

Use the [batch decision](#accepting-a-batch) for both replacement and extension.

Use data to decide completion. A duplicate batch with an advancing cursor can continue within a limit, then offer Retry. Reject visited next addresses. Offer Load more whenever scrolling cannot trigger it, including short or empty windows and one tall row.

Preserve the visible anchor when earlier items arrive. Test overlap, deletion, reordered rows and retry of a failed page without clearing valid content.

Distinguish a reload token from a next-page cursor. If the page explicitly reports that a read never started, release the pending request and allow a retry for the still-active query.

## Returning to a feed

A restored list can show its last row without a scroll event. For automatic paging, check the visible range once the [active visit](../design/navigation.md#one-stack-per-tab) has settled and the list has measured its restored position. Check again when the visible range, cursor or readiness changes. A tab kept in memory can still report visible rows while hidden. Recheck that it owns the screen before dispatch.

Try a list shorter than the screen. Switch tabs before the next cursor becomes available. Come back without touching the list. Expect one request for that cursor on return, no jump and no request while hidden. Return again during the request, then after a failure. Neither return should duplicate the read or bypass Retry.

## Accepting a batch

Freeze the visible snapshot. Give one reducer the pending choice, request generation, verified owner, source document, tab, list kind and ID, query, sort, filter, cursor and absolute deadline. Capture them at dispatch. The adapter proposes batches with their observed identity. Never label a reply with the tab selected at arrival.

1. Reject a superseded generation without clearing its successor's pending state. A replacement document needs fresh proof and a new read. Keep the original deadline across filters, retries and replacement.
2. Require the site's selected filter and a finished read for that filter together. Accept replacement only for the latest explicit choice. A successful empty replacement clears membership. A failed read leaves allowed rows in place.
3. For extension, match the pending cursor. After reload compare the ordered entry keys with the entire displayed prefix. For A, B followed by A, C, D, offer refresh instead of appending D. For A, B, C publish the fresh entries and preserve the anchor. Use occurrence keys for legitimate repeats. Admit the exact entries checked in this batch. Never filter an older pool by a set of newly accepted IDs. Try a rejected item followed by a valid copy with the same ID and different fields. Only the new copy may appear.
4. Stop a cycle before requesting a visited address again. As a default allow two consecutive duplicate-only pages with distinct advancing cursors, then pause with Retry. Keep explicit end distinct from stalled progress. Count data rows, excluding decoration and footer.
5. On success, refusal, timeout or cancellation settle the matching request exactly once. A deliberate retry resets backoff and starts a new budget. A collector restarting does neither. Exercise a late reply from the previous tab after two rapid choices.
