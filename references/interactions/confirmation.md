# Confirmation

Decide what observation would distinguish success from a stale optimistic view. For a vote look for the selected state on the intended item under the verified account. For a send look for the specific submitted result. A click, HTTP response or changed aggregate count alone cannot establish success. A missing control can mean the page changed.

A page fetched after a write can still show the previous state. If it contradicts the receipt, seek independent evidence before acting again.

Show optimistic changes as pending. For network evidence match the exact origin, operation and target, and require a send time at or after dispatch. Ignore similar requests and late replies to earlier attempts. If needed, opt into `requestBody` only to match the target. Never log or publish it.

Apply a confirmed receipt once. Mark it reviewed only after applying the effect or explicit acknowledgement. On definite rejection revert optimistic state and retain the draft. Route missing evidence to [recovery](recovery.md).
