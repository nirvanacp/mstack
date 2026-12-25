# Overview

Use Session.open with generated Bindings. Mount each context once while in use. See [lazy desktop pages](../../website/browser-contexts.md). Collect bounded observations in a lifecycle scope and close observations on exit. Close the session on destruction. Register onSignal and handle SessionSignal.Account context, epoch and verified on the main thread. Dispose the registration.

In Compose key LazyColumn rows by item identity. Keep selection local. Start animated scrolls in a scope with a frame clock. If the starter includes Kit.kt, extend its existing controls. Attach the first ComposeView before opening the session and use DisposeOnViewTreeLifecycleDestroyed to preserve state through mount.

For WebsiteSheet use session.showWebsite(context, sheet) or session.openLink(context, url, sheet). Observe SessionSignal.Website. Await session.showWebsite(context, false) to hide. Cancel the calling coroutine to abandon an open and propagate CancellationException.

For a [keyed feed](../../data/feeds.md), locate the generated query and its projection. Supply the exact published feedKey in the arguments. Observe only the visible window. On a query change close the previous observation and compare the active key before rendering delayed rows. Distinguish an unpublished window from a confirmed empty result.

Give a list behind a bottom bar enough padding to scroll its last row above the bar. When stacking screens, clear focus on the old screen and block touches through the new one. Test the last row and the keyboard after rotation.

Gate playback on both foreground state and current proof. Stop recording and playback in the activity's `onStop`. A paused composition may never run the effect that would stop them. Isolate native image caches by owner and reject late downloads before writing to disk.

Follow [command receipt recovery](../../interactions/recovery.md) for every `perform`. Call the suspending functions `session.lookup(key)` and `session.markReviewed(key)`.
