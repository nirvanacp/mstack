# Feeds

A list publishes stable keys and named fields. A value feed emits one row keyed value with a value field, including for null. Observe [0, 1) and project value. For keyed feeds pass the exact published key in feedKey. Omit that reserved argument for unkeyed feeds.

Keep the visible range bounded. Distinguish an initial unpublished window from a confirmed empty result. Retire old subscriptions before switching queries. Compare identity before applying a revision.

Budget UTF-8 JSON separately for publication and delivery. The page SDK trims a list to 200,000 bytes and warns in the console when it drops a record over 48,000 bytes. Leave room for metadata inside each 32,768-byte snapshot or patch. Close idle streams before reaching 32 live subscriptions.

For larger lists, give each part a version, index and part count. Swap in a complete matching set together. During reload keep only [safe, inactive rows](freshness.md). Merge partial profiles by owner ID so missing startup fields preserve known values while explicit clears take effect.
