# Ownership

Separate observed site facts, user drafts and computed display values. Key state by applet, owner, context and resource as appropriate. A title visible only after login and a count derived from it share the same privacy boundary.

When classification is uncertain keep data in memory and gate visibility on current proof. Never restore private rows from route parameters, UI saved state or a public preview. See [identity](../website/authentication.md#identity).

Apply one visibility rule to every reader, preview, save, export and playback path. Require positive public evidence or matching verified owners. Two missing IDs never match. Keep only proven public fields in unprotected offline copies. Never persist a raw signed-in page payload. Personalized order, recent choices, queue order, play history and titles derived from private text stay private.

Strip viewer facts on arrival without proof. Read again after verification. Never attach an owner retroactively. Key people by stable ID. Clear old audience, access and selection facts on incomplete updates or identity change. Treat a missing switch or selection as unknown. Keep unknown controls disabled and sensitive content covered. Replace membership on a successful empty result, even when there is no first row to compare.

## Decide before publishing

Route every source through the same projection, including previews, separate fetches, notifications and shortcuts to the latest item. Classify fields before caching or deriving labels. A public article in a personalized list does not make that list public.

| Evidence now | Render and retain | Actions |
| --- | --- | --- |
| Proven public item and public ordering | Allowlisted text, public title with provenance, artwork and stable key | Offer public reading. Strip personal marks until a new verified read. |
| Matching current owner in the source context | Owner-scoped rows, last tab, history and positions | Recheck access and proof when acting, including removal of a local recording. |
| Missing, different or expired owner | Neutral shell, public fields only. Use generic shapes for the rest. | Cancel private requests before they leave. Hide notices, suggestions, quotes and Undo. |
| Conflicting identity, audience or content warning | Keep restricted media covered and display no inferred status | Disable dependent controls until a coherent read. |

Store names and pictures with their verified subject and owner. A placeholder never satisfies a lookup. Refresh on switch. Never infer a public title from a body excerpt. Treat legacy titles without provenance as private. Bind selection and pending quotes to the originating visit and owner. Drop them on cancellation or switch.

Apply the same visibility decision to restored drafts, badges and thumbnails. Keep a single relationship and access record per subject ID inside each owner scope. Rows and saved pages reference the ID. Viewers, sheets and transparent children inherit the parent's restrictions and consult the live record too. On a new denial clear images and stop playback immediately, including a paused frame or small window.

Group copies before publishing an answer. A placeholder inside an identified entry participates even without its own ID. Any denial wins. A missing or conflicting permission leaves access unknown. Test both input orders. For display only, retain a better name, picture or count across omissions within the same subject, owner and document. Apply explicit empty values and zero. Never carry forward omitted block, mute, follow, privacy or safety flags.

## Reactive Kotlin screens

Check the [installed SDK](../foundations/sdk-discovery.md) before using these APIs. On kits with `EntityTable`, keep one table per owner and resource type. Index immutable data by stable ID. Merge an observation using the site's revision and completeness rules. A preview missing a field cannot clear it. Subscribe to the fields each row needs with `observe(id) { it?.title }`. On owner loss, stop the producers, clear the table and discard the owner scope. Gate every display on proof even with a warm cache.

Keep editor text and focus local. For disposable searches, collect requests with `reconcileLatest`. Check the screen, owner and current text in `wanted`. Recheck the supplied `current` function after waiting for the document and before issuing a command. Keep cancellation cleanup bounded. An empty list is meaningful only after a complete answer. Represent a failed refresh separately.

Share one `BrowserLane` across work that can move the same document. Use separate lanes only for independently navigable contexts. Prefer INTERACTION for deliberate input, VISIBLE for foreground reads and PREFETCH for optional work. A running call keeps its turn through cleanup. Never acquire the same lane recursively.

For writes, follow [action recovery](../../skills/mstack-action/SKILL.md). The client’s `WorkLedger` tracks active tickets in memory. Pair registration with release in a finally block. Retire before an account transition and reject stale admission after any wait. A clear gate tells you about active work only. Keep durable receipts and resolve unknown outcomes independently. Never send a write through a latest-only search collector.

### Preparing a read on a spare page

On Kotlin kits with `PreviewReader`, reserve one manifest context with `lazy` enabled, no commands and a private account feed. Its start URL and optional path must both be safe to visit in the background. Never pre-open a conversation, story or other page that can mark content seen or cause a write. Give the reader a dedicated empty container behind the applet, hidden from accessibility. Keep one reader per context for the session.

Start only after the visible page has content and user input has settled. Budget for memory, network cost and cancellation. Pass the verified account scope, a bounded row count, a deadline and a predicate that checks the current screen and owner. The reader releases the temporary document after one complete, fresh answer. Treat a null result as a miss. Keep the ordinary on-demand path available without waiting for speculative work.

Recheck ownership and proof after decoding and before display. Expire unused results, discard them on account loss or memory pressure and never move pagination cursors or action authority between documents. Measure the visible transition and the background costs separately.
