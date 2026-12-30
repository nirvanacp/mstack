# Plan the screens people can reach

Read the relevant part of the owner's target spec alongside the current applet. For a new applet map the requested journeys before reusing the first layout. For an upgrade map only the changed paths and the neighboring components they share.

## Inventory before implementation

Open every supplied image beside the feature description. Include sheets, menus, loading and failure states, account flows and returns. Give each screen and flow a row in the [feature plan](../../templates/feature-spec.md). Split mixed flows at the action that needs the site. Keep the owner's approved design and record conflicts or gaps.

Classify each row before building. Choose native for an applet interaction, site page for a necessary visible visit or not possible for a specific missing capability. Check the [installed SDK](../foundations/sdk-discovery.md), declarations, toolkit, engine and alternative names before ruling anything out. Verify the site can actually complete a handoff. Record missing evidence as an open question.

Track delivery separately. Start at partial and name the missing work. Use handoff only for a working route where the person finishes the action on the site or in its app. An action awaiting evidence stays open. A site fallback can work while the requested [native interaction](../../skills/mstack-action/SKILL.md) remains incomplete. Track the two results separately. Use blocked for a demonstrated obstacle and give the reason. Mark native candidates done only after checking the flow and the [independent sample](../quality/visual-review.md#independent-sample).

## Map each transition

Write one line per meaningful transition in the plan. Specify [motion](motion.md) in both directions. Include entry, visible content and action, result, interruption and return. Identify whether the phone, the active website account or another app owns each change. Mark unverified capabilities. A picture of a successful send cannot establish that sending works.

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
- For an outside article, keep the source in a compact summary that can expand for discussion. Let the person choose [Reader view](../website/website-handoff.md#outside-articles-and-files) in the runtime's page controls when available. Leave the true address and website controls unobstructed. Keep page failures separate from local state. Never imitate a site prompt.

## Build the kit first

Before building out screens, implement shared tokens, bars, rows, fields, buttons, sheets, messages and motion presets needed by the designs. Set up a repeatable render command or preview using real components, packaged fonts and synthetic states. Render every main screen at 360 and 412 dp, including 360 dp at 200% text. Compare with the supplied images at their intended scale. Check wording, order, icons, spacing, crops and interaction targets. Fix shared defects in the kit.

## Verify one complete path before repeating it

Compare a populated view, the slow version, an empty result, offline content with its age, a failure and a changed account. Preserve layout during loading. Distinguish rejection from an [unknown outcome](../interactions/recovery.md). Do not queue or replay a website write simply because connectivity returns. Check the main action, Back and re-entry in each selected theme. For a redesign compare the same content and scroll position before and after. Carry the verified components to the remaining requested paths and list gaps explicitly.
