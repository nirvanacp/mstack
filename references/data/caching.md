# Caching

Default to memory. For public startup rows use a dedicated feed, public cache on declaration and query, public ownerScope and a launchFields allowlist of safe scalar fields. Exclude private filters, action state and sensitive keys. For mixed views project a boolean launchWhen field that is true only for public rows.

Observe from zero. A saved prefix contains at most 32 rows. Only a live window covering the requested prefix from zero can refresh storage. Disable effects until live. Public previews expire at 24 hours. Reboot invalidates saved previews.

For private caching require encryption, private cache, account scope, a declared accountReader and fresh verification after mount. Require age strictly below 72 hours. Reject clock rollback and reverify after clock or screen changes. If any guarantee is unavailable use memory only. Exercise a delayed second launch and an account switch.

When trimming a cache or an adapter's list of open threads to meet a size limit, evict only entries outside the current view.


## Decide what survives

Write down the source, public evidence, owner, key, expiry and invalidation event for each preview, return snapshot and downloaded file. Apply [ownership](ownership.md) on retrieval. A launch preview accelerates a live read. It cannot promise offline access.

| Situation | First draw | Next decision |
| --- | --- | --- |
| Cold start without network | Proven public local library or neutral offline explanation | Offer Retry. Keep private titles, membership, history and removal locked if proof is unavailable. |
| Same item reopened within uninterrupted proof | Reuse an allowed in-memory answer within its stated lifetime | Check for newer denial first. Measure the second opening separately. |
| Fresh answer, including zero rows | Replace the preview under [freshness rules](#freshness) | Enable only controls with current evidence. |
| New proof, changed query or interrupted access | Discard incompatible snapshots and pending decodes | Read again. Never refresh the timestamp by copying old rows. |

Before promising downloads, cold-start offline and play or read the whole selected fixture with networking unavailable. Distinguish "On this device" for a verified complete file from "7:45 of 13:27 played" for a position. On a partial or zero-byte transfer keep any previous valid file, report failure and offer a new transfer. Reconnect once and verify that a single refresh preserves the current anchor.

## Freshness

Check cached independently of ageMs. Java exposes getCached() and getAgeMs(). React stores expose getSnapshot(). Flutter and JavaScript represent milliseconds as decimal strings. Show preview age and refresh status. A live result replaces a preview even with a lower revision.

On failure, cancellation or expiry discard the preview. During a query transition disable every stale gesture and remove outdated controls from accessibility. A return snapshot can retain bounded safe fields for the same route and owner, preserving original age. Drop it on account change.
