# Page lifecycle

Follow the scaffold's page entry. Call `startAgent` exactly once. Give each feed one owning context. Bind observers to a document generation and retire them on replacement. Cancel timers, listeners and pending reads when the last consumer leaves.

A same-document route change can replace the list without replacing the document. Compare the active route and query as well as generation before publishing. Force navigation during a slow read and ensure the old result disappears.

A covered page can stop drawing while scripts continue. Use a bounded wait for the required data or control. Avoid waits that depend on animation frames or a visibility change.

To cut network traffic, use `net.block` for unused images, media, fonts or whole-URL globs. A rule replaces the last one for this document, pauses while visible and clears with `{}`. WebView throws above 64 patterns, 512 characters or eight `*` wildcards per pattern. Check that blocking leaves the site's readers and controls usable.
