# Persistence

Use expected revisions for local writes. On conflict reread and reconcile the user's intent against the current value. Keep drafts distinct from confirmed server state. Scope a reversible edit and its Undo to the same item and owner.

After restart read durable state before applying pending feedback. Check a conflicting edit and an interrupted save. Never use a stale screen snapshot to replace a newer record.

Recover [command receipts](../interactions/recovery.md) before offering another attempt on the same target.
