# Motion

Use movement to show relationships. A detail can enter over its parent and reverse on Back. A short fade can distinguish peer views. Avoid animating every feed update or replaying entrance motion on restoration.

Respect reduced motion. Test interruption halfway through a transition. Keep only the active destination focusable and ensure navigation state settles exactly once.

Animate the changing content inside the [opaque foreground](../quality/performance.md#paint-each-pixel-once). Leave the mounted root still and full size. Stop offscreen loops and remove a dismissed cover. Compare idle drawing and late frames before keeping blur, crossfades or shared transitions.

Let scrolling cancel a pending tap. Keep frequent controls reachable and provide a visible alternative to swiping. Respect system haptic settings. A press effect acknowledges touch. Reserve success language and feedback for [confirmed results](../interactions/confirmation.md). Route every perform call through [receipt recovery](../interactions/recovery.md), including scroll and navigation.
