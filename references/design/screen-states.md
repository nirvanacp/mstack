# Screen states

Match the launch background to the first frame in each supported theme. Use one loading layout with neutral shapes or fixed words until content draws. Reserve space for late sections or add them below visible rows. Keep the pressed row still. Do not displace or remove visible rows when late sections arrive. Count only displayed members for a visible-row summary. Keep public navigation, sign-in and [Moksha Settings](../foundations/moksha-settings.md) reachable while account proof is pending or absent. Hide private content and block account actions until proof returns.

During refresh keep only content still permitted under current proof. Let harmless local controls respond immediately. Show unavailable actions as disabled. Keep preference controls inactive until their real values are known under proof. Never save placeholder values. Display empty guidance only after a [confirmed empty result](../website/extraction.md#missing-rows).

Distinguish offline, sign-in required, permission denied and changed website. Offer the next useful action for each. Preserve drafts on recoverable failures. A detail can open immediately with a safe known title while the rest arrives.

## Request deadlines

For an ordinary foreground read start with a budget of 15 seconds measured on a monotonic clock. Tune it to observed site latency and respect any shorter runtime deadline. Start when the person requests the read. Stop the wait on a definitive error. Do not time out a person entering credentials as if a network read had failed. On leaving the visit retire the request. For a write follow [receipt recovery](../interactions/recovery.md) when the wait ends.

Moksha offers Retry when the main document fails to load offline. Give each request one elapsed-time deadline across document replacement, batches, filters and retries. Show progress until a real failure or expiry. Explain the failure and offer "Try again". A deliberate retry resets backoff and starts a fresh request. WebView's error page cannot answer commands, so the button must [reload each failed context](../website/browser-contexts.md#same-document-moves) with `loadPath` once online.

On return to the app, consider one automatic retry of an interrupted list read if the query and verified owner still match. Never replay a write on resume.

## Empty and restricted states

If the site disables an action for one item, replace the control with the site's explanation, such as "Comments are closed."

Draw a distinct empty state for each list. Name what belongs there and offer a way to populate it or change the filter. Keep the first permitted write available in an empty list. For example, an empty conversation still needs its message editor. Key the draft by owner and recipient.

For a form, validate each field before leaving it or submitting. Preserve every valid field and focus the first error on submission. Pair the error with its field and a correction. Recheck server-only constraints at submission. Test a duplicate name, an invalid destination, a reversed date range and a refusal after local validation.

For settings, identify the authority for each value. Read device permission and channel state again on return from Android settings. Keep applet preferences separate from site settings. A granted permission does not prove that a website can deliver events in the background. Verify delivery with the applet closed before promising it. Default to generic notifications without private previews. Recheck access when opening them and retire obsolete actions on owner change. Test denied permission, a disabled channel and a stale notification.

## Write the recovery message

Name the affected item and the next safe action. Say "No matches" only after a completed search. For an [uncertain send](../interactions/recovery.md), say "We could not confirm delivery" and offer review. Say the draft was saved only if storage succeeded. Treat toasts as private by default. Bind notices and Undo to their owner and phase. Remove them on proof loss. Never delay errors or unsaved work warnings behind routine notices. Give each queued message an absolute expiry and discard it when its visit ends. Give applet actions at least six seconds and honor longer accessibility timeouts. On supported Android versions use `AccessibilityManager.getRecommendedTimeoutMillis` with the text and controls flags. For a fixed site deadline follow [timed actions](../interactions/confirmation.md#timed-actions). Localize whole messages with plural forms. Check a long translation with the keyboard open.
