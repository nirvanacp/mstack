# Plan the screens people can reach

Read the relevant part of the owner's target spec alongside the current applet. For a new applet map the requested journeys before reusing the first layout. For an upgrade map only the changed paths and the neighboring components they share.

## Map each transition

Write one line per meaningful transition in the plan. Include entry, visible content and action, result, interruption and return. Identify whether the phone, the active website account or another app owns each change. Mark unverified capabilities. A picture of a successful send cannot establish that sending works.

| Entry and action | Expected result | Interruption and return |
| --- | --- | --- |
| Tap a story title in a filtered list | Open the article with publication, title and text first | Missing article offers Back to the same filter and row |
| Tap Save beside the title | Show the saved state on both screens and offer category selection if supported | Cancelling classification keeps the original save when the two operations are separate |
| Expand the playing item | Keep the same item and clock while exposing transport and queue | Collapse returns to the same list without restarting playback |

For each destination find a real entry and exit. Trace every icon, long press, empty-state suggestion, permission refusal and deep link. Give gestures a visible alternative. Resolve collisions such as swiping a row inside a paged feed. Check that counts, toggle summaries and selected labels agree across views. Keep unresolved choices in the owner's task list.

## Compose the first viewport

- Use a title and a few immediate actions at a root. Give a detail screen Back, a dismissible task Close and a selection toolbar the selected count. Preserve unfinished input on interruption.
- Keep up to five peer destinations in bottom navigation. Use top tabs for parallel views with independent positions, chips for reversible filters and a segmented control for mutually exclusive modes. Keep the current selection legible. A full-screen editor or viewer can hide navigation.
- Fit the layout to the material. Compare several compact story rows with a single photo-led post. Set separate targets for the author, content and actions. Place the reply field above the keyboard. Keep the last row reachable above a mini player or persistent action.
- Use a short anchored menu for nearby commands, a sheet for choices or longer lists and a focused confirmation for consequential changes. Use a scrim and contain focus for modal content. Restore focus to the opener. Place short feedback above persistent controls. Offer Undo only when reversal is real.
- A linked article can keep source context in a compact summary, expand for discussion and tuck away for reading. Use this only where the host supports it. Leave the true address and website controls unobstructed. Keep page failures separate from local state. Follow [website handoff](../website/website-handoff.md) for identity, Back and dismissal. Never imitate a site prompt.

## Verify one complete path before repeating it

Compare a populated view, the slow version, an empty result, offline content with its age, a failure and a changed account. Preserve layout during loading. Distinguish rejection from an [unknown outcome](../interactions/recovery.md). Do not queue or replay a website write simply because connectivity returns. Check the main action, Back and re-entry in each selected theme. For a redesign compare the same content and scroll position before and after. Carry the verified components to the remaining requested paths and list gaps explicitly.
