# Persistence

Use expected revisions for local writes. On conflict reread and reconcile the user's intent against the current value. Keep drafts distinct from confirmed server state. Scope a reversible edit and its Undo to the same item and owner.

After restart read durable state before applying pending feedback. Check a conflicting edit and an interrupted save. Never use a stale screen snapshot to replace a newer record.

Give each draft its own owner-scoped key. Serialize saves and clear only the submitted revision after confirmation. Keep each JSON value within 32,768 bytes. Track keys explicitly and write an empty state to clear a draft. The client offers get and put only.
