# Caching

Default to memory. For public startup rows use a dedicated feed, public cache on declaration and query, public ownerScope and a launchFields allowlist of safe scalar fields. Exclude private filters, action state and sensitive keys. For mixed views project a boolean launchWhen field that is true only for public rows.

Observe from zero. A saved prefix contains at most 32 rows. Only a live window covering the requested prefix from zero can refresh storage. Disable effects until live. Public previews expire at 24 hours. Reboot invalidates saved previews.

For private caching require encryption, private cache, account scope, a declared accountReader and fresh verification after mount. Require age strictly below 72 hours. Reject clock rollback and reverify after clock or screen changes. If any guarantee is unavailable use memory only. Exercise a delayed second launch and an account switch.

When trimming a cache or an adapter's list of open threads to meet a size limit, evict only entries outside the current view.

To trim a file cache by age, read each file's `lastModified()` once and sort by those values. If another task touches a file, reading its timestamp inside the comparator can abort the sort with "Comparison method violates its general contract!"
