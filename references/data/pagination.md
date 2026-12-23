# Pagination

Prefer the site's stable cursor. Capture the query identity with each request and discard superseded pages. Permit one pending extension per cursor. Merge by stable key, update repeated items and stop on a repeated cursor or confirmed end.

Preserve the visible anchor when earlier items arrive. Test overlap, deletion, reordered rows and retry of a failed page without clearing valid content.
