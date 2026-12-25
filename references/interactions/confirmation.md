# Confirmation

Decide what observation would distinguish success from a stale optimistic view. For a vote look for the selected state on the intended item under the verified account. For a send look for the specific submitted result. A click, HTTP response or changed aggregate count alone cannot establish success.

Apply a confirmed receipt once. Mark it reviewed only after applying the effect or explicit acknowledgement. On definite rejection revert optimistic state and retain the draft. Route missing evidence to [recovery](recovery.md).

When using network evidence, match the request to the intended operation and target, then require explicit success in its own response. A history change can invalidate proof after the site acted. Keep the submission pending through [recovery](recovery.md) until the outcome is known. Never show an uncertain change as complete.

Before offering a toggle, test both directions against the server. A site may support only adding an item. Confirm each change with a fresh server read that explicitly ties an on or off value to the intended item. A missing value or another item's state leaves the outcome unknown.
