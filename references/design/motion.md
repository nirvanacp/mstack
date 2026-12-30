# Motion for every screen

Specify motion even when the design gives only stills. For each [transition](journeys.md) name the trigger, moving parts, preset, return and cancelled state. Put the presets in one shared kit. These are design defaults. Use the supplied timings when available.

Use cubic-bezier(.2, 0, 0, 1) for entries and changes, cubic-bezier(.4, 0, 1, 1) for exits. Track direct gestures one to one. Settle with a critically damped spring at release velocity.

| Interaction | Default | What moves |
| --- | --- | --- |
| Page and Back | 300 ms in, 240 ms out | Fade in from 24 dp toward the end edge as the parent recedes slightly. Reverse the path on Back. Preserve the parent row and offset. |
| Predictive Back where supported | Gesture then spring | Reveal the actual previous state under the finger. Cancel restores the current page. Pop once on commit. |
| Peer tabs | 180 ms | Shift the incoming page 8 dp in tab order. Skip drawing the outgoing tab. Slide the indicator. Keep each stack and position. Reselect to scroll to the top when appropriate. |
| Thumbnail to viewer, avatar to profile | 300 ms in, 240 ms out | Share bounds and crop, or expand from the tapped bounds. Return to the same item. Fade if it moved off screen. |
| Mini player to full player | 300 ms or gesture | Expand artwork and controls together. Collapse along the same path. Keep one player, item and clock. |
| Sheet | 280 ms up, 200 ms down | Slide from the bottom. Tie scrim opacity to progress. |
| Menu or dialog | 180 ms in, 150 ms out | Fade and scale from 96% at the menu anchor or dialog center. |
| Press and selection | 100 ms press, 160 ms change | Show feedback on down within one frame. Spring the selected mark and roll the count. Reverse on refusal. |
| List change | 180 ms | Fade additions and removals. Move stable row keys into place. Never stagger a feed on scroll or refresh. |
| Loading to content | 160 ms | Crossfade within reserved final bounds. Show ready content immediately. |
| Scroll bars, fields and sections | Gesture or 180 ms | Track scroll with the toolbar. Expand search or the composer in place. Anchor the tapped line as content grows. |

## Interruptions

Bind each press on down to the visible item and action. A Pause stays a Pause. Cancel on scroll, a distant release even without a move event, or a changed target. While a control slides away, block taps through it. Return its space to the page when gone. Provide a visible alternative to gestures. Respect system haptics at thresholds, long presses and commit. Show pending feedback separately from [confirmed success](../interactions/confirmation.md). Give Undo and its delayed effect one expiry.

On cancel restore the starting state without a drop or action. On reversal or Undo retarget from the current value. Only the latest transition may finish. Scope offsets to the item and reset them on replacement. Never delay input or start a command in an animation callback. Follow [receipt recovery](../interactions/recovery.md) for every perform call.

Give each modal opening a fresh identity. Block answers on the panel until its first visible draw and a fresh press. Back and shade taps can dismiss immediately without answering. Clean up once on every exit. Let one job dismiss the panel and clear its identity even on cancellation.

While open, a full-screen viewer blocks input underneath across its whole area. Remove hidden controls and idle overlay hosts from touch, keys and accessibility. Transparency and offscreen placement alone leave live targets.

On dismissal stop the dismissed work, touch and accessibility actions immediately. Animate only the permitted image until exit. On proof loss discard private frames, previews and gestures at once. Restore focus to the live destination. Derive final opacity from content readiness so an interrupted fade cannot leave loaded rows invisible.

## Frame budget

Honor system duration scale even in jobs outside the UI framework. With animations disabled snap to the result, including spring settles. Keep focus and feedback. Skip entrance effects on restoration. Stop idle and offscreen animations.

Keep the [opaque mounted root](../quality/performance.md#paint-each-pixel-once) still and full size. Read continuous offsets in draw or layer callbacks, such as Compose graphicsLayer, or in placement when position affects layout. Avoid reading them in composition or rebuilding a list per frame. Measure late frames and idle drawing. Interrupt each transition halfway, reverse it and repeat with motion disabled.
