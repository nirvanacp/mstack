# Motion for every screen

Specify motion even when the design gives only stills. For each [transition](journeys.md) name the trigger, moving parts, preset, return and cancelled state. Put the presets in one shared kit. These are design defaults. Use the supplied timings when available.

Use cubic-bezier(.2, 0, 0, 1) for entries and changes, cubic-bezier(.4, 0, 1, 1) for exits. Use linear opacity unless the design ties it to progress. Track direct gestures one to one within bounds. Settle with release velocity, damping ratio 1 and stiffness 420 in Compose. Use ratio 0.55 and stiffness 700 only for a small decorative selection mark. Keep text, panels and hit areas free of overshoot. Mirror horizontal travel for right-to-left layouts. Use the platform's timing for system-owned windows, Back and keyboard movement. Record deviations for a supplied choreography, a different input model or a measured delay. These values are applet design choices, independent of SDK support.

For each row run the device check on the first opening and on return. Repeat interrupted and with animation disabled. Use [implementation examples](motion-implementation.md) for toolkit details.

| Interaction | Default | What moves |
| --- | --- | --- |
| Page and Back | 300 ms in, 240 ms out | Enter from 24 dp toward the end edge to zero, alpha 0 to 1. Move the parent 8 dp toward start. Reverse the path on Back. Preserve the parent row and offset. |
| Predictive Back where supported | Gesture then spring | Reveal the actual previous state under the finger. Cancel restores the current page. Pop once on commit. |
| Peer tabs | 180 ms | Shift the incoming page 8 dp in tab order. Skip drawing the outgoing tab. Slide the indicator. Keep each stack and position. Reselect to scroll to the top when appropriate. |
| Thumbnail to viewer, avatar to profile | 300 ms in, 240 ms out | Share bounds and crop, or expand from the tapped bounds. Return to the same item. Fade if it moved off screen. |
| Mini player to full player | 300 ms or gesture | Expand artwork and controls together. Collapse along the same path. Keep one player, item and clock. |
| Sheet | 280 ms up, 200 ms down | Slide from the bottom. Move one measured panel height to zero. Tie scrim alpha 0 to 0.32 to progress. |
| Menu or dialog | 180 ms in, 150 ms out | Fade and scale from 96% at the menu anchor or dialog center. |
| Press and selection | 100 ms press, 160 ms change | Tint a row at 8% foreground alpha or scale a compact button to 0.97 on down within one frame. Release to 1. Spring the selected mark and roll the count. Reverse on refusal. |
| List change | 180 ms | Fade additions and removals. Move stable row keys into place. Never stagger a feed on scroll or refresh. |
| Loading to content | 160 ms | Crossfade within reserved final bounds. Show ready content immediately. |
| Scroll bars, fields and sections | Gesture or 180 ms | Track scroll with the toolbar. Expand search or the composer in place. Anchor the tapped line as content grows. |

## Choreography and device checks

