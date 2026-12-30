# Feeds

Declare each feed and its context in moksha.json. Confirm delivery on the first device run. Key UI rows by kind and occurrence. Bind tab, list kind and ID together at read time.

A list publishes stable keys and named fields. A value feed emits one row with the key `value` and a field named `value`, even for `null`. Observe `[0, 1)` and project `value`. For a keyed feed pass the requested key as a nonempty string in `feedKey`. Omit that argument for unkeyed feeds.

Use `feed({ keyed: true, load })` to fetch on demand. The first active watch for a key starts `load(key, signal, feed)`. Other watches for that key share the load. Validate the key before building a URL. Pass `signal` to `fetch` and write through the supplied handle with `feed.publish(rows)` for a list or `feed.set(value)` for a value.

When the last active watch leaves or the page stops, the signal aborts and the handle ignores later writes. Watching again starts a new load even if the previous rows are still available.

If a load fails before publishing, watchers get an error. Moksha retries the first failed load with increasing pauses. An explicit refresh restarts the retry budget. Make `load` safe to repeat and keep writes out of it. If the key already has data, a failed load leaves that result in place.

Android reports private feed errors without page text. Keep page text out of custom errors too.

A keyed feed keeps the 50 most recently used keys. Feed records have no DOM element. To press a control, [locate it on the page](../interactions/commands.md#pressing-a-control).

Keep the visible range bounded. Distinguish an initial unpublished window from a confirmed empty result. Retire old subscriptions before switching queries. Compare identity before applying a revision.

A large list can arrive in several patches. Call `feed.publish(rows, { complete: true })` for the full list. Check both `complete` and the observed range before treating a window as the whole result. Leave a paginated feed incomplete while the site has more rows.

Budget UTF-8 JSON separately for publication and delivery. By default a list holds 150 records. The page SDK trims the list to 200,000 bytes and warns when it drops a record over 48,000 bytes. A value over 200,000 bytes makes `set` throw.

Each row must fit with its metadata in a 32,768-byte snapshot or patch. Check the largest row in a one-row window. Move long details to a separate query. Close idle streams before reaching 32 live subscriptions per client.

If you split a result across feeds, give each part a version, index and part count. Swap in a complete matching set together. During reload keep only [safe, inactive rows](caching.md#freshness).
