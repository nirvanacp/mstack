# Page lifecycle

Follow the scaffold's page entry. Call `startAgent` exactly once. Give each feed one owning context. Bind observers to a document generation and retire them on replacement. Cancel timers, listeners and pending reads when the last consumer leaves.

A same-document route change can replace the list without replacing the document. Compare the active route and query as well as generation before publishing. Force navigation during a slow read and ensure the old result disappears.

Give one coordinator control of page moves. Keep the latest requested destination and defer moves while a write uses the page. Treat even an in-place address change as a break in [account proof](identity.md). Stop using old rows and file handles. Reconcile an interrupted write before proceeding.

For same-document Back in Kotlin, call `openPath(context, "/items/", back = true)`. A rewrite to `/items/42` counts only if the browser identifies the same history entry originally requested as `/items/`. This exception requires a trailing slash and excludes the root. Check the actual item after the move. On false, use `loadPath` to load the destination afresh.
