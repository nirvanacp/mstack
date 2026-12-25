# Commands

Map the gesture to a declared command, expected state and stable resource key. At dispatch resolve the live element again. Check origin, generation, current account, uniqueness, enabled state and expected revision. Refuse ambiguous targets and never take selectors or scripts from page content.

Use one pending decision per resource across every control. Before every `perform`, save the [receipt key](recovery.md), even for a scroll. Offer cancellation only while it can prevent the effect.

## Pressing a control

If `actionRevision` is unavailable before dispatch, retry the revision read under fresh proof. No write has started. Guard each press against a [changed target](../website/page-lifecycle.md), even after the address changes. For similar comments compare ID, author, time and text. Refuse two matches even if one is first.

- A hidden copy can come first in document order. Before building the locator, narrow the candidates to visible controls with positive width and height. If none is drawn, throw before pressing anything. The caller can retry the lookup when the control appears.
- Target the innermost control, including `div[role=button]` for icons. Pair `name` with `role` and `exact` with `text`. An SVG `<title>` contributes to `textContent`, so the visible label alone can fail an exact text match. Read an input's live `value` property separately from its CSS attribute.
- Set `timeoutMs` for a control that appears late. The default actionability wait is zero. Let the step scroll a clipped target or move it clear of a short fixed bar. Avoid `force` to bypass a covering dialog.
- For a synthetic click at a point use `at` with `gesture: "mouse"` or `"tap"`. The default click carries no point. Use `focus` when the editor needs it. A synthetic `longPress` also sends touch events where supported.
- Check whether a menu is already open before pressing its toggle. Look outside the dialog for a popup and verify its target. Keep the panel open until the site answers or the wait expires.
