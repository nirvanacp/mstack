# Navigation

Validate incoming destinations and parameters against declared routes. Keep a visit's stable row key, offset and focus separately from live data. On Back restore the matching query first, locate the anchor and apply the offset once. If the item vanished choose a surviving neighbor. Never overwrite a new scroll gesture with delayed restoration.

If scrolling hides shared bars, reveal them on tab or account changes and whenever the list becomes too short to scroll, including empty and error states.

Give each destination a page transition and a Back step, including sections opened inside a page. Record a permitted visit when readable. Close and discard return to the originating list. Restore the prior orientation after forced full screen, even with the device flat.

Dismiss the foremost sheet or platform layer before popping the applet route. Decide roots from the tab model. By default Back at another tab's root selects the first tab, then leaves at its root. Check every root cold and after other visits, a restored secondary tab and a list that keeps growing. Exercise a deep link without parent history, rapid Back and a changed list. For a site visit use [website handoff](../website/website-handoff.md).

If opening or scrolling a page uses `perform`, track its [command receipt](../interactions/recovery.md).

## One stack per tab

Keep the selected tab, a stack of visit IDs per tab and each visit's query, filter, anchor, nested shelf positions and consumed focus request. Keep private payloads out of restored arguments. Validate the destination again before restoring. A restored secondary tab must work before Home has ever composed.

| Event | State change |
| --- | --- |
| Select another tab | Save the current anchor. Reveal the existing stack or create its root once. Keep the website where it receives live updates unless the new read requires a move. |
| Open a detail or settings subsection | Push one visit even if implemented as a switch in the same component. Save the actual opener. |
| Back | Give the active system window or keyboard first refusal. Dismiss the top modal, then pop one detail, then apply the root rule above. Do not infer depth from an address prefix. |
| Dismiss a viewer or discard an edit | Return to the opener and restore focus. For a button-forced rotation, restore the prior orientation and hold it until the device matches before resuming automatic rotation. |
| Deep link with no opener | Validate kind and ID. Define a safe root or return to the caller. Never invent private history. |
| Access changes | Apply [authentication](../website/authentication.md) before any preview. Keep neutral recovery actions accessible unless an actual modal owns input. |

Use [motion](motion.md) for direction and gesture progress. Keep visited lists measured when affordable. Only the settled visible tab may paginate, load pictures, retry or choose a player. Stop outgoing flings and edge scrolling when input ownership changes. Suspend hidden spinners, fades, prefetch and delayed searches. Do not rebuild rows on an ordinary return. Evict inactive trees under memory pressure while preserving permitted anchors.

On return to a paged list, [check whether it needs another page](../data/pagination.md#returning-to-a-feed) even if the reader never scrolls.

Issue automatic field focus once per visit and owner after attachment. Mark it consumed on the visit, so remounting after proof checks cannot reopen the keyboard. Finish input before covering the field. A submitted query belongs to the original gesture, never to recomposition.

Filter local choices immediately. For remote suggestions default to 300 ms after the last committed edit. Wait for IME composition to finish. Clear, submit, Back and owner changes cancel the pending lookup. Submit immediately on the search action and reject late suggestions by generation even when the words match again. Check [successive searches](../website/extraction.md) and clear the field during a slow answer.
