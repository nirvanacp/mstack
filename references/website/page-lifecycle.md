# Page lifecycle

Follow the scaffold's page entry. Call `startAgent` exactly once. Give each feed one owning context. Bind observers to a document generation and retire them on replacement. Cancel timers, listeners and pending reads when the last consumer leaves.

A same-document route change can replace the list without replacing the document. Compare the active route and query as well as generation before publishing. Force navigation during a slow read and ensure the old result disappears.
