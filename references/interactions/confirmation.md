# Confirmation

Show optimistic changes as pending. Reverse them on refusal. On timeout restore the last confirmed display, keep the item blocked, show uncertainty and withhold success and Undo until confirmed. A click, HTTP status or changed count alone cannot establish success. For a send, look for the specific submitted result under the verified owner.

If the live state already matches the requested state, skip `perform` when possible. A page plan that returns `{ satisfied: true }` reports a no-op. If no input was possible, the Android host skips the final evidence read and marks the receipt `cancelled`. The no-op cannot confirm a submission.

Test both directions of a toggle before offering it. Some sites allow only adding an item. For a vote, require a fresh server read that ties the selected or unselected state to the exact item. A missing control or value leaves the outcome unknown. If one press changes several settings, compare each value and report unresolved fields separately.

For network evidence match the origin, operation and target. Require explicit success in that request's response. When available, compare `sentAt` in wall-clock milliseconds with dispatch or attachment time to exclude earlier requests. Timing alone cannot identify a file. Use `page.net.tap(patterns, handler, { requestBody: true })` only when the request identifies the target. Request text can be absent. Never log or publish it.

A fresh page can still show old state. If it contradicts the receipt, seek independent evidence. A history change can interrupt confirmation after the site acted. Follow [recovery](recovery.md) before another attempt.

## Decide the outcome before wiring the button

For each effect fill the evidence columns in the [website map](../../templates/website-map.md). Compare a baseline with the result for the same owner, document or verified successor, target and attempt. Separate what the person requested, what the site accepted and what the applet has verified.

| Effect | Required observation | Insufficient evidence |
| --- | --- | --- |
| Add to a collection | Fresh membership for the item in that exact collection | A checked "In your lists" badge |
| Remove a duplicate | An identified occurrence and a complete authoritative result establishing that occurrence's removal | A missing visible row or a lower total |
| Send or create | A newly assigned result tied to this submission and destination | An identical old comment, a title match, a closed form or a cleared field |
| Change audience | One explicit selected audience before sending and a new record showing that value on the target | A default, omitted value or agreement between unrelated controls |
| Save locally | Read back the intended owner, revision and complete content | Closing the editor or scheduling a write |

Exercise refusal after an optimistic change, a lost answer after dispatch and a late positive result while another item is pending. Only confirmation can offer Undo. Treat Undo as a fresh guarded inverse. If no inverse exists, omit it.

For an unresolved attempt offer Check again and Review separately. Check again reads only. Enable acknowledgement only after the original owner has seen the exact target for that attempt. Loading, empty, unsupported and wrong-item pages leave it locked. Hiding a notice keeps "Not confirmed" reachable on the item. Follow [receipt recovery](recovery.md) before considering a new gesture.
