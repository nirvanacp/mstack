---
name: mstack-adapter
description: Read website state or repair extraction when markup changes.
---

# Read website state or repair extraction when markup changes

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. For a new reader map the observed page through [extraction](../../references/website/extraction.md) and [ownership](../../references/data/ownership.md). For a repair compare a known-good fixture with the failing page. Identify the first missing field and its owning context. Separate a changed selector from a signed-out or pending document.
2. Change the smallest bounded reader. Apply [search and filter checks](../../references/website/extraction.md#search-and-filters) for query changes. Verify [declared feeds](../../references/data/feeds.md) and [pagination](../../references/data/pagination.md) where used. Replace the document during a pending read and replay duplicates and an empty page.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

A field map, extraction limits and fixture outcomes.

## Consult as needed

- [Installed API and toolkit](../../references/foundations/sdk-discovery.md)
- [inspection](../../references/website/inspection.md)
- [shared contexts](../../references/website/browser-contexts.md)
- [page lifecycle](../../references/website/page-lifecycle.md)
- [extraction](../../references/website/extraction.md)
- [feeds](../../references/data/feeds.md)
- [fixtures](../../references/quality/fixtures.md)
