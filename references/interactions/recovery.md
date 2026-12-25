# Command receipts and recovery

A command that scrolls a list or opens a page through `perform` counts just like a send. The host allows 4,096 unreviewed receipts across all states per applet, profile and account. At the limit it refuses new grants. You can still review receipts to free space. Across all accounts and contexts, the host also limits each applet to 64 dispatched receipts and 256 dispatched or uncertain receipts combined. Android reports grant failures at these limits as `serviceFailure`.

1. Before `perform`, save the full key in durable storage for that owner. Keep `context`, `command`, `target`, `submissionId`, `attemptId` and `beforeRevision`. Give each new action fresh IDs.
2. Recover outstanding entries as soon as each context opens and the original account is verified. Do this after a lost reply too. Never wait for a conflict. For entries already reviewed locally, retry `markReviewed(key)`. Otherwise call `lookup(key)`. Process one entry at a time. A fresh submission refused before grant has no receipt. If lookup succeeds with a null receipt and the action is no longer in flight, remove that entry and continue. Keep failed lookups for later.
3. Apply a [confirmed result](confirmation.md) once or handle rejection or cancellation. Record that review is complete before calling `markReviewed(key)` under the same proof. Remove the entry after success. If the reply is lost, repeat that exact review call. Lookup on a consumed key returns `conflict`.

A `dispatched` or `uncertain` receipt blocks a new submission for the same command and target with `conflict`. Wait for a dispatched action to settle. The host refuses review while it is dispatched. After process death the host treats an interrupted dispatch as uncertain on the next receipt request.

For an uncertain write, check the website independently. If the outcome is still unclear, preserve the draft and show the user what may have happened. Wait for acknowledgement before marking it reviewed. Review releases the target without sending anything. Never replay the write automatically. A second toggle can undo the first and a second send can duplicate it.

After a conflict, check the earlier result before proceeding with the new gesture. Once you review the old receipt, a harmless scroll can proceed if still needed. A message may already have arrived. Fresh IDs prevent the host from recognizing a duplicate, so explain any uncertainty and require a new decision before sending again.
