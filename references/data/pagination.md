# Pagination

Prefer the site's stable cursor. Capture the query identity with each request and discard superseded pages. Permit one pending extension per cursor. Merge by stable key, update repeated items and stop on a repeated cursor or confirmed end.

Let one owner accept either the latest requested result or a proven extension of the displayed snapshot. After reload require the same filter and ordered prefix. Admit fresh entries, never old copies by ID alone. End pending state once on every outcome.

Use data to decide completion. A duplicate batch with an advancing cursor can continue within a limit, then offer Retry. Reject visited next addresses. Offer Load more whenever scrolling cannot trigger it, including short or empty windows and one tall row.

Preserve the visible anchor when earlier items arrive. Test overlap, deletion, reordered rows and retry of a failed page without clearing valid content.

Distinguish a reload token from a next-page cursor. If the page explicitly reports that a read never started, release the pending request and allow a retry for the still-active query.
