# Browser contexts

Map each context to its allowed origins, purpose and lifetime. Mount only what the current task needs. Use separate contexts when two journeys need independent documents. A context name cannot prove an account. Recheck origin, document and owner after redirects and in each context before acting.

## Choosing a document

1. If authorized rows already answer the gesture, display them and restore local position. Avoid moving a page solely because a tab became visible.
2. If the gesture needs a live control, reuse the matching document. Coordinate navigation and the action together. Recheck proof at the destination.
3. If two activities must remain live independently, such as browsing and playback, budget a separate lazy context. Route each event by context and retire inactive pages when safe.
4. For speculative work require a safe start URL and destination, idle capacity and a measured benefit. Exclude anything that can mark content seen, change history unexpectedly, submit a form or open a prompt. Skip speculation when uncertain. See the [Kotlin preview contract](../stacks/kotlin/reactive.md#optional-preview).

## Same-document moves

Give one coordinator control of a shared page. Serialize operations that depend on its current view. Release it between polls and recheck the route and owner when resuming.

Both `openPath` and `session.loadPath(context, path)` take only a root-relative path and optional query. Pass the page's role in reader arguments.

Use `openPath` on a mounted single-page site with an account reader. For Back name the expected previous address, for example `openPath(context, "/items/", back = true)` in Kotlin.

A running action finishes first. Only the latest waiting visit survives. A newer visit, cancellation, document replacement or a move away ends the earlier visit. Cancellation cannot undo a move already made.

True indicates proof at the address reached. Verify the actual destination and item after redirects.

False can mean the site moved without proof. Use `loadPath` only if the destination is still wanted.

Check the result of `loadPath` because a `#` fragment makes it return `false` without throwing or loading anything. True means only that the load started. Wait for the new document and verify again. Compare [full and in-page reads](extraction.md#missing-rows) before choosing a fallback.

## Desktop pages

A site may choose controls by user agent as well as width. Compare phone and desktop layouts. For occasional desktop work, declare a second context with `lazy: true` and give it an opaque foreground view.

Pass `SiteOptions(desktop = DesktopPage())` in Kotlin or `new SiteOptions(false, new DesktopPage())` in Java between the color and error callback in `mount`. The width defaults to 1280 CSS pixels and accepts 960 to 1600. Verify the intended owner on that page.

Only lazy contexts accept `unmount(context)`. It returns false while the site or a link is opening, in front, closing or showing a failure notice. A running action or a visible page in `PICTURE` or `TOUCH` also prevents unmounting. A crashed page can still be covered and unmounted.

Dismiss the visit or notice, wait for any action to finish and [cover the page](../interactions/website-playback.md#page-controls) before unmounting. The profile and receipts survive. Verify again after remounting.
