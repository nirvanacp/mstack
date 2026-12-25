# Confirmation

Decide what observation would distinguish success from a stale optimistic view. For a vote look for the selected state on the intended item under the verified account. For a send look for the specific submitted result. A click, HTTP response or changed aggregate count alone cannot establish success. A missing control can mean the page changed.

A page fetched after a write can still show the previous state. If it contradicts the receipt, seek independent evidence before acting again.

Show optimistic changes as pending. Match the exact origin, operation and target, then require explicit success in that request's response. Check the send time against dispatch to exclude late replies to earlier attempts. Opt into `requestBody` only if needed to identify the target. Never log or publish it.

Apply a confirmed receipt once. Mark it reviewed only after applying the effect or explicit acknowledgement. On definite rejection revert optimistic state and retain the draft. Route missing evidence to [recovery](recovery.md).

A history change can invalidate proof after the site acted. Keep the submission pending until the outcome is known.

Before offering a toggle, test both directions against the server. A site may support only adding an item. Confirm each change with a fresh server read that explicitly ties an on or off value to the intended item. A missing value or another item's state leaves the outcome unknown.
