# Authentication

Use one `accountReader` for a context's commands and private feeds. For example, `accountReader: "account"` selects the page module's `readers.account`. Keep it cheap, synchronous and free of side effects. The page checks every second, every 250 ms while a known owner is missing and before each press.

Return a stable, nonblank name for the current account. Return `false` only on positive evidence of sign-out. That ends proof immediately. For a missing account menu during redraw, return `null`. Moksha tolerates `null`, `undefined` or an exception for three seconds before ending proof. Public feeds can continue after sign-out.

Mount the context and call `verifyAccount`. A failure or false result keeps private screens locked and can be inconclusive. Offer retry or visible sign-in. Check the [resource rules](page-lifecycle.md#covered-pages) before sign-in.

On logout, epoch change, backgrounding or proof loss, cancel private jobs and subscriptions and stop playback. Hide private screens, overlays, notices, accessibility nodes, counts and images immediately. Discard old screens and clear feed caches on every owner change, including the first transition from unknown.

Keep [unresolved submissions](../interactions/recovery.md) with their original owner. Keep guest history separate when loading an account's saved state. Resume under fresh [identity](identity.md) only. Offline users need an explanation and a recovery action.

A different name in the same document triggers a reload. Verify again after it loads. Proving the same owner again keeps the page's rows.

After a [website visit](website-handoff.md), verify who signed in even if the site skipped the expected return address. Discard proof started before an invalidation. Verify only contexts in use. The host needs a visible window and an attached, shown page. A page behind the applet can qualify. Defer checks on detached or unmounted pages until they return.

## Multiple sign-ins

With a supporting Kotlin SDK, keep one browser profile per person. Store 16 random bytes as 32 lowercase hexadecimal digits and reuse that handle in `Session.open(..., profile = handle)`. Never derive it from an account. Call `session.flushProfile()` right after sign-in to request persistence.

A profile can contain several owners. Use `session.accountScope(context)` for a verified storage key. A null result leaves private data locked. Keep preferences and image caches separate by scope. Private launch rows already separate owners within a profile.

Closing a session cancels pending page actions. Before switching profiles or accounts, give a running change a bounded time to finish. If the outcome is unclear, tell the person the site may not have saved the change. Recheck that the destination account still exists before switching.

For removal, persist a pending deletion, close the session and erase applet data for all its scopes. At the next process start, before opening sessions, call `Session.removeProfile(context, configurationHash, moduleHash, handle)`. It removes the site and outside-link profiles, then the saved launch rows. If either profile is busy or WebView lacks profile support, it returns false. Keep the handle blocked until deletion succeeds.
