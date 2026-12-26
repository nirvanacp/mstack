# Page lifecycle

Follow the scaffold's page entry. Call `startAgent` exactly once. Give each feed one owning context. Bind observers to a document generation and retire them on replacement. Cancel timers, listeners and pending reads when the last consumer leaves.

The module's `start(page)` runs at document start, before the host binds. To detect an early element, attach a `MutationObserver` to `page.document` there. Use `page.onDocument` for reads that need the parsed document. It runs again after same-document navigation settles. Once the host binds, `verifyAccount` can run as soon as the account reader has evidence. If you start a read earlier, discard it unless you can tie it to the same document and [verified owner](identity.md).

A same-document route change can replace the list without replacing the document. Compare the active route and query as well as generation before publishing. Invalidate [proof](identity.md) and stop using old rows and file handles even on an in-place address change. [Reconcile interrupted writes](../interactions/recovery.md) before proceeding. Force navigation during a slow read and ensure the old result disappears.

The address can change several seconds before the old controls disappear. Before reading a value, pressing a control or confirming a result, check that the surrounding row or profile identifies the requested item or person.

While offline, refuse website actions immediately. Reloading a hidden page can replace its document with an error page. Leave it intact. When the connection returns, [reload the destination](browser-contexts.md#same-document-moves) if the user still wants it and verify the account again.

## Covered pages

A covered WebView keeps running scripts. Moksha hides its accessibility nodes and can skip drawing after the first paint. After 500 ms without a window redraw, Moksha lets WebView finish a pending frame. Wait for the data or control with a deadline. Animation frames and visibility events may never arrive.

Measure CPU use on a still screen. Hidden animations can run forever. Check `document.getAnimations()` and call `shadowRoot.getAnimations()` on each open shadow root. Pause CSS animations with `animation-play-state: paused` in an adopted stylesheet and scripted animations with `animation.pause()`. When the element reappears, resume only what you paused. The page module gets no signal when the site appears.

When `page.net.supported` is true, use `page.net.block({ types: ["image", "font"], urls: ["https://example.com/media/*"] })` for unused resources. Types are `image`, `media` and `font`. Patterns match the whole URL. WebView throws above 64 patterns, 512 characters per pattern or eight `*` wildcards per pattern. Each call replaces the document's rule. Showing the site suspends it. Clear it with `page.net.block({})`.

Leave sign-in and account pages unrestricted even while loading. Allow images on upload forms that preview or measure local files. Recheck readers, controls and resource rules after same-document moves. Use `page.net.holdMedia(true)` to pause covered audio and video. Lifting the hold does not start playback.

## Detached images

In WebView, `page.net.block({ types: ["image"] })` can leave image loads pending instead of reporting a failure. Each pending image can retain its detached subtree. Watch removed subtrees with a `MutationObserver`. Recheck that the elements are still disconnected before trimming them.

- For incomplete `img` elements, set `loading = "eager"`, remove `srcset` and set `src` to a tiny `data:` image so the load finishes. Clearing `src` alone can leave the load pending.
- For disconnected `video` elements, set `poster` to the same image, remove `src` and call `load()`.

Count nodes after garbage collection during a long scroll. In one Android 11 run with WebView 159, 72 swipes left about 146,000 nodes without cleanup. With cleanup the count peaked near 11,000 and fell to 4,000 after 60 swipes and 6,000 after 72.

Pending images can keep animated placeholders drawing. On the same device an adopted stylesheet that stopped only those animations cut idle page CPU use from 73% to 20% of one core. Leave unrelated animations and security scripts alone.
