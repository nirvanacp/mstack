# Extraction

For lists, check `net.supported` in the page module's `start`. Use `net.tap(["/items"], handler)` to read the site's own fetch and XHR replies. Never replay private requests. Patterns match substrings of the final URL. Check the origin, operation and query before projecting fields. Unsubscribe when done. Missing replies, including bodies over 4 MiB, cannot establish an empty list.

Read encrypted or document-only content only where the site renders it for the verified owner. Keep it in memory and discard it on proof loss.

Start with a bounded container and a small visible range. Prefer stable site IDs and semantic attributes over positions or localized text. Validate field types, normalize whitespace and resolve links only against approved origins. Deduplicate by identity before publishing.

Missing required structure is a changed page. A recognized empty marker is an empty result. Keep those outcomes distinct. Coalesce mutation bursts and avoid scanning the full document per event.

With `pierce: true`, a locator visits open shadow roots under the search scope. Each element must match the CSS selector within its own tree. A selector like `item-card button` cannot cross a shadow boundary. Setting `within` to the host also skips its own shadow root. Search from an ancestor and match a unique attribute on the button itself.
