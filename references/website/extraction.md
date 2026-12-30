# Extraction

For lists, check `net.supported` in the page module's `start`. Use `net.tap(["/items"], handler)` to read the site's own fetch and XHR replies. Never replay private requests. Patterns match substrings of the final URL. Check the origin, operation and query before projecting fields. Unsubscribe when done. Missing replies, including bodies over 4 MiB, cannot establish an empty list.

Read encrypted or document-only content only where the site renders it for the verified owner. Keep it in memory and discard it on proof loss.

Start with a bounded container and a small visible range. Prefer stable site IDs and semantic attributes over positions or localized text. Validate field types, normalize whitespace and resolve links only against approved origins. Deduplicate by list entry ID when one resource can appear twice.

Use one route table. Record observed aliases by resource kind and ID. Bind a redirect using evidence before departure and the selected destination's own record. A matching link elsewhere proves nothing. Inspect alternate layouts and require one visible control across all hosts. Record exact parent relationships and verify the meaning of dates and categories on ordinary examples.

Record the exact common parent and measured depth to the item, link and action in the first sanitized example. Check phone and wide layouts, with the player open and closed. Investigate a permanently disabled phone control as a missing host. Inspect every relevant route before concluding an ID is absent. Bind kind, ID and address in one trusted record. Use tagged keys such as (collection, id) and (artist, id). Never rewrite one kind into a string that can name another. Pin a redirect only for the proven pair. A collection needs its own member shelf. Exclude suggestions from removable members.

Keep all aliases in the route table, including empty-state links. Prove the destination by ID and the selected tab even if its path changed. Check ordinary items before filtering by label. Count accepted kinds and rejection reasons without logging values. A release date cannot establish when an item was added.

Coalesce mutation bursts and avoid scanning the full document per event.

With `pierce: true`, a locator visits open shadow roots under the search scope. Each element must match the CSS selector within its own tree. A selector like `item-card button` cannot cross a shadow boundary. Setting `within` to the host also skips its own shadow root. Search from an ancestor and match a unique attribute on the button itself.

In a covered page, read bounded `textContent` when `innerText` is empty. Avoid scrolling the page to read a row.

## Search and filters

Submit once per deliberate choice under its owner and proof. Never use a search address for general recovery. Match parameters using the site's encoding. Require the requested address, selected category and a finished result for that query. Check query-bearing result links and exclude stale rows. Sites can reuse nodes or update the field before the results. Neither node replacement nor the field proves freshness.

For form encoding, decode a raw plus as space and a percent-encoded plus as literal plus exactly once. Check the installed decoder against both. Restrict reads to the selected view. Require every query-bearing link to agree and exclude every row still describing the old query. A reused node with new proven content is valid. Persistent navigation nodes need not change. Wait for selection and settled rows independently on the same reader. A click establishes neither.

Carry the filter on every batch. Try three consecutive searches in one launch and switch through every category. Include two words, "C++", "&" and a non-Latin term.

## Missing rows

A blank page or a marketing page does not tell you whether the list is empty. Check the final route, sign-in state and whether the expected list has finished loading. Require an explicit empty marker or a completed response with zero results for the current query. If a settled list page lacks its required structure, report a changed page and offer [recovery](../design/screen-states.md).

Match empty notices by structure and title separately from detail. Distinguish a content error inside a loaded page from an unfamiliar notice. Neither establishes sign-out. Bound automatic reads, keep other tabs available and offer a fresh load on failure. Show an unfamiliar notice as site text in its permitted scope. A complete document with a notice but no account area or content proves neither guest nor owner. Allow one automatic fresh load within the request budget, then offer Try again. Retry a finished or failed page with a fresh document. For identity recovery use a known account-bearing route. Never wait on the same finished document.

Trace stalled placeholders through extraction, proof, publication, document matching and rendering.

Compare a full load with in-page navigation. Some sites populate a feed or playback queue only on a full load. A site may embed the first rows in the initial document and send no list response. Check the document and subscribe before the first request. If the reader needs a tapped response, try loading a lightweight page on the same site, proving the account and using [openPath](browser-contexts.md#same-document-moves).

Match the response to its own query and resource keys. The current address may describe a different page. Unwrap the payload and distinguish a pending answer from a final one. A cache hit can produce no new response. Keep only [safe rows](../data/caching.md#freshness) for the same verified owner and query. Apply the [field and duplicate rules](../data/ownership.md#decide-before-publishing) before publishing.

Look for an ID in a secondary link such as the list of reactions. Keep IDs as strings. They can contain letters or exceed JavaScript's safe integer range. Converting a rounded number to text cannot recover the ID.

## Live updates

Register `page.net.tapSocket(patterns, handler)` in `start`. Patterns match substrings of the socket URL without its query. The handler receives `open`, `message` and `close` in order per socket. Only incoming messages carry `data`, a string or an ArrayBuffer. Call the returned function to unsubscribe.

WebView skips messages over 4 MiB and can miss updates while a protected field is visible. While a blob is being read, each socket can queue up to 1,024 messages totaling at most 16 MiB. WebView drops copies that exceed either limit and logs one warning until the queue drains. Refresh visible lists on reconnect and after gaps. Keep a separate refresh path for GeckoView, which has no socket tap. The [active browser](../foundations/moksha-settings.md#browser-availability) can change between launches of the same APK.
