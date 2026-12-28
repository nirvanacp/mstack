# Screen states

Before the first publication show a stable shell or placeholders shaped like the missing content. Keep public navigation, sign-in and [Moksha Settings](../foundations/moksha-settings.md) reachable while account proof is pending or absent. Hide private content and block account actions until proof returns.

During refresh keep safe content and show progress without blocking navigation. Display empty guidance only after a [confirmed empty result](../website/extraction.md#missing-rows).

Distinguish offline, sign-in required, permission denied and changed website. Offer the next useful action for each. Preserve drafts on recoverable failures. A detail can open immediately with a safe known title while the rest arrives.

Moksha offers Retry when the main document fails to load offline. Give each waiting screen its own timeout, error message and "Try again" button. WebView's error page cannot answer commands, so the button must [reload each failed context](../website/browser-contexts.md#same-document-moves) with `loadPath` once online.

On return to the app, consider one automatic retry of an interrupted list read if the query and verified owner still match. Never replay a write on resume.

If the site disables an action for one item, replace the control with the site's explanation, such as "Comments are closed."

Keep the first write available in an empty list. For example, an empty conversation still needs its message editor. Key the draft by owner and recipient.

## Write the recovery message

Name the affected item and the next safe action. Say "No matches" only after a completed search. For an [uncertain send](../interactions/recovery.md), say "We could not confirm delivery" and offer review. Say the draft was saved only if storage succeeded. Keep private details out of notices after proof loss. Localize whole messages with plural forms. Check a long translation with the keyboard open.
