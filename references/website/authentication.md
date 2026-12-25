# Authentication

Mount the declared context and use the configured account reader. A false or failed verifyAccount leaves the private screen locked. Offer visible sign-in or retry.

After the website sheet closes, require fresh proof only for contexts in use. The host checks that the window is visible and the page is attached and shown. Never wait or poll for proof from a hidden or unmounted page. Verify it when it appears again.

On logout, changed epoch, backgrounding or proof loss clear private UI, pending work, derived counts and images. Stop old subscriptions. Resume under fresh [identity](identity.md) only. Offline users need an explanation and a recovery action.

Close the previous owner's screens before opening another owner's screens. Discard proof started before any invalidation, even if the address stayed the same. After a [website visit](website-handoff.md), check who signed in even if the site skipped the expected return address.

## Multiple sign-ins

With a supporting Kotlin SDK, keep one browser profile per person. Store 16 random bytes as 32 lowercase hexadecimal digits and reuse that handle in `Session.open(..., profile = handle)`. Never derive it from an account. Call `session.flushProfile()` right after sign-in to request persistence.

A profile can contain several owners. Use `session.accountScope(context)` for a verified storage key. A null result leaves private data locked. Keep preferences and image caches separate by scope. Private launch rows already separate owners within a profile.

Closing a session cancels pending page actions. Before switching profiles or accounts, give a running change a bounded time to finish. If the outcome is unclear, tell the person the site may not have saved the change. Recheck that the destination account still exists before switching.

For removal, persist a pending deletion, close the session and erase applet data for all its scopes. At the next process start, before opening sessions, call `Session.removeProfile(context, configurationHash, moduleHash, handle)`. Keep the handle blocked until deletion succeeds.
