# Feeds

A list publishes stable keys and named fields. A value feed emits one row keyed value with a value field, including for null. Observe [0, 1) and project value. For keyed feeds pass the exact published key in feedKey. Omit that reserved argument for unkeyed feeds.

Keep the visible range bounded. Distinguish an initial unpublished window from a confirmed empty result. Retire old subscriptions before switching queries. Compare identity before applying a revision.

In embedded mode each record must fit with its snapshot or patch fields in 32 KiB of encoded JSON. Splitting a list cannot split a record. Check the largest row in a one-row window. Move long detail fields to a separate query.
