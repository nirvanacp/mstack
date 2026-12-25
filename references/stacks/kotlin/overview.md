# Overview

Use Session.open with generated Bindings. Mount each context once per activity. Collect bounded observations in a lifecycle scope and close observations on exit. Close the session on destruction. Register onSignal and handle SessionSignal.Account context, epoch and verified on the main thread. Dispose the registration.

In Compose key LazyColumn rows by item identity. Keep selection local. Start animated scrolls in a scope with a frame clock. If the starter includes Kit.kt, extend its existing controls. Attach the first ComposeView before opening the session and use DisposeOnViewTreeLifecycleDestroyed to preserve state through mount.

The Kotlin starter reads the palette in `onCreate` and closes the session in `onDestroy`. Test which visits and drafts survive activity recreation on rotation, font size and theme changes. If you handle `uiMode` yourself through `android:configChanges`, read `isSystemInDarkTheme()` in composition and update the system bars too.

Enable the applet's Back callback only while it has something to dismiss or pop. Leave root Back to Android. For a custom preview, update the animation in `handleOnBackProgressed`, restore it in `handleOnBackCancelled` and change routes only in `handleOnBackPressed`.

For WebsiteSheet use session.showWebsite(context, sheet) or session.openLink(context, url, sheet). Observe SessionSignal.Website. Await session.showWebsite(context, false) to hide. Cancel the calling coroutine to abandon an open and propagate CancellationException.

For a [keyed feed](../../data/feeds.md), locate the generated query and its projection. Pass the requested key in the query arguments, for example `mapOf("feedKey" to key)`. Compare the active key before rendering delayed rows. For a list that signals completion, check `FeedState.Rows.complete` before treating the first rows as final.

## Page controls

Check the installed SDK first. The Java session and React Native and Flutter toolkits lack these Kotlin controls, placement options and [profile calls](../../website/authentication.md#multiple-sign-ins).

Declare only local playback operations in the page module's `controls`. Call `session.control(context, name, arguments, codec, decoder)` with arguments that encode a JSON object. The handler receives the arguments and document and returns JSON or a promise. It skips account checks and the action log. Use [browser navigation](../../website/browser-contexts.md) to move and a [command](../../interactions/commands.md) to write.

Mount with `SiteOptions(autoplay = true)` only when applet controls need to start media without a page gesture. The default is false. Use `session.place(context, place)` with `PagePlace.COVERED` to cover the page, `PICTURE` for applet input or `TOUCH` for direct website input. Commands are refused in `TOUCH`. A false placement result means the requested layout did not take effect. Covering the page does not pause playback.

Providers without support reject named profiles, profile removal and nondefault mount options as incompatible. Their defaults return false for placement and flushing, null for account scope and an unavailable error to the Kotlin control caller. Never fall back to a shared profile after a refusal.
