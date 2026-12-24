# Authentication

Mount the declared context and use the configured account reader. A false or failed verifyAccount leaves the private screen locked. Offer visible sign-in or retry. Check the [resource rules](page-lifecycle.md#covered-pages) before opening sign-in. Wait for the website to close before asking for fresh proof. Distinguish a known signed-out response from an inconclusive check. A refusal alone can have several causes.

On logout, epoch change, backgrounding or proof loss, hide private screens, overlays and accessibility nodes immediately. Stop old subscriptions and cancel queued work. Clear derived counts and images. On account change, discard the previous owner's screens and in-memory caches.

Keep [unresolved submissions](../interactions/recovery.md) with their original owner. Keep guest history separate when loading a new account's saved state. Resume under fresh [identity](identity.md) only. Offline users need an explanation and a recovery action.
