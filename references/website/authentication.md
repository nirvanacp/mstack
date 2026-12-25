# Authentication

Mount the declared context and use the configured account reader. A false or failed verifyAccount leaves the private screen locked. Offer visible sign-in or retry. Check the [resource rules](page-lifecycle.md#covered-pages) before opening sign-in. Wait for the website to close before asking for fresh proof. Distinguish a known signed-out response from an inconclusive check. A refusal alone can have several causes.

Scope jobs and subscriptions to the verified owner. On logout, epoch change, backgrounding or proof loss, cancel that work and stop playback. Hide private screens, overlays, notices, accessibility nodes, counts and images immediately. Discard old screens and clear feed caches on every owner change, including the first transition from unknown.

Keep [unresolved submissions](../interactions/recovery.md) with their original owner. Keep guest history separate when loading an account's saved state. Resume under fresh [identity](identity.md) only. Offline users need an explanation and a recovery action.
