# Confirmation

Show optimistic changes as pending. Reverse them on refusal. On timeout show uncertainty and withhold success and Undo until confirmed. A click, HTTP status or changed count alone cannot establish success. For a send, look for the specific submitted result under the verified owner.

If the live state already matches the requested state, skip `perform` when possible. A page plan that returns `{ satisfied: true }` reports a no-op. If no input was possible, the Android host skips the final evidence read and marks the receipt `cancelled`. The no-op cannot confirm a submission.

Test both directions of a toggle before offering it. Some sites allow only adding an item. For a vote, require a fresh server read that ties the selected or unselected state to the exact item. A missing control or value leaves the outcome unknown. If one press changes several settings, compare each value and report unresolved fields separately.

For network evidence match the origin, operation and target. Require explicit success in that request's response. When available, compare `sentAt` in wall-clock milliseconds with dispatch or attachment time to exclude earlier requests. Timing alone cannot identify a file. Use `page.net.tap(patterns, handler, { requestBody: true })` only when the request identifies the target. Request text can be absent. Never log or publish it.

A fresh page can still show old state. If it contradicts the receipt, seek independent evidence. A history change can interrupt confirmation after the site acted. Follow [recovery](recovery.md) before another attempt.
