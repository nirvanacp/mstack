# Confirmation

Show optimistic changes as pending. Reverse them on refusal. On timeout restore the last confirmed display, keep the item blocked, show uncertainty and withhold success and Undo until confirmed. A click, HTTP status or changed count alone cannot establish success. For a send, look for the specific submitted result under the verified owner.

If the live state already matches the requested state, skip `perform` when possible. A page plan that returns `{ satisfied: true }` reports a no-op. If no input was possible, the Android host skips the final evidence read and marks the receipt `cancelled`. The no-op cannot confirm a submission.

Check each supported direction independently. If the site only allows adding an item, offer Add and show the resulting state without promising removal. For a vote, require a fresh server read that ties the selected or unselected state to the exact item. A missing control or value leaves the outcome unknown. If one press changes several settings, compare each value and report unresolved fields separately.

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

Exercise refusal after an optimistic change, a lost answer after dispatch and a late positive result while another item is pending. Follow the timing rules below.

## Timed actions

Label an interruption Cancel only while it can still prevent dispatch. Once dispatched, offer Undo only for a confirmed effect with a verified inverse. Treat the inverse as a fresh guarded action. Derive its deadline from the site's remaining window. Never extend that window for a queued message or a recreated screen. When the [accessible display time](../design/screen-states.md#write-the-recovery-message) exceeds it, keep the explanation readable, disable the expired action and offer a durable recovery route if one exists. Test just before and after expiry, including after sleep.

For a scheduled change show the date, time and zone. Resolve ambiguous or skipped local times with the person and reject past times. Confirm the site's scheduled record with its target and instant. Scheduling proves no delivery. Read the current status again before editing or cancelling. If cancellation and replacement are separate operations, confirm cancellation first and keep the draft if replacement fails. Check a time zone change and a cancellation racing execution.

## Review an attempt

For an unresolved attempt offer Check again and Review separately. Check again reads only. Enable acknowledgement only after the original owner has seen the exact target for that attempt. Loading, empty, unsupported and wrong-item pages leave it locked. Hiding a notice keeps "Not confirmed" reachable on the item. Follow [receipt recovery](recovery.md) before considering a new gesture.
