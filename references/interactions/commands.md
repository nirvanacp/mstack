# Commands

Map the gesture to a declared command, expected state and stable resource key. Use one pending decision per resource across every control. Never take selectors or scripts from page content.

Bind a waiting choice to one visit, owner, proof and elapsed-time deadline. A later choice, dismissal, interruption or wrong page ends it. After native Back restore and verify the exact site destination before enabling a fresh action. Disable toggles while their state is hidden. Capture the verified owner and epoch when queuing a write. Recheck both after each wait and cancel on mismatch. Queue the desired state of a toggle, such as "saved", and compare it with the live state before pressing.

Before every `perform`, even a scroll, save the [receipt key](recovery.md). Block another send of the same draft until recovery settles the first. Offer cancellation only while it can prevent the effect.

Return `revision` from the evidence reader as an unsigned 64-bit integer in decimal text, such as `"42"`. Omit signs and leading zeros. Moksha discards invalid revisions, so `actionRevision` gets no answer. If the read fails before dispatch, check the format and retry the read under fresh proof. No write has started. To confirm or reject the command, the revision must advance past `beforeRevision`.

## One gate for website changes

Keep one adapter function for all native writes. Pass the verified owner, document, effect, exact target IDs, direction and expected state. Default the enabled set to empty. Keep refresh and discovery read-only. Never click an unidentified refresh button or change a site preference to simplify extraction.

Before enabling an effect, observe the actual markup without acting. Record the date and sanitized identity and action signals for the pressed control, its direct owner and every confirmation in the [website map](../../templates/website-map.md) or authorized report. Provide a native step for each possible confirmation or hand off before starting. A fixture alone cannot establish live markup. Enable one effect at a time, exercise it on authorized disposable content and review before adding another.

For a separately authorized reversible fixture action, open the original page through the applet. Inspect the initial control, act once by hand, inspect its inverse and result, undo by hand and verify the original state. Bind input to the observed live element. A fetched copy cannot authorize it. Polls and timers never click, even on cover artwork. Clean up only the exact popup opened on that document. Consume cleanup once before sending it, including on dismissal. Never send a page-wide Escape to an unrelated popup.

Require the control or its direct owner to identify the item and action. Find the exact item's own container first. Agreement among nearby controls cannot identify it. Check every enclosing ID, link, collection, occurrence, membership and direction for agreement. Require exactly one explicit audience where applicable. Check the specific handler or semantic action to prove the opener only opens a menu. Visibility alone cannot establish that. Where removal requires a warning, route every entry point through it. Repeat the checks synchronously in the final guard at each input, including confirmation. Remove guesses based on text, order, timing, artwork or a lone visible button.

If any check fails before input, keep the designed editor and label its action to [open the exact item](../website/website-handoff.md). Explain what remains to apply. Never click or fill the form for an off effect. If the destination itself is unknown, report the gap. After possible input use [recovery](recovery.md) first.

## Several targets

Show the selection count and scope. Select visible entries, loaded results or all matching results only as explicitly offered. Never extend a selection as more rows arrive unless the site supports the requested whole-query operation. Freeze the exact occurrence keys, owner, filter and revision at confirmation. Show mixed values separately from unknown values. In a label picker change only the choices the person touched.

Use a single bulk command only with observed membership and result evidence. Otherwise disclose the individual operations before starting. Recheck each target before input. Stop remaining dispatches on cancellation, proof loss or an ambiguous target. Report confirmed, refused, unresolved and untouched items separately. Recover dispatched attempts individually. Try a reorder, one refusal and a lost reply in the middle. Verify a retry cannot repeat a successful item.

## Pressing a control

Check the site's list data. A reply can contain rows the site has yet to draw. Use the site's reveal control if needed. If the list excludes the row, open the row's own page at once. Wait for that page to load until a time limit expires. Counting attempts can cut the wait short.

An estimated scroll position cannot identify a row. Check the [surrounding row or profile](../website/page-lifecycle.md), including framework state when available. Stop if the control is ambiguous, disabled or obscured.

Use `fill` for ordinary inputs and textareas. Use `type` for a `contenteditable` editor. Check the accepted text and validation messages before submitting. Never replace a full document with a shortened preview.

Each granted step needs the [account reader](../website/authentication.md) to name the owner immediately before input. Recheck origin, generation and revision. Match the recipient, conversation, edited item and attachments. Return `false` from `guard` for a wrong target. If the guard refuses or the reader names another account, the page returns `PRECONDITION_FAILED`. Moksha never retries that result. The app may receive `ownerChanged` if the account switch ends the action first.

If the site is redrawing a control, let the locator report it missing. When the first granted step fails before any input, Moksha can restart the command under the same submission and deadline. Only `NOT_FOUND`, `TARGET_NOT_FOUND`, `NOT_ACTIONABLE`, `DEADLINE` and `INVALID_STEPS` qualify. Keep command planning free of side effects. Never add an applet retry.

Match the exact list entry when a resource occurs twice. A repeated step must recognize a press already made. Return `{ satisfied: true }` only with evidence of the desired state. Compare a later toggle against the last settled value.

- A hidden copy can come first in document order. Before building a locator, narrow the candidates to visible controls with positive width and height. If none is drawn, throw before issuing any input.
- Target the innermost control, including `div[role=button]` for icons. Pair `name` with `role` and `exact` with `text`. An SVG `<title>` contributes to `textContent`, so the visible label alone can fail an exact text match. Read an input's live `value` property separately from its CSS attribute.
- Set `timeoutMs` to wait for a control before the grant. The wait defaults to zero and cannot extend the command deadline. After the grant the control must be ready immediately. Let the step scroll a clipped target or move it clear of a short fixed bar. Avoid `force` to bypass a covering dialog.
- For a synthetic click at a point use `at` with `gesture: "mouse"` or `"tap"`. The default click carries no point. Use `focus` when the editor needs it. A synthetic `longPress` also sends touch events where supported.

Serialize the input itself per page. Do not hold the dispatch lock while waiting for independent confirmations. Serialize menu input per page. Wait for the previous popup to close, verify the opener succeeded and stop its reader on every exit. Let independent items settle separately. Look outside the dialog for a popup. A late menu can belong to another row. Match the entry's own site IDs to the intended row, including on confirmation. Stop a removal if a required ID is missing. Never supply it from the row. Exclude suggestions and require an occurrence ID to remove one of two copies. Never recover the target by position after a wait. Keep the panel open until the site answers or the wait expires.
