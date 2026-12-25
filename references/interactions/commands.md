# Commands

Map the gesture to a declared command, expected state and stable resource key. Use one pending decision per resource across every control. Never take selectors or scripts from page content.

Capture the verified owner and epoch when queuing a write. Recheck both after each wait and cancel on mismatch. Queue the desired state of a toggle, such as "saved", and compare it with the live state before pressing.

Before every `perform`, even a scroll, save the [receipt key](recovery.md). Block another send of the same draft until recovery settles the first. Offer cancellation only while it can prevent the effect.

Return `revision` from the evidence reader as an unsigned 64-bit integer in decimal text, such as `"42"`. Omit signs and leading zeros. Moksha discards invalid revisions, so `actionRevision` gets no answer. If the read fails before dispatch, check the format and retry the read under fresh proof. No write has started. To confirm or reject the command, the revision must advance past `beforeRevision`.

## Pressing a control

Check the site's list data. A reply can contain rows the site has yet to draw. Use the site's reveal control if needed. If the list excludes the row, open the row's own page at once. Wait for that page to load until a time limit expires. Counting attempts can cut the wait short.

An estimated scroll position cannot identify a row. Check the [surrounding row or profile](../website/page-lifecycle.md), including framework state when available. Stop if the control is ambiguous, disabled or obscured.

Use `fill` for ordinary inputs and textareas. Use `type` for a `contenteditable` editor. Check the accepted text and validation messages before submitting. Never replace a full document with a shortened preview.

Each granted step needs the [account reader](../website/authentication.md) to name the owner immediately before input. Recheck origin, generation and revision. Match the recipient, conversation, edited item and attachments. Return `false` from `guard` for a wrong target. If the guard refuses or the reader names another account, the page returns `PRECONDITION_FAILED`. Moksha never retries that result. The app may receive `ownerChanged` if the account switch ends the action first.

If the site is redrawing a control, let the locator report it missing. When the first granted step fails before any input, Moksha can restart the command under the same submission and deadline. Only `NOT_FOUND`, `TARGET_NOT_FOUND`, `NOT_ACTIONABLE`, `DEADLINE` and `INVALID_STEPS` qualify. Keep command planning free of side effects. Never add an applet retry.

Match the exact list entry when a resource occurs twice. A repeated step must recognize a press already made. Return `{ satisfied: true }` only with evidence of the desired state. Compare a later toggle against the last settled value.

For similar comments compare ID, author, time and text. Refuse two matches even if one is first.

- A hidden copy can come first in document order. Before building a locator, narrow the candidates to visible controls with positive width and height. If none is drawn, throw before issuing any input.
- Target the innermost control, including `div[role=button]` for icons. Pair `name` with `role` and `exact` with `text`. An SVG `<title>` contributes to `textContent`, so the visible label alone can fail an exact text match. Read an input's live `value` property separately from its CSS attribute.
- Set `timeoutMs` to wait for a control before the grant. The wait defaults to zero and cannot extend the command deadline. After the grant the control must be ready immediately. Let the step scroll a clipped target or move it clear of a short fixed bar. Avoid `force` to bypass a covering dialog.
- For a synthetic click at a point use `at` with `gesture: "mouse"` or `"tap"`. The default click carries no point. Use `focus` when the editor needs it. A synthetic `longPress` also sends touch events where supported.

Run one menu action at a time per page. Check whether the menu is already open before pressing its toggle. Look outside the dialog for a popup. A late menu can belong to another row. Match the entry's own site IDs to the intended row, including on confirmation. Stop a removal if a required ID is missing. Never supply it from the row. Keep the panel open until the site answers or the wait expires.
