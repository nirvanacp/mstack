# Extraction

Start with a bounded container and a small visible range. Prefer stable site IDs and semantic attributes over positions or localized text. Validate field types, normalize whitespace and resolve links only against approved origins. Deduplicate by identity before publishing.

Missing required structure is a changed page. A recognized empty marker is an empty result. Keep those outcomes distinct. Coalesce mutation bursts and avoid scanning the full document per event.

## Missing rows

Inspect the site's own responses during in-page navigation. Unwrap the payload and distinguish a pending answer from a final one. A cache hit can produce no new response. Keep the last rows for the same verified owner and query until fresh evidence replaces them. Merge partial rows by key. A socket message may contain only an item ID and a new count. Update the count and preserve the other fields instead of replacing the full row.

Look for an ID in a secondary link such as the list of reactions. Keep IDs as strings. They can contain letters or exceed JavaScript's safe integer range. Converting a rounded number to text cannot recover the ID.

## Live updates

Register `page.net.tapSocket(patterns, handler)` in `start`. Patterns match substrings of the socket URL without its query. The handler receives `open`, `message` and `close` in order per socket. Only incoming messages carry `data`, a string or an ArrayBuffer. Call the returned function to unsubscribe.

Read visible lists again on reconnect. Messages over 4 MiB are dropped and GeckoView has no socket tap. Keep a separate refresh path.
