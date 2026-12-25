# Browser contexts

Map each context to its allowed origins, purpose and lifetime. Mount only what the current task needs. Use separate contexts when two journeys need independent documents. A context name cannot prove an account. Recheck origin, document and owner after redirects and in each context before acting.

## Same-document moves

Give one coordinator control of a shared page. Serialize operations that depend on its current view. Release it between polls and recheck the route and owner when resuming.

Both `openPath` and `session.loadPath(context, path)` take only a root-relative path and optional query. Pass the page's role in reader arguments.

Use `openPath` on a mounted single-page site with an account reader. For Back name the expected previous address, for example `openPath(context, "/items/", back = true)` in Kotlin.

A running action finishes first. Only the latest waiting visit survives. A newer visit, cancellation, document replacement or a move away ends the earlier visit. Cancellation cannot undo a move already made.

True means the account was proved at the address reached. The runtime retries proof for about three seconds while the site settles. A rewrite from `/items/` to `/items/42` counts when the browser identifies the same history entry requested as `/items/`. This exception requires a non-root prefix ending in a slash. The page agent remembers up to 64 history entries for this check. Verify the actual item.

False can mean the site moved without proof. Use `loadPath` only if the destination is still wanted.

Check the result of `loadPath` because a `#` fragment makes it return `false` without throwing or loading anything. True means only that the load started. Wait for the new document and verify again. Compare [full and in-page reads](extraction.md#missing-rows) before choosing a fallback.

## Desktop pages

A site may choose controls by user agent as well as width. Compare phone and desktop layouts. For occasional desktop work, declare a second context with `lazy: true` and give it an opaque foreground view.

Pass `SiteOptions(desktop = DesktopPage())` in Kotlin or `new SiteOptions(false, new DesktopPage())` in Java between the color and error callback in `mount`. The width defaults to 1280 CSS pixels and accepts 960 to 1600. Verify the intended owner on that page.

Only lazy contexts accept `unmount(context)`. It returns false while the site or a link is opening, in front, closing or showing a failure notice. A running action or a visible page in `PICTURE` or `TOUCH` also prevents unmounting. A crashed page can still be covered and unmounted.

Dismiss the visit or notice, wait for any action to finish and [cover the page](../interactions/files-and-media.md#page-controls) before unmounting. The profile and receipts survive. Verify again after remounting.
