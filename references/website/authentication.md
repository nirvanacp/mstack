# Authentication

Use one `accountReader` for a context's commands and private feeds. For example, `accountReader: "account"` selects the page module's `readers.account`. Keep it cheap, synchronous and free of side effects.

Return a stable, nonblank account name. Return `false` only for a confirmed sign-out. If the site is redrawing the account menu, return `null`.

Mount the context and call `verifyAccount`. A failure or false result keeps private screens locked and can be inconclusive. While reconnecting show a neutral shell. Only a positive guest signal warrants a signed-out message. On timeout offer a fresh check at a known account page. Verify the reader on each route, including the current profile where its navigation link may disappear. Check the [resource rules](page-lifecycle.md#covered-pages) before sign-in.

On logout, epoch change or proof loss cancel private jobs and subscriptions and stop private playback. On backgrounding suspend private work and apply the [sound policy](../interactions/playback.md#sound-policy). Hide private screens, overlays, notices, accessibility nodes, counts and images immediately. Discard old screens and clear feed caches on every owner change, including the first transition from unknown.

In Kotlin, `SessionSignal.Account` reports context, epoch and verified status. It supplies neither a guest reason nor a document ID. Maintain a generation for each context. Invalidate it before replacing a document or session. Tag observations and pending work at their source. A late positive answer cannot unlock a new generation. If a withdrawal cannot be attributed, cover first and verify again. To distinguish a guest, read an explicit signed-out marker on the current settled page through a declared public feed. Publish only the status. Without that evidence stay unconfirmed.

## What the person sees

| Event | Immediate response | Next step |
| --- | --- | --- |
| Previously signed in, proof pending | Keep the Home frame with neutral placeholders. Allow harmless local navigation. Show protected controls as waiting. | Check a known account page. Never request private routes to discover the owner. |
| Positive guest signal | Cover on the first signal. Debounce only reload and final sign-out handling. | Offer mobile sign-in. Treat guest status separately even if public rows remain. |
| Empty or failed check | Lock personal content before retry. Say the account could not be confirmed. | For an inconclusive read retry once after 500 ms within the [original budget](../design/screen-states.md#request-deadlines). Offer a manual check and resume eligible reads on reconnect or foreground. Preserve the chosen profile or add-account goal. |
| Confirmed sign-in | Use the [observed return path](website-handoff.md#site-visits) to close automatically where supported. Otherwise leave Close available. | Reverify after return. Open native Home by default or the requested authorized destination without an extra welcome step. |
| Same verified owner, native page move only | Keep the name, menu and permitted outgoing rows. | Avoid site navigation and renewed proof solely for a tab change. |

Bind withdrawals to the source document before applying them. An old delayed signal cannot retire a different document. A wrong page ends waiting choices before another check and retires its accepted owner. Rebuild subscriptions and setup on fresh matching evidence, even when returning to the same address.

On the first denial invalidate that document's identity and pending replies, even before adopting the first owner. On a wrong route cancel queued choices and private setup. Keep invalidations tied to their document across subscription changes. A wider observation window cannot adopt a changed address as its baseline. Resume only on fresh matching evidence. A timer or dismissed alert cannot restore access.

Replace private UI immediately with a separate static body. Release recorded layers and covered private pages without an exit fade. Keep Back out of hidden history. Send touch cancellation to active Android targets, finish the input connection and reset partial pulls. End touches, long presses, predictive Back and keyboard input. Drop queued clicks. Change an input generation on proof loss or a change of foreground page or overlay. Compare it, the owner, proof and target at press and commit, even after a quick return. Check inside each row action and on delayed keyboard, window, handoff and site callbacks.

Apply the same check to children, Back previews, paused frames, selected text and Undo. Keep the public shell and scroll position. Remove [personal fields](../data/ownership.md) even from public rows. Derive status and destination from the same proof. After confirmed sign-in return to the planned native destination. Bound retries, back off and offer a way to continue.

Keep [unresolved submissions](../interactions/recovery.md) with their original owner. Keep guest history separate when loading an account's saved state. Resume under fresh [identity](authentication.md#identity) only. Offline users need an explanation and a recovery action.

A different name in the same document triggers a reload. Verify again after it loads. A native transition within uninterrupted proof need not move the website. Never carry proof across a document change.

After a [website visit](website-handoff.md), verify who signed in even if the site skipped the expected return address. Discard proof started before an invalidation. Verify only contexts in use. The host needs a visible window and an attached, shown page. A page behind the applet can qualify. Defer checks on detached or unmounted pages until they return.

## Proof across contexts

Declare a command or private feed with an `accountReader` in each context that needs proof. Opening a website locks that context. Another page in the same profile can still describe the previous owner. Hide shared private UI before a possible switch. Refresh affected documents and wait for evidence that the new pages loaded. Require fresh, matching `accountScope` results before combining their data. Keep the data separate on failure, a Kotlin null or an empty Java Optional. Compare scopes only within one profile.

## Multiple sign-ins

Check the [installed SDK](../foundations/sdk-discovery.md) for profile support. Keep one browser profile per person. Generate 16 random bytes once per profile and store the handle as 32 lowercase hexadecimal digits. Never derive it from an account.

Reuse the handle in Kotlin with `Session.open(..., profile = handle)`. In Java call `builder.profile(handle)` before `builder.open(...)`. If the provider refuses the profile, keep the account locked. Retrying without the handle would open the default profile. Call `session.flushProfile()` after sign-in to request persistence.

A profile can contain several owners. Use `session.accountScope(context)` for a verified storage key. Keep private data locked on failure, on `null` in Kotlin or when the Java future returns `Optional.empty()`. Keep preferences and image caches separate by scope. Private launch rows already separate owners within a profile.

Closing a session cancels pending page actions. Before switching profiles or accounts, give a running change a bounded time to finish. If the outcome is unclear, tell the person the site may not have saved the change. Recheck that the destination account still exists before switching. Invalidate pending reads and close the old session. Discard late callbacks from that session even if the person has switched back to the same profile.

Before closing the outgoing session, request `session.flushProfile()` with a bounded wait. Closing the session directly skips the window's normal stop-time flush. A timeout or false result leaves persistence unconfirmed. Keep profiles separate even if saving fails. Test an immediate switch after sign-in, then restart and return to the first profile.

Only the Kotlin SDK exposes profile removal. Forgetting a handle leaves the browser data on the device. Follow [sign-in and removal](../data/persistence.md#sign-in-and-removal). For Kotlin offer an explicit removal step at process start before opening any session. Only after fresh confirmation and a verified deletion record in that process call `Session.removeProfile(context, configurationHash, moduleHash, handle)`. It removes WebView site and outside-link profiles, any used GeckoView session context and the saved launch rows for both engines. Removing a used GeckoView profile requires a compatible, trusted Moksha installation. Removal returns false if a required engine cannot start, either profile is busy or WebView lacks profile support. Keep the handle blocked until deletion succeeds.

## Identity

Track the context, account epoch, document generation and verified owner separately. On website document replacement invalidate both accepted and pending proof. A native route change alone leaves proof intact. Hide private fields immediately. Wait for the intended document and route before reading identity. A route can change within one generation.

Apply proof only if generation and document still match. Recheck the owner and epoch before every delayed result. Treat a matching cookie or an earlier successful check as insufficient. Test an old proof resolving after replacement with the same account name.

If a command navigates, limit any exception to the loading cover to that submission, expected destination and a short deadline. End it on mismatch or completion. Never let it expose private data without proof.
