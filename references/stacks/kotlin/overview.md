# Overview

Use Session.open with generated Bindings. Mount each context once per activity. Collect bounded observations in a lifecycle scope and close observations on exit. Close the session on destruction. Register onSignal and handle SessionSignal.Account context, epoch and verified on the main thread. Dispose the registration.

In Compose key LazyColumn rows by item identity. Keep selection local. Start animated scrolls in a scope with a frame clock. If the starter includes Kit.kt, extend its existing controls. Attach the first ComposeView before opening the session and use DisposeOnViewTreeLifecycleDestroyed to preserve state through mount.

For WebsiteSheet use session.showWebsite(context, sheet) or session.openLink(context, url, sheet). Observe SessionSignal.Website. Await session.showWebsite(context, false) to hide. Cancel the calling coroutine to abandon an open and propagate CancellationException.

For a [keyed feed](../../data/feeds.md), locate the generated query and its projection. Supply the exact published feedKey in the arguments. Observe only the visible window. On a query change close the previous observation and compare the active key before rendering delayed rows. Distinguish an unpublished window from a confirmed empty result.

## Page controls

Check the installed SDK first. The Java session and React Native and Flutter toolkits lack these Kotlin controls, placement options and [profile calls](../../website/authentication.md#multiple-sign-ins).

Declare local playback or navigation in the page module's `controls`. Call `session.control(context, name, arguments, codec, decoder)` with arguments that encode a JSON object. The handler receives the arguments and document and returns JSON or a promise. It skips account checks and the action log. Never use it for writes. Use a [command](../../interactions/commands.md).

Mount with `SiteOptions(autoplay = true)` only when applet controls need to start media without a page gesture. The default is false. Use `session.place(context, place)` with `PagePlace.COVERED` to cover the page, `PICTURE` for applet input or `TOUCH` for direct website input. Commands are refused in `TOUCH`. A false placement result means the requested layout did not take effect. Covering the page does not pause playback.

Providers without support reject named profiles, profile removal and nondefault mount options as incompatible. Their defaults return false for placement and flushing, null for account scope and an unavailable error to the Kotlin control caller. Never fall back to a shared profile after a refusal.
