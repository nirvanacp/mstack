# Overview

Open the generated Session.Builder configuration. Deliver futures through whenCompleteAsync on the main executor. Ignore completions after view destruction. Close subscriptions and owned executors on teardown.

Keep the Closeable from session.onSignal. Inspect SessionSignal.Account through getContext(), getEpoch() and getVerified(). Observe SessionSignal.Website for visibility. Use session.showWebsite(context, sheet) or session.openLink(context, url, sheet). Handle session.showWebsite(context, false) asynchronously. To cancel an open cancel its original CompletableFuture, since cancelling a dependent stage leaves it running.

For [multiple sign-ins](../../website/authentication.md#multiple-sign-ins), select the profile on `Session.Builder` before opening the session. Handle `session.accountScope(context)` as a `CompletableFuture<Optional<String>>`. Check that the session and [identity](../../website/authentication.md#identity) are still current before using the result.

For [desktop layouts](../../website/browser-contexts.md#desktop-pages) pass the options to `mount` on the main thread. Await `session.unmount(context)` asynchronously. Use `session.getFiles()` to [pick, offer and release files](../../interactions/files-and-media.md#get-grants).

Follow [command receipt recovery](../../interactions/recovery.md) for every `perform`. Chain the futures from `session.lookup(key)` and `session.markReviewed(key)`. A successful lookup with no receipt returns `Optional.empty()`.

## Replaceable reads

Check for `computer.nirvana.moksha.javasdk.LatestRead` in the [installed API](../../foundations/sdk-discovery.md). Use one instance per independent stream of disposable reads. For example, a person can tap several tabs before the first page starts. Update the selected tab locally and give each visit a distinct identity, even when returning to the first tab.

```java
private final LatestRead<Boolean> pages = new LatestRead<>();

void request(String path, long visit) {
    pages.submit(0, () -> current(visit),
        () -> session.loadPath("main", path),
        (accepted, failure) -> {
            if (failure != null || !Boolean.TRUE.equals(accepted)) showRetry(visit);
            else checkPageAndOwner(path, visit);
        });
}
```

Call the helper on the main thread. The first argument is a quiet period in milliseconds. Even at zero, the start and completion run on later turns. Keep the eligibility check fast and free of side effects. It should check the active screen, session, owner and request. Return the original future so the helper can cancel it. A successful start still needs destination and account checks.

Call `pages.withdraw()` on Back, a local tab or lost eligibility. Close the reader when its owner ends. Replacement suppresses late successes and errors. It cannot reverse a move the browser accepted or release an existing feed subscription. Close that subscription separately. Keep sends, account changes and visits that mark messages read outside this helper.

## Page controls

Follow the [placement and playback rules](../../interactions/website-playback.md#page-controls). For WebView autoplay pass `new SiteOptions(true)` to `mount`. `session.place(context, place)` returns a `CompletableFuture<Boolean>`. `session.control(context, name, arguments, codec, decoder)` returns a future of the decoded result. Encode the arguments as a JSON object.
