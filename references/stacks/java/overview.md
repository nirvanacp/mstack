# Overview

Open the generated Session.Builder configuration. Deliver futures through whenCompleteAsync on the main executor. Ignore completions after view destruction. Close subscriptions and owned executors on teardown.

Keep the Closeable from session.onSignal. Inspect SessionSignal.Account through getContext(), getEpoch() and getVerified(). Observe SessionSignal.Website for visibility. Use session.showWebsite(context, sheet) or session.openLink(context, url, sheet). Handle session.showWebsite(context, false) asynchronously. To cancel an open cancel its original CompletableFuture, since cancelling a dependent stage leaves it running.

For [multiple sign-ins](../../website/authentication.md#multiple-sign-ins), select the profile on `Session.Builder` before opening the session. Handle `session.accountScope(context)` as a `CompletableFuture<Optional<String>>`. Check that the session and [identity](../../website/authentication.md#identity) are still current before using the result.

For [desktop layouts](../../website/browser-contexts.md#desktop-pages) pass the options to `mount` on the main thread. Await `session.unmount(context)` asynchronously. Use `session.getFiles()` to [pick, offer and release files](../../interactions/files-and-media.md#get-grants).

Follow [command receipt recovery](../../interactions/recovery.md) for every `perform`. Chain the futures from `session.lookup(key)` and `session.markReviewed(key)`. A successful lookup with no receipt returns `Optional.empty()`.

## Page controls

Follow the [placement and playback rules](../../interactions/website-playback.md#page-controls). For WebView autoplay pass `new SiteOptions(true)` to `mount`. `session.place(context, place)` returns a `CompletableFuture<Boolean>`. `session.control(context, name, arguments, codec, decoder)` returns a future of the decoded result. Encode the arguments as a JSON object.
