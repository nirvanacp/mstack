# Overview

Open the generated Session.Builder configuration. Deliver futures through whenCompleteAsync on the main executor. Ignore completions after view destruction. Close subscriptions and owned executors on teardown.

Keep the Closeable from session.onSignal. Inspect SessionSignal.Account through getContext(), getEpoch() and getVerified(). Observe SessionSignal.Website for visibility. Use session.showWebsite(context, sheet) or session.openLink(context, url, sheet). Handle session.showWebsite(context, false) asynchronously. To cancel an open cancel its original CompletableFuture, since cancelling a dependent stage leaves it running.

Follow [command receipt recovery](../../interactions/recovery.md) for every `perform`. Chain the futures from `session.lookup(key)` and `session.markReviewed(key)`.
