# Kotlin state and reads

Check [installed declarations](../../foundations/sdk-discovery.md) first. These helpers serve different lifetimes. Use only the ones your build supplies. Keep a safe ordinary load when a provider lacks an optional capability.

## Choose the smallest observation

| Input | Choice | Invalidate when |
|---|---|---|
| A field shared by many cards | One immutable record per stable ID in an owner-scoped `EntityTable`. Observe a selector such as `observe(id) { it?.title }`. | Owner lost, resource removed or access denied |
| Repeated bounded text snapshots with sparse changes | One `RowWindow` per complete ordered query. Pass a deterministic decoder. Keep the returned window only if still current. | Owner, query, decoding rules or external inputs change |
| One object snapshot | [Object subscription](overview.md#object-feeds) when all rows are objects | Subscription closes, document moves or proof changes |
| Several immutable named pages in a single revision | Share one `BatchReader` across lists per context. Feed it the queries in display order. | Revision, proof or view changes |

Keep display fields only when [merge rules](../../data/ownership.md) permit. Never carry stale access through an omission. Use `retain(ids)` on the owning dispatcher after identifying all retained references, including details and drafts. It preserves active observers. A remembered flow reconnects to the current cell when collected again within the same owner lifetime. Clear the table and discard its scope on owner loss. Create fresh flows for the next owner, even for the same ID. Old flows stay empty. The window also remembers rejected rows, so never use a changing permission check as its sole decoder.

For batches choose a finite row limit, a small concurrency budget and a per-page deadline. Bound the number of pages in the adapter too. Pass a side-effect-free decoder that can run off the UI thread. The reader closes each subscription, skips cached snapshots and returns ordered results. Null indicates supersession. A closed, incomplete or timed-out read can throw `ClientFailure`. Keep prior authorized rows on failure. Recheck the original revision and proof before applying the result. Cancel the calling scope when leaving. Never treat failure as a successful empty list.

## Search and navigation

Keep editor text local. Feed `reconcileLatest` a stream including query, attempt and eligibility. Emit empty and ineligible changes too. A false `wanted` discards a request and cannot restart it. Recheck `current()` after a wait and before contacting the document. Use the required `failed` callback for retry UI, including a nested timeout while the request is still current. Cancellation of the request itself does not publish a failure. Keep writes out of this collector.

```kotlin
requests.reconcileLatest(
    quietMs = 150,
    wanted = { q -> q.text.isNotBlank() && editor.accepts(q) },
    read = { q, current -> lookup(q, current) },
    failed = { q, _ -> editor.offerRetry(q) },
    publish = { q, rows -> editor.show(q, rows) }
)
```

The editor, lookup and delay are illustrative applet choices. Distinguish a rejected start from an accepted request awaiting an answer. Give both stages bounded recovery. Never keep an earlier query's results tappable under new text.

For navigation emit `PageDemand(null)` to withdraw work on a local transition. `bindPages` can wait briefly for layout. Revalidate the target before moving. Include the need for a live read in the demand key so an already visible route can become stale. A retained tab with useful rows can wait until a live action requires its document.

Share one `BrowserLane` per independently navigable document. Use INTERACTION for deliberate input, VISIBLE for necessary foreground reads and PREFETCH for optional work. A running operation holds the lane through cleanup. Bound the work, release between independent polls and avoid recursive acquisition. Never wait for optional work before responding to the person.

## Optional preview

Use [document selection](../../website/browser-contexts.md#choosing-a-document) first. Give `PreviewReader` one dedicated lazy context without commands, a private account query and an empty container behind the visible UI, hidden from accessibility. An unsupported provider, redirect away from the origin, busy slot or unavailable page is a miss. Never turn a miss into an unsolicited visit.

After visible content and idle time, pass the verified scope, row budget, deadline and eligibility check. Cancel the read when the screen, owner, memory or network budget changes. Check proof again after decode and before display. Expire unused rows. Never transfer a cursor, receipt or authority to act between documents. Measure misses, memory and the extra website traffic as well as hits.

## Switching and effects

Use the Android client's `WorkLedger` on its session dispatcher. Capture admission before waiting and check again before registration. Release each ticket in finally. Record durable intent before dispatch. `invalidate()` rejects prior admissions while preserving an existing pause. One switch coordinator owns `retire()` and `resume()`. A clear gate reports active work only. Preserve [receipts and unknown outcomes](../../interactions/recovery.md) across restart.

For video lists `PlaybackChoice` uses separate thresholds to start and retain a clip. A stronger candidate can replace the current one. Apply [playback permission and interruption](../../interactions/playback.md) separately.
