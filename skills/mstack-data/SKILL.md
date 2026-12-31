---
name: mstack-data
description: Design feeds, local state, pagination or cache behavior.
---

# Design feeds, local state, pagination or cache behavior

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

For live lists and edits, [trace one interruption](../mstack-reactive/SKILL.md) and check what can still publish.

1. For saved work check [launch and upgrades](../../references/data/persistence.md). Classify each field by source, visibility and lifetime. Apply [ownership](../../references/data/ownership.md) before choosing the smallest live projection. Keep local edits independent of observed rows.
2. Set a bounded observation window. Decide whether a preview is safe and what invalidates it. Exercise a delayed refresh, an overlapping page and an account switch.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

A field ownership table and freshness checks.

## Consult as needed

- [Installed API and toolkit](../../references/foundations/sdk-discovery.md)
- [ownership](../../references/data/ownership.md)
- [feeds](../../references/data/feeds.md)
- [freshness](../../references/data/caching.md#freshness)
- [caching](../../references/data/caching.md)
- [pagination](../../references/data/pagination.md)
- [persistence](../../references/data/persistence.md)
