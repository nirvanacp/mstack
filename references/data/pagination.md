# Pagination

Prefer the site's stable cursor. Capture the query identity with each request and discard superseded pages. Permit one pending extension per cursor. Merge by stable key, update repeated items and stop on a repeated cursor or confirmed end.

Use the [batch decision](#accepting-a-batch) for both replacement and extension.

Use data to decide completion. A duplicate batch with an advancing cursor can continue within a limit, then offer Retry. Reject visited next addresses. Offer Load more whenever scrolling cannot trigger it, including short or empty windows and one tall row.

Preserve the visible anchor when earlier items arrive. Test overlap, deletion, reordered rows and retry of a failed page without clearing valid content.

Distinguish a reload token from a next-page cursor. If the page explicitly reports that a read never started, release the pending request and allow a retry for the still-active query.

## Returning to a feed

A restored list can show its last row without a scroll event. For automatic paging, check the visible range once the [active visit](../design/navigation.md#one-stack-per-tab) has settled and the list has measured its restored position. Check again when the visible range, cursor or readiness changes. A tab kept in memory can still report visible rows while hidden. Recheck that it owns the screen before dispatch.

## Accepting a batch

Match the account, document, active tab, query, filters and cursor captured at dispatch. A late result must never clear a newer request. A successful empty replacement clears the list. On failure keep only permitted rows.

When a reload changes the displayed prefix, offer refresh instead of appending an inconsistent tail. Preserve genuine duplicates by occurrence. Publish only the entries validated in the current batch. Bound automatic retries and distinguish stalled progress from a confirmed end.
