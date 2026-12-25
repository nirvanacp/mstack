# Overview

Use Session.open with generated Bindings. Mount each context once per activity. Collect bounded observations in a lifecycle scope and close observations on exit. Close the session on destruction. Register onSignal and handle SessionSignal.Account context, epoch and verified on the main thread. Dispose the registration.

In Compose key LazyColumn rows by item identity. Keep selection local. Start animated scrolls in a scope with a frame clock. If the starter includes Kit.kt, extend its existing controls. Attach the first ComposeView before opening the session and use DisposeOnViewTreeLifecycleDestroyed to preserve state through mount.

The Kotlin starter reads the palette in `onCreate` and closes the session in `onDestroy`. Test which visits and drafts survive activity recreation on rotation, font size and theme changes. If you handle `uiMode` yourself through `android:configChanges`, read `isSystemInDarkTheme()` in composition and update the system bars too.

Enable the applet's Back callback only while it has something to dismiss or pop. Leave root Back to Android. For a custom preview, update the animation in `handleOnBackProgressed`, restore it in `handleOnBackCancelled` and change routes only in `handleOnBackPressed`.

For WebsiteSheet use session.showWebsite(context, sheet) or session.openLink(context, url, sheet). Observe SessionSignal.Website. Await session.showWebsite(context, false) to hide. Cancel the calling coroutine to abandon an open and propagate CancellationException.

For a [keyed feed](../../data/feeds.md), locate the generated query and its projection. Pass the requested key in the query arguments, for example `mapOf("feedKey" to key)`. Compare the active key before rendering delayed rows. For a list that signals completion, check `FeedState.Rows.complete` before treating the first rows as final.
