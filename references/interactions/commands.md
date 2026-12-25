# Commands

Map the gesture to a declared command, expected state and stable resource key. Use one pending decision per resource across every control. Never take selectors or scripts from page content.

Capture the verified owner and epoch when queuing a write. Recheck both after each wait and cancel on mismatch. Queue the desired state of a toggle, such as "saved", and compare it with the live state before pressing.

Give each gesture a new submission. Save its [receipt key](recovery.md) before dispatch. Block another send of the same draft until recovery settles the first. Offer cancellation only while it can prevent the effect.

A reply can contain rows the site has yet to render. Use the site's reveal control if needed. An estimated scroll position cannot identify a row. Check the nearest associated item data, including framework state when available. Stop if the control is ambiguous, disabled or obscured.

Use `fill` for ordinary inputs and textareas. Use `type` for a `contenteditable` editor. Check the accepted text and validation messages before submitting. Never replace a full document with a shortened preview.

Immediately before pressing, recheck the origin, generation, owner and expected revision. Match the recipient, conversation, edited item and attachments to the gesture.
Match the exact list entry when a resource occurs twice. A repeated step must recognize a press already made. Return `{ satisfied: true }` only with evidence of the desired state. Compare a later toggle against the last settled value.

Run one menu action at a time per page. A late menu can belong to another row, so match the entry's site IDs to the intended row before pressing it. For removal, stop if the entry's own data lacks a required ID. Never supply it from the row.
