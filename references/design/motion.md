# Motion for every screen

Specify motion even when the design gives only stills. For each [transition](journeys.md) name the trigger, moving parts, preset, return and cancelled state. Put the presets in one shared kit. These are design defaults. Use the supplied timings when available.

Use cubic-bezier(.2, 0, 0, 1) for entries and changes, cubic-bezier(.4, 0, 1, 1) for exits. Use linear opacity unless the design ties it to progress. Track direct gestures one to one within bounds. Settle with release velocity, damping ratio 1 and stiffness 420 in Compose. Use ratio 0.55 and stiffness 700 only for a small decorative selection mark. Keep text, panels and hit areas free of overshoot. Mirror horizontal travel for right-to-left layouts. Use the platform's timing for system-owned windows, Back and keyboard movement. Record deviations for a supplied choreography, a different input model or a measured delay. These values are applet design choices, independent of SDK support.

For each row run the device check on the first opening and on return. Repeat interrupted and with animation disabled. Use [implementation examples](motion-implementation.md) for toolkit details.

| Interaction | Default | What moves |
| --- | --- | --- |
| Page and Back | 300 ms in, 240 ms out | Enter from an offset of 24 dp on the end side to zero, alpha 0 to 1. Move the parent 8 dp toward start. Reverse the path on Back. Preserve the parent row and offset. |
| Predictive Back where supported | Gesture then spring | Reveal the actual previous state under the finger. Cancel restores the current page. Pop once on commit. |
| Peer tabs | 180 ms | Shift the incoming page 8 dp in tab order. Skip drawing the outgoing tab. Slide the indicator. Keep each stack and position. Reselect to scroll to the top when appropriate. |
| Thumbnail to viewer, avatar to profile | 300 ms in, 240 ms out | Share bounds and crop, or expand from the tapped bounds. Return to the same item. If the source moved off screen or cannot be measured, fade in place over 160 ms. |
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
| List or shelf to detail | Capture the tapped occurrence and visible crop in window coordinates. Share only the matching image, clipping and corner radius. Hide duplicate artwork during the move. Crossfade unlike titles and controls over 160 ms. For an ordinary detail without shared artwork use the page preset. | Enter halfway down a shelf. Change its order or remove the source. Back restores the anchor or a neighbor without flying to a recycled cell. |
| Back button and predictive Back | Use the same parent snapshot and direction. Drive normalized progress directly during a gesture. Freeze the proposed destination. Cancel settles to 0 without changing history. Commit pops once and settles to 1. If progress is unavailable use ordinary Back. | Start from each edge, cancel halfway, finish, then press Back quickly twice. Verify depth, focus and scroll after each. Never request a page or mark a visit during preview. |
| Retained tabs | Place the selected tab at its kept offset. Translate only that page to zero, alpha 1. Move the indicator between measured tab bounds. Keep bars stationary. | Scroll two tabs differently, switch twice before settling and reselect. Check position, focus, first tap and that hidden tabs stop work. |
| Sheet or drawer | Use the sheet preset along its opening axis. Track drag from the current offset. Dismiss on release beyond half the travel. Otherwise spring home. For a panel with intermediate stops choose the nearest measured anchor, keeping the starting one on a tie when possible. Cancel always restores. | Drag past halfway and cancel, then release. Tap the shade during entry and open the same sheet again during exit. Press the underlying row after dismissal. |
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

## Gesture ownership

Use these defaults for applet controls when the design gives no values. Get touch slop, long press and double tap timing from Android's `ViewConfiguration`. Prefer the toolkit recognizers. Respect system Back edges. On down freeze the target, action, layout direction and starting anchor. Track one pointer unless zooming. After slop, give the dominant axis to one recognizer. On a tie keep vertical scrolling. Cancel the tap and long press when a drag wins. A child that still has scroll range consumes that axis first.

