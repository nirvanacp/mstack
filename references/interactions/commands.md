# Commands

Map the gesture to a declared command, expected state and stable resource key. Use one pending decision per resource across every control. Never take selectors or scripts from page content.

Bind a waiting choice to one visit, owner, proof and elapsed-time deadline. A later choice, dismissal, interruption or wrong page ends it. After native Back restore and verify the exact site destination before enabling a fresh action. Disable toggles while their state is hidden. Capture the verified owner and epoch when queuing a write. Recheck both after each wait and cancel on mismatch. Queue the desired state of a toggle, such as "saved", and compare it with the live state before pressing.

Before every `perform`, even a scroll, save the [receipt key](recovery.md). Block another send of the same draft until recovery settles the first. Offer cancellation only while it can prevent the effect.

Return `revision` from the evidence reader as an unsigned 64-bit integer in decimal text, such as `"42"`. Omit signs and leading zeros. Moksha discards invalid revisions, so `actionRevision` gets no answer. If the read fails before dispatch, check the format and retry the read under fresh proof. No write has started. To confirm or reject the command, the revision must advance past `beforeRevision`.

## One gate for website changes

Implement the ordinary changes implied by the feature in the applet. A reading list needs Save and Remove wherever the person sees the same item. A discussion needs a way to submit the comment or reply and see the result in the thread. A local bookmark and a website save are different outcomes. Follow the product's intended scope.

### Build the action

1. Trace each gesture to a declared command in the right context, its page handler and a [result reader](confirmation.md). Share the checks below across handlers. Register supported actions as you implement them. Check for obsolete switches, empty rule tables and early returns that still open the website. Reject undeclared or unsupported operations.
2. Use the project's [website map](../../templates/website-map.md), observed markup, existing readers and authorized examples to identify the target, current state and result. Reuse the same evidence across layouts only where the binding is the same. Implement related actions together when they share a control or state model. Verify each direction independently. Reuse existing permission and evidence within their scope. Ask only for missing authorization.
3. Build and exercise the native path on [controlled fixtures](../quality/fixtures.md) while access is pending. Include a matching target, an ambiguous one and a replaced page. A fixture proves how the implementation handles its inputs. Only a check on the current page establishes that an interaction is available there. Report missing live checks separately.
4. Acknowledge the gesture in the next frame, even when a read or disk write must finish before dispatch. Show a pending state until the result arrives. Respect reduced motion and announce the outcome to assistive technology. Keep the rest of the screen interactive while the command settles. Avoid reloading a list to change one row. Update the same item in detail and list views, preserving focus and position. Compare the time to visible feedback and to a [confirmed result](confirmation.md) separately.

### Check each input

Require deliberate intent, the same verified account and document, and a unique enabled control for the intended operation. Bind the target through the control itself, its owning form or item, or a verified page model that connects that control to the resource. For example, a post can identify its own toolbar by a stable post link even if its buttons carry no post ID. Exclude nested posts, unrelated toolbars and recommendations. A page address alone cannot identify a control during navigation. Refuse missing or conflicting identities. Never guess by position, label, timing, artwork or a lone visible button.

Recheck these facts synchronously in the final guard for each step, including a confirmation. Check direction, membership, occurrence, recipient and audience where relevant. Distinguish opening a menu from committing a change. Route every entry point through required warnings and confirmations. Keep credentials and site challenges on the visible site. Discovery, refresh and polling never initiate changes. Bind input to the live element, never a fetched copy. Dismiss only a popup opened by that attempt, once, without a page-wide Escape.

If a transient check fails before any input, keep the draft and offer a fresh read or sign-in as appropriate. If a supported native route genuinely cannot proceed, explain why and offer a deliberate [visit to the exact item](../website/website-handoff.md) when available. Keep the missing native step in the task list. After possible input use [recovery](recovery.md) first. Opening a second submission form could duplicate a successful change.

### Two examples

| Step | Save an item | Reply to a comment |
| --- | --- | --- |
| Gesture | Capture item A and desired state saved. Show a pending bookmark in every view of A. | Capture post A, parent B and the final draft revision. Show the reply as sending under B. |
| Before input | Read A's live bookmark. If already saved, reconcile the display without toggling it. | Match B's reply form under A. Check text after entry and confirm the form still targets B before submitting. A missing B must never turn this into a top-level comment. |
| Confirmation | Read fresh membership for A or a successful response tied to that save. Reconcile an older feed arriving late. | Match a new reply ID to this submission, author and parent. Replace the pending row once, even if a feed update arrives first. |
| Failure | Restore the last known state on refusal. If the answer is lost, check the saved list before another change. | Retain the draft on refusal. If the outcome is unclear, keep the attempt available for review and prevent another send. |

