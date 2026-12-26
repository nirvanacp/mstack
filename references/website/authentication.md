# Authentication

Use one `accountReader` for a context's commands and private feeds. For example, `accountReader: "account"` selects the page module's `readers.account`. Keep it cheap, synchronous and free of side effects. The page checks before each granted input and once a second even when idle.

Return a stable, nonblank account name. Return `false` only for a confirmed sign-out. If the site is redrawing the account menu, return `null`.

When a known name disappears, the page checks every 250 ms. It sends no rows and runs no granted steps during this wait. It reports sign-out as soon as it sees `false`. For `null`, `undefined` or an exception, it gives the name three seconds to return before reporting the loss.

Once the page reports a loss, it waits for the host to end proof and acknowledge the report, even if the same name returns sooner. Public feeds can then resume and checks return to once a second. Verify the account again before resuming private work.

Mount the context and call `verifyAccount`. A failure or false result keeps private screens locked and can be inconclusive. Offer retry or visible sign-in. Check the [resource rules](page-lifecycle.md#covered-pages) before sign-in.

On logout, epoch change, backgrounding or proof loss, cancel private jobs and subscriptions and stop playback. Hide private screens, overlays, notices, accessibility nodes, counts and images immediately. Discard old screens and clear feed caches on every owner change, including the first transition from unknown.

Keep [unresolved submissions](../interactions/recovery.md) with their original owner. Keep guest history separate when loading an account's saved state. Resume under fresh [identity](identity.md) only. Offline users need an explanation and a recovery action.

A different name in the same document triggers a reload. Verify again after it loads. Proving the same owner again keeps the page's rows.

After a [website visit](website-handoff.md), verify who signed in even if the site skipped the expected return address. Discard proof started before an invalidation. Verify only contexts in use. The host needs a visible window and an attached, shown page. A page behind the applet can qualify. Defer checks on detached or unmounted pages until they return.

## Multiple sign-ins

With a supporting Kotlin SDK, keep one browser profile per person. Store 16 random bytes as 32 lowercase hexadecimal digits and reuse that handle in `Session.open(..., profile = handle)`. Never derive it from an account. Call `session.flushProfile()` right after sign-in to request persistence.

A profile can contain several owners. Use `session.accountScope(context)` for a verified storage key. A null result leaves private data locked. Keep preferences and image caches separate by scope. Private launch rows already separate owners within a profile.

Closing a session cancels pending page actions. Before switching profiles or accounts, give a running change a bounded time to finish. If the outcome is unclear, tell the person the site may not have saved the change. Recheck that the destination account still exists before switching.

Before closing the outgoing Kotlin session, request `session.flushProfile()` with a bounded wait. Closing the session directly skips the window's normal stop-time flush. A timeout or false result leaves persistence unconfirmed. Keep profiles separate even if saving fails. Test an immediate switch after sign-in, then restart and return to the first profile.

For removal, persist a pending deletion, close the session and erase applet data for all its scopes. At the next process start, before opening sessions, call `Session.removeProfile(context, configurationHash, moduleHash, handle)`. It removes the site and outside-link profiles, then the saved launch rows. If either profile is busy or WebView lacks profile support, it returns false. Keep the handle blocked until deletion succeeds.
