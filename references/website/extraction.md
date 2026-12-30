# Extraction

For lists, check `net.supported` in the page module's `start`. Use `net.tap(["/items"], handler)` to read the site's own fetch and XHR replies. Never replay private requests. Patterns match substrings of the final URL. Check the origin, operation and query before projecting fields. Unsubscribe when done. Missing replies, including bodies over 4 MiB, cannot establish an empty list.

Read encrypted or document-only content only where the site renders it for the verified owner. Keep it in memory and discard it on proof loss.

Start with a bounded container and a small visible range. Prefer stable site IDs and semantic attributes over positions or localized text. Validate field types, normalize whitespace and resolve links only against approved origins. Deduplicate by list entry ID when one resource can appear twice.

Use one route table. Record observed aliases by resource kind and ID. Bind a redirect using evidence before departure and the selected destination's own record. A matching link elsewhere proves nothing. Inspect alternate layouts and require one visible control across all hosts. Record exact parent relationships and verify the meaning of dates and categories on ordinary examples.

Coalesce mutation bursts and avoid scanning the full document per event.

With `pierce: true`, a locator visits open shadow roots under the search scope. Each element must match the CSS selector within its own tree. A selector like `item-card button` cannot cross a shadow boundary. Setting `within` to the host also skips its own shadow root. Search from an ancestor and match a unique attribute on the button itself.

In a covered page, read bounded `textContent` when `innerText` is empty. Avoid scrolling the page to read a row.

## Search and filters

Submit once per deliberate choice under its owner and proof. Never use a search address for general recovery. Match parameters using the site's encoding. Require the requested address, selected category and a finished result for that query. Check query-bearing result links and exclude stale rows. Sites can reuse nodes or update the field before the results. Neither node replacement nor the field proves freshness.

Carry the filter on every batch. Try three consecutive searches in one launch and switch through every category. Include two words, "C++", "&" and a non-Latin term.

## Missing rows

A blank page or a marketing page does not tell you whether the list is empty. Check the final route, sign-in state and whether the expected list has finished loading. Require an explicit empty marker or a completed response with zero results for the current query. If a settled list page lacks its required structure, report a changed page and offer [recovery](../design/screen-states.md).

Match empty notices by structure and title separately from detail. Distinguish a content error inside a loaded page from an unfamiliar notice. Neither establishes sign-out. Bound automatic reads, keep other tabs available and offer a fresh load on failure. Trace stalled placeholders through extraction, proof, publication, document matching and rendering.

Compare a full load with in-page navigation. Some sites populate a feed or playback queue only on a full load. A site may embed the first rows in the initial document and send no list response. Check the document and subscribe before the first request. If the reader needs a tapped response, try loading a lightweight page on the same site, proving the account and using [openPath](browser-contexts.md#same-document-moves).

Match the response to its own query and resource keys. The current address may describe a different page. Unwrap the payload and distinguish a pending answer from a final one. A cache hit can produce no new response. Keep only [safe rows](../data/freshness.md) for the same verified owner and query. For the same owner and document preserve omitted display fields and apply explicit clears and zeros. Resolve all copies together regardless of order. Never infer permission from omissions or conflicts. Keep one current access and relationship record per subject within the verified scope. Children consult it live. A denial clears open viewers and stops media immediately.

Look for an ID in a secondary link such as the list of reactions. Keep IDs as strings. They can contain letters or exceed JavaScript's safe integer range. Converting a rounded number to text cannot recover the ID.

## Live updates

Register `page.net.tapSocket(patterns, handler)` in `start`. Patterns match substrings of the socket URL without its query. The handler receives `open`, `message` and `close` in order per socket. Only incoming messages carry `data`, a string or an ArrayBuffer. Call the returned function to unsubscribe.

WebView skips messages over 4 MiB and can miss updates while a protected field is visible. While a blob is being read, each socket can queue up to 1,024 messages totaling at most 16 MiB. WebView drops copies that exceed either limit and logs one warning until the queue drains. Refresh visible lists on reconnect and after gaps. Keep a separate refresh path for GeckoView, which has no socket tap. The [active browser](../foundations/moksha-settings.md#browser-availability) can change between launches of the same APK.
