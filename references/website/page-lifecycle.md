# Page lifecycle

Follow the scaffold's page entry. Call `startAgent` exactly once. Give each feed one owning context. Bind observers to a document generation and retire them on replacement. Cancel timers, listeners and pending reads when the last consumer leaves.

A same-document route change can replace the list without replacing the document. Compare the active route and query as well as generation before publishing. Force navigation during a slow read and ensure the old result disappears.

A covered page can stop drawing while scripts continue. Use a bounded wait for the required data or control. Avoid waits that depend on animation frames or a visibility change.

To cut network traffic, use `net.block` for unused images, media, fonts or whole-URL globs. A rule replaces the last one for this document, pauses while visible and clears with `{}`. WebView throws above 64 patterns, 512 characters or eight `*` wildcards per pattern. Check that blocking leaves the site's readers and controls usable.

On one Android 11 phone with WebView 159, blocking `image` left loads pending. Chromium kept each pending image and its detached subtree alive. Watch removed subtrees with a `MutationObserver`. For each incomplete `img` that is still disconnected, set `loading = "eager"`, remove `srcset` and set `src` to a tiny `data:` image so the load finishes. Clearing `src` alone did not work. For each disconnected `video`, set `poster` to the same image, remove `src` and call `load()`. Force garbage collection and count nodes after a long scroll. After 72 swipes through a virtualized feed, we counted about 146,000 nodes without cleanup. With cleanup, the count rose and fell between rounds with no steady growth, peaked at about 11,000 and ended at 4,000 after 60 swipes and 6,000 after 72 swipes.

Animated placeholders can keep redrawing the hidden page as long as images stay pending. On the same phone, an adopted stylesheet that stopped only those animations cut idle CPU use by the page process from about 73% to 20% of one core. Page modules get no signal when the website appears, so leave other animations alone. Never interfere with the site's security or anti-abuse scripts.
