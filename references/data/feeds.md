# Feeds

A list publishes stable keys and named fields. A value feed emits one row with the key `value` and a field named `value`, even for `null`. Observe `[0, 1)` and project `value`. For a keyed feed pass the requested key as a nonempty string in `feedKey`. Omit that argument for unkeyed feeds.

Use `feed({ keyed: true, load })` to fetch on demand. The first active watch for a key starts `load(key, signal, feed)`. Other watches for that key share the load. Validate the key before building a URL. Pass `signal` to `fetch` and write through the supplied handle with `feed.publish(rows)` for a list or `feed.set(value)` for a value.

When the last active watch leaves or the page stops, the signal aborts and the handle ignores later writes. Watching again starts a new load even if the previous rows are still available. A load error reaches watchers if the key has no published result. Otherwise the previous result remains visible.

Keep the visible range bounded. Distinguish an initial unpublished window from a confirmed empty result. Retire old subscriptions before switching queries. Compare identity before applying a revision.

A large list can arrive in several patches. If a consumer needs the whole list, call `feed.publish(rows, { complete: true })` for the full list and check both `complete` and the observed range. A paginated feed can stay incomplete while the site has more rows.