## Several targets

Show the selection count and scope. Select visible entries, loaded results or all matching results only as explicitly offered. Never extend a selection as more rows arrive unless the site supports the requested whole-query operation. Freeze the exact occurrence keys, owner, filter and revision at confirmation. Show mixed values separately from unknown values. In a label picker change only the choices the person touched.

Use a single bulk command only with observed membership and result evidence. Otherwise disclose the individual operations before starting. Recheck each target before input. Stop remaining dispatches on cancellation, proof loss or an ambiguous target. Report confirmed, refused, unresolved and untouched items separately. Recover dispatched attempts individually. Try a reorder, one refusal and a lost reply in the middle. Verify a retry cannot repeat a successful item.

## Pressing a control

Keep the native screen in place while the adapter locates the item in its browser context. Check the site's list data. A reply can contain rows the site has yet to draw. Use the site's reveal control if needed. If the list excludes the row, open the row's own page at once. Wait for that page to load until a time limit expires. Counting attempts can cut the wait short.

An estimated scroll position cannot identify a row. Check the [surrounding row or profile](../website/page-lifecycle.md), including framework state when available. Stop if the control is ambiguous, disabled or obscured.

Use `fill` for ordinary inputs and textareas. Use `type` for a `contenteditable` editor. Check the accepted text and validation messages before submitting. Never replace a full document with a shortened preview.

Each granted step needs the [account reader](../website/authentication.md) to name the owner immediately before input. Recheck origin, generation and revision. Match the recipient, conversation, edited item and attachments. Return `false` from `guard` for a wrong target. If the guard refuses or the reader names another account, the page returns `PRECONDITION_FAILED`. Moksha never retries that result. The app may receive `ownerChanged` if the account switch ends the action first.

If the site is redrawing a control, let the locator report it missing. When the first granted step fails before any input, Moksha can restart the command under the same submission and deadline. Only `NOT_FOUND`, `TARGET_NOT_FOUND`, `NOT_ACTIONABLE`, `DEADLINE` and `INVALID_STEPS` qualify. Keep command planning free of side effects. Never add an applet retry.

Match the exact list entry when a resource occurs twice. A repeated step must recognize a press already made. Return `{ satisfied: true }` only with evidence of the desired state. Compare a later toggle against the last settled value.

- A hidden copy can come first in document order. Before building a locator, narrow the candidates to visible controls with positive width and height. If none is drawn, throw before issuing any input.
- Target the innermost control, including `div[role=button]` for icons. Pair `name` with `role` and `exact` with `text`. An SVG `<title>` contributes to `textContent`, so the visible label alone can fail an exact text match. Read an input's live `value` property separately from its CSS attribute.
- Set `timeoutMs` to wait for a control before the grant. The wait defaults to zero and cannot extend the command deadline. After the grant the control must be ready immediately. Let the step scroll a clipped target or move it clear of a short fixed bar. Avoid `force` to bypass a covering dialog.
- For a synthetic click at a point use `at` with `gesture: "mouse"` or `"tap"`. The default click carries no point. Use `focus` when the editor needs it. A synthetic `longPress` also sends touch events where supported.

A site can replace an editor when its first character arrives. If filling alone cannot submit, use `formAction(document, label, value, field, belongs)` when the installed page SDK exports it. Supply the exact draft, a function that resolves one current input or textarea, and a predicate that rechecks the item and parent. Append its `step` after filling and require `accepts(element)` in the final guard. It waits up to three seconds for the submit control and checks the current field, value and owning form. Still verify the account and the returned result. Never repeat a send merely because a form was redrawn.

Keep one enabled action per command name. Check for collisions before building a lookup table. For reversible changes, read the current state again after a missing confirmation. A label that stays the same in both directions cannot prove state. Keep the action pending when evidence disagrees and offer a check without sending again.

For a command that opens a fresh confirmation dialog, check whether the local page SDK exports `dialogAction`. Construct it before the opener with the document, exact button label and a predicate that verifies the subject in the dialog. Append its `step` after the opener. In the final guard recheck the owner and route and require `accepts(element)`. The helper rejects existing dialogs and ambiguous choices. It does not prove success. Match the provider's result separately.

Serialize the input itself per page. Do not hold the dispatch lock while waiting for independent confirmations. Serialize menu input per page. Wait for the previous popup to close, verify the opener succeeded and stop its reader on every exit. Let independent items settle separately. Look outside the dialog for a popup. A late menu can belong to another row. Match the entry's own site IDs to the intended row, including on confirmation. Stop a removal if a required ID is missing. Never supply it from the row. Exclude suggestions and require an occurrence ID to remove one of two copies. Never recover the target by position after a wait. Keep the panel open until the site answers or the wait expires.
