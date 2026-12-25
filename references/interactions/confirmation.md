# Confirmation

Decide what observation would distinguish success from a stale optimistic view. For a vote look for the selected state on the intended item under the verified account. For a send look for the specific submitted result. A click, HTTP response or changed aggregate count alone cannot establish success.

Apply a confirmed receipt once. Mark it reviewed only after applying the effect or explicit acknowledgement. On definite rejection revert optimistic state and retain the draft. Route missing evidence to [recovery](recovery.md).

A command returning `{ satisfied: true }` reports an observed no-op. It cannot confirm a submission. If a press changes several settings, compare each returned value with the requested value and report unresolved fields separately.

Use `page.net.tap(patterns, handler, { requestBody: true })` only when the request identifies the target. The optional `requestBody` is private. Never log or publish it. For uploads, use `sentAt` when available, in wall-clock milliseconds, to exclude requests sent before attachment. Timing alone cannot identify a file. Require matching evidence in the site's answer.