| Gesture | Default and release | Check |
| --- | --- | --- |
| Tap, double tap and hold | Show press feedback immediately. Where the same area has a double tap, wait for the platform single-tap confirmation before acting. A recognized hold selects once and consumes release. | Double tap where a new control appears. Hold then scroll. Neither sequence may activate the new control or open the row. |
| Row swipe | Give a configured row action priority over horizontal paging on that row. Reveal its icon and verb behind the moving row. Arm at 35% of measured width. Disarm below it. On release spring home and request the displayed action once if armed. Use the same confirmation as the menu. | Try 34% and 36%, reverse through zero, change the setting mid-drag and cancel while armed. Test both directions. Respect explicit physical left and right mappings even in a mirrored layout. |
| Reorder | Drag from the grip after slop or from the row after a recognized hold when selection does not own it. Preview insertion across neighbor centers. Within 48 dp of an edge, scroll up to 480 dp per second in proportion to penetration. Commit one ordered key list on release. | Cancel at an edge, remove a neighbor or switch lists. Stop auto-scroll immediately. Restore surviving keys on cancellation and check the saved order after reopening. |
| Pager or carousel | Track one page width per page. Change by one on release past halfway. Otherwise spring back. Ignore velocity for choosing the destination. Start the selected page's work only once settled. | Reverse before halfway, interrupt settling and drag at either end. Hidden pages receive no tap or load. |
| Image zoom and pan | Pinch around the centroid between fit and 4 times fit. Double tap between fit and 2 times fit over 180 ms around the tap. Clamp pan to the scaled bounds. Allow paging or drag dismissal only at fit on a new gesture. | Lift one finger, cancel, rotate and replace the image. Keep the focal point in bounds. Reset on replacement. Offer zoom buttons and Reset. |
| Collapsing bar or nested panel | Collapse by the consumed scroll distance up to the measured height difference. Expand on reverse scroll. Settle a partially collapsed bar to the nearer end. Hand downward dismissal to the panel only at the child's top. | Interrupt before fling, then open a short list. Check the bar returns and the sheet can still dismiss. |

For a missing release, pointer loss, second pointer on a single-pointer control, interruption or disposal, run the cancellation path even if no fling callback arrives. Stop timers and edge scrolling first. Use the shared spring for released offsets and zero velocity on cancel. In toolkits without an equivalent spring use a 180 ms change tween to the same anchor. Clamp each frame to the endpoints. Recompute travel after resize. Keep the committed anchor and cancel any preview. During direct manipulation with motion disabled keep position feedback under the finger and snap on release.

## Interruptions

Bind each press on down to the visible item and action. A Pause stays a Pause. Cancel on scroll, a distant release even without a move event, or a changed target. While a control slides away, block taps through it. Return its space to the page when gone. Provide a visible alternative to gestures. Show pending feedback separately from [confirmed success](../interactions/confirmation.md). Give Undo and its delayed effect one expiry.

On cancel restore the starting state. On reversal or Undo retarget from the current value. Only the latest transition may finish. Commit a drop only on release, never on cancellation. Scope offsets to the item and reset them on replacement. Never delay input or start a command in an animation callback. Follow [receipt recovery](../interactions/recovery.md) for every perform call.

Ask before changing a tab, player, queue or draft for a conditional action. Cancel must leave the original state intact. Give each modal opening a fresh identity. Block answers on the panel until its first visible draw and a fresh press. Back and shade taps can dismiss immediately without answering. Keep the readiness barrier on the panel alone. Give a positive answer ownership of any continuing reader or popup. Otherwise release it exactly once. Let one job dismiss the panel and clear its own identity in finally, even on cancellation. A stale job cannot clear a newer opening.

While open, a full-screen viewer blocks input underneath across its whole area. Remove hidden controls and idle overlay hosts from touch, keys and accessibility. Transparency and offscreen placement alone leave live targets.

On dismissal stop the dismissed work, touch, keyboard and accessibility actions immediately. Clear held key events and focus before another control can inherit them. Animate only the permitted image until exit. On proof loss discard private frames, previews and gestures at once. Restore focus to the live destination. Derive final opacity from content readiness so an interrupted fade cannot leave loaded rows invisible.

## Frame budget

Honor system duration scale even in jobs outside the UI framework. With animations disabled snap to the result, including spring settles. Keep focus and feedback. With reduced motion remove shared travel, parallax, scale and repeating shimmer. Default to an immediate change. If the design allows a fade, use 100 ms linear opacity at nonzero scale. Check system scale at zero and at a slower nonzero value. Skip entrance effects on restoration. Stop idle and offscreen animations.

Keep the [opaque mounted root](../quality/performance.md#paint-each-pixel-once) still and full size. Read continuous offsets in draw or layer callbacks, such as Compose graphicsLayer, or in placement when position affects layout. Avoid reading them in composition or rebuilding a list per frame. Measure late frames and idle drawing. Interrupt each transition halfway, reverse it and repeat with motion disabled.