| Journey | Implementation | Verify on the device |
| --- | --- | --- |
| List or shelf to detail | Capture the tapped occurrence and visible crop in window coordinates. Share only the matching image, clipping and corner radius. Hide duplicate artwork during the move. Crossfade unlike titles and controls over 160 ms. Without a measured match use the page preset. | Enter halfway down a shelf. Change its order or remove the source. Back restores the anchor or a neighbor without flying to a recycled cell. |
| Back button and predictive Back | Use the same parent snapshot and direction. Drive normalized progress directly during a gesture. Freeze the proposed destination. Cancel settles to 0 without changing history. Commit pops once and settles to 1. If progress is unavailable use ordinary Back. | Start from each edge, cancel halfway, finish, then press Back quickly twice. Verify depth, focus and scroll after each. Never request a page or mark a visit during preview. |
| Retained tabs | Place the selected tab at its kept offset. Translate only that page to zero, alpha 1. Move the indicator between measured tab bounds. Keep bars stationary. | Scroll two tabs differently, switch twice before settling and reselect. Check position, focus, first tap and that hidden tabs stop work. |
| Sheet or drawer | Use the panel preset along its opening axis. Track drag from the current offset. Default to dismissal on release beyond half travel, otherwise spring home. Cancel always restores. | Drag past halfway and cancel, then release. Tap the shade during entry and open the same sheet again during exit. Press the underlying row after dismissal. |
| Dialog and anchored menu | Scale 0.96 to 1 and fade 0 to 1. Reverse on close. Use the sheet scrim for a modal dialog. Keep a menu's pivot on the invoking edge after clamping to insets. | Open A, dismiss and open B. Check the first answer belongs to B, Back answers neither and focus returns to B's opener. |
| Snackbar and Undo | Enter 8 dp upward with alpha 0 to 1 over 180 ms. Exit over 150 ms. Reserve space above navigation, keyboard and Stop. Use the [message lifetime](screen-states.md#write-the-recovery-message). | Interrupt removal with Undo near expiry. Verify one restored row, no stale callback and no notification over Stop with a mini player visible. |
| Full-screen media | Expand matching bounds over 300 ms, reverse over 240 ms. Fade the backdrop to opaque. Keep a permitted frame or cover until the first new frame draws. Fade chrome over 160 ms. | Try the margins, zoom, rotate, dismiss with the device flat and reopen after scrolling. Check for black frames and touches reaching the page below. |
| Mini to full player | Interpolate artwork bounds, clip and panel height together. Crossfade only the two sets of chrome over the middle half of travel. Collapse in 240 ms or settle a drag. Give input to one set only. | Reverse halfway twice. Check one clock, unchanged item, accessible Stop, working header buttons and no second start. |
| Pull to refresh | At list start track unconsumed downward travel. Arm at 72 dp by default. Cap the indicator at 96 dp. On armed release issue one read, settle at 48 dp and return to zero on settlement. | Release below and above threshold, cancel above it, pull while busy and lose proof midway. Verify zero or one request as appropriate and reset the offset. |
| Loading and refresh | Keep one placeholder until actual text or pixels draw. Fade the replacement within its final box. Keep permitted rows during refresh. Skip the transition for immediately available content. | Delay artwork and the last section. Navigate away during the fade and return. Check no blank frame, false empty message or shifted target. |
| Row insertion and removal | Use kind plus occurrence keys. Fade 0 to 1 or 1 to 0 with up to 8 dp travel. Animate placement of surviving rows. Hold the visible anchor and buffer unsolicited prepends. | Remove a duplicate, undo during movement, insert above the viewport, then fling. Verify the intended occurrence and no repeated entrance on recycling. |
| Press and selection | Keep the 48 dp target fixed while its contents react. Show pending state immediately. Restore the previous mark over 160 ms on refusal. | Press and move off, long press, then release far away without an intermediate move. Check no unintended toggle or click. |
| Keyboard and composer | Follow animated IME insets once. Keep the caret and bottom outline visible. Use the 180 ms section change only for applet-owned expansion. | Type immediately after entry. Hide the keyboard, retry proof, rotate and return. No lost character, double padding or unsolicited refocus. |

For haptics use the platform feedback for a recognized long press, a newly armed threshold or a deliberate commit. Choose one cue per event. Skip it when the widget already provides feedback. Never vibrate on each drag sample, cancelled input or a network reply. Repeat with system touch feedback off and confirm the visual indication remains.

## Interruptions

Bind each press on down to the visible item and action. A Pause stays a Pause. Cancel on scroll, a distant release even without a move event, or a changed target. While a control slides away, block taps through it. Return its space to the page when gone. Provide a visible alternative to gestures. Show pending feedback separately from [confirmed success](../interactions/confirmation.md). Give Undo and its delayed effect one expiry.

On cancel restore the starting state. On reversal or Undo retarget from the current value. Only the latest transition may finish. Commit a drop only on release, never on cancellation. Scope offsets to the item and reset them on replacement. Never delay input or start a command in an animation callback. Follow [receipt recovery](../interactions/recovery.md) for every perform call.

Ask before changing a tab, player, queue or draft for a conditional action. Cancel must leave the original state intact. Give each modal opening a fresh identity. Block answers on the panel until its first visible draw and a fresh press. Back and shade taps can dismiss immediately without answering. Keep the readiness barrier on the panel alone. Give a positive answer ownership of any continuing reader or popup. Otherwise release it exactly once. Let one job dismiss the panel and clear its own identity in finally, even on cancellation. A stale job cannot clear a newer opening.

While open, a full-screen viewer blocks input underneath across its whole area. Remove hidden controls and idle overlay hosts from touch, keys and accessibility. Transparency and offscreen placement alone leave live targets.

On dismissal stop the dismissed work, touch and accessibility actions immediately. Animate only the permitted image until exit. On proof loss discard private frames, previews and gestures at once. Restore focus to the live destination. Derive final opacity from content readiness so an interrupted fade cannot leave loaded rows invisible.

## Frame budget

Honor system duration scale even in jobs outside the UI framework. With animations disabled snap to the result, including spring settles. Keep focus and feedback. With reduced motion remove shared travel, parallax, scale and repeating shimmer. Use a static state change or a short opacity change only if allowed. Check system scale at zero and at a slower nonzero value. Skip entrance effects on restoration. Stop idle and offscreen animations.

Keep the [opaque mounted root](../quality/performance.md#paint-each-pixel-once) still and full size. Read continuous offsets in draw or layer callbacks, such as Compose graphicsLayer, or in placement when position affects layout. Avoid reading them in composition or rebuilding a list per frame. Measure late frames and idle drawing. Interrupt each transition halfway, reverse it and repeat with motion disabled.
