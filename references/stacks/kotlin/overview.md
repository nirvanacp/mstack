# Kotlin sessions

Open `Session` with `Session.open` and the generated `Bindings`. Mount each context once while in use. See [lazy desktop pages](../../website/browser-contexts.md#desktop-pages). Collect bounded observations in a lifecycle scope. Close them on exit and close the session on destruction.

Register `onSignal` and handle the context, epoch and verified flag of `SessionSignal.Account` on the main thread. Dispose the registration. Isolate native image caches by owner and reject late downloads before writing to disk.

For a [keyed feed](../../data/feeds.md), locate the generated query and projection. Pass the key in the query arguments, for example `mapOf("feedKey" to key)`. Compare the active key before rendering delayed rows. For a list that signals completion, check `FeedState.Rows.complete` before treating the first rows as final.

## Object feeds

Check the [installed API](../../foundations/sdk-discovery.md) for `Session.observeObjects`. If every row is an object, replace `session.observe(query, range) { JSONObject(it) }` with `session.observeObjects(query, range)`. Both return a `Subscription<JSONObject>`. The object path skips converting each row to text and back. The subscription fails with `invalidInput` if a row is an array, scalar or JSON null. Keep `observe` for those feeds, custom text decoders and older SDKs.

Treat the current state as read-only. A new delivery supplies fresh objects, but collectors of one subscription see the same state. Derive display models off the main thread for expensive conversions. For mixed lists include row kind and occurrence with the row ID. Keep optimistic edits separate and discard a late result after a query or owner change. Close the subscription on exit.

## Commands

The starter bookmark illustrates the calls. Add durable recovery before adapting it to a real effect. Read `session.actionRevision(context, command, target)` before dispatch. Construct `Submission(context, command, target, submissionId, attemptId, beforeRevision)` from `computer.nirvana.moksha.runtime`. Persist it under the verified owner before calling `session.perform(identity, arguments, codec)`. Failure to save stops dispatch. Observe the returned handle's `states` or suspend with `await()`. Inspect the receipt outcome even when the wait completes normally. Follow [command receipt recovery](../../interactions/recovery.md) with that same identity in `session.lookup(identity)` and `session.markReviewed(identity)`.

For [saved work](../../data/persistence.md#drafts-and-edits), read `session.get(collection, key, decoder)` and pass the expected revision to `session.put(collection, key, value, expected, codec)`. Keep read failure separate from an absent document. For [files](../../interactions/files-and-media.md#get-grants) use `session.pickFiles(types, multiple)`, `session.preview(file, width, height)` and `session.release(file)`. Release only after the last consumer finishes.

## Window callbacks

Qualify Activity helpers when an extension receiver has a similar action, especially Back. Check the installed Activity as well as isolated components. Handle ordinary child failures outside the failing coroutine scope and propagate cancellation. Exercise failure and a fresh opening.

## Mount and session recovery

Attach the first `ComposeView` before opening the session. Use `DisposeOnViewTreeLifecycleDestroyed` to preserve state through mount. Detach the view before passing it to `mount` with an empty container. Once the [opaque foreground](../../quality/performance.md#paint-each-pixel-once) fills the window, remove the window background. Restore it if mounting fails or the session ends.

Collect `Session.failure` for the current session. A non-null value means the session has ended. Closing the runtime window removes the mounted foreground, which may already be gone when the failure arrives. Put the reconnect screen directly in the activity's root. Clear any state that says the website is visible. No closing `SessionSignal.Website` follows.

## Screens and Back

If the starter includes `Kit.kt`, extend its existing controls.

Key `LazyColumn` rows by item identity. Keep selection local. Start animated scrolls in a scope with a frame clock. Pad the list so its last row scrolls above the bottom bar. When stacking screens, clear focus on the old screen and block touches through the new one.

The starter reads the palette in `onCreate` and closes the session in `onDestroy`. Check visits, drafts, keyboard and last row after rotation, font size and theme changes. If you handle `uiMode` through `android:configChanges`, read `isSystemInDarkTheme()` in composition and update the system bars too.

Enable the applet's Back callback only while it has something to dismiss or pop. Leave root Back to Android. For a custom preview, update the animation in `handleOnBackProgressed`, restore it in `handleOnBackCancelled` and change routes only in `handleOnBackPressed`.

For a `WebsiteSheet` use `session.showWebsite(context, sheet)` or `session.openLink(context, url, sheet)`. Observe `SessionSignal.Website`. Await `session.showWebsite(context, false)` to hide. Cancel the calling coroutine to abandon an open and propagate `CancellationException`.

## Page controls

Use the [placement and playback rules](../../interactions/files-and-media.md#page-controls). For WebView autoplay pass `SiteOptions(autoplay = true)` to `mount`. Call the suspending functions `session.place(context, place)` and `session.control(context, name, arguments, codec, decoder)`. Encode the arguments as a JSON object.

Check proof and background playback permission. Stop recording and any foreground-only playback in the activity's `onStop`. A paused composition may never run the effect that would stop them.

See [multiple sign-ins](../../website/authentication.md#multiple-sign-ins) for profile selection and removal. Providers without support reject named profiles, profile removal and nondefault mount options as incompatible. Their defaults return false for placement and flushing, null for account scope and an unavailable error to the Kotlin control caller. Never fall back to a shared profile after a refusal.
