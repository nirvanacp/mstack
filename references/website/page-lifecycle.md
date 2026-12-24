# Page lifecycle

Follow the scaffold's page entry. Call `startAgent` exactly once. Give each feed one owning context. Bind observers to a document generation and retire them on replacement. Cancel timers, listeners and pending reads when the last consumer leaves.

The module's `start(page)` runs at document start, before the host binds. To detect an early element, attach a `MutationObserver` to `page.document` there. Use `page.onDocument` for reads that need the parsed document. It runs again after same-document navigation settles. Once the host binds, `verifyAccount` can run as soon as the account reader has evidence. If you start a read earlier, discard it unless you can tie it to the same document and [verified owner](identity.md).

A same-document route change can replace the list without replacing the document. Compare the active route and query as well as generation before publishing. Force navigation during a slow read and ensure the old result disappears.

## Covered pages

A covered WebView keeps running scripts. Moksha hides its accessibility nodes and skips drawing the fully covered page once it has painted.

When `page.net.supported` is true, use `page.net.block({ types: ["image", "font"] })` to skip unneeded resources while covered. Each call replaces the document's rule. `page.net.block({})` clears it. Moksha suspends blocking while showing the site. Use `page.net.holdMedia(true)` to pause covered audio and video. Lifting the hold does not start playback.

Leave sign-in and account pages unrestricted, including while they load behind the applet. Allow images on upload forms that need to preview or measure local files. Recheck these choices on same-document route changes.
