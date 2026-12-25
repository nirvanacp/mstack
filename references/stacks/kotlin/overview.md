# Kotlin sessions

Open `Session` with `Session.open` and the generated `Bindings`. Mount each context once while in use. See [lazy desktop pages](../../website/browser-contexts.md#desktop-pages). Collect bounded observations in a lifecycle scope. Close them on exit and close the session on destruction.

Register `onSignal` and handle the context, epoch and verified flag of `SessionSignal.Account` on the main thread. Dispose the registration. Isolate native image caches by owner and reject late downloads before writing to disk.

For a [keyed feed](../../data/feeds.md), locate the generated query and projection. Pass the key in the query arguments, for example `mapOf("feedKey" to key)`. Compare the active key before rendering delayed rows. For a list that signals completion, check `FeedState.Rows.complete` before treating the first rows as final.

Follow [command receipt recovery](../../interactions/recovery.md) for every `perform`. Call the suspending functions `session.lookup(key)` and `session.markReviewed(key)`.

## Screens and Back

Attach the first `ComposeView` before opening the session. Use `DisposeOnViewTreeLifecycleDestroyed` to preserve state through mount. If the starter includes `Kit.kt`, extend its existing controls.

Key `LazyColumn` rows by item identity. Keep selection local. Start animated scrolls in a scope with a frame clock. Pad the list so its last row scrolls above the bottom bar. When stacking screens, clear focus on the old screen and block touches through the new one.

The starter reads the palette in `onCreate` and closes the session in `onDestroy`. Check visits, drafts, keyboard and last row after rotation, font size and theme changes. If you handle `uiMode` through `android:configChanges`, read `isSystemInDarkTheme()` in composition and update the system bars too.

Enable the applet's Back callback only while it has something to dismiss or pop. Leave root Back to Android. For a custom preview, update the animation in `handleOnBackProgressed`, restore it in `handleOnBackCancelled` and change routes only in `handleOnBackPressed`.

For a `WebsiteSheet` use `session.showWebsite(context, sheet)` or `session.openLink(context, url, sheet)`. Observe `SessionSignal.Website`. Await `session.showWebsite(context, false)` to hide. Cancel the calling coroutine to abandon an open and propagate `CancellationException`.

## Page controls

Check the installed SDK. The Java session and the React Native and Flutter toolkits lack these Kotlin controls, placement calls and [profile calls](../../website/authentication.md#multiple-sign-ins).

Mount with `SiteOptions(autoplay = true)` only when applet controls need to start media without a page gesture. Autoplay defaults to false and applies only while the page is in place.

Call `session.place(context, place)`. A false result means the request failed. An open website sheet takes precedence until it closes.

| Place | Behavior |
| --- | --- |
| `PagePlace.COVERED` | The applet covers the page. Playback can continue. |
| `PagePlace.PICTURE` | The page draws in its container. The applet keeps input and commands work. |
| `PagePlace.TOUCH` | The person uses the page directly. Account checks work but commands are refused. |

Declare only local playback operations in the page module's `controls`. Call `session.control(context, name, arguments, codec, decoder)` with arguments that encode a JSON object. The handler receives the arguments and document and returns JSON or a promise. It skips account checks and the action log. Use [browser navigation](../../website/browser-contexts.md) to move and a [command](../../interactions/commands.md) to write.

Check proof and background playback permission. Stop recording and any foreground-only playback in the activity's `onStop`. A paused composition may never run the effect that would stop them.

Providers without support reject named profiles, profile removal and nondefault mount options as incompatible. Their defaults return false for placement and flushing, null for account scope and an unavailable error to the Kotlin control caller. Never fall back to a shared profile after a refusal.
