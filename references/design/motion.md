# Motion and gestures

Use motion to explain a change of place, state or ownership. A thumbnail can expand into a viewer and return to the same image. A dense tab can switch immediately with just an indicator change. Prefer the product’s conventions and system transitions. [Compose and Java examples](motion-implementation.md) offer optional starting points.

Give immediate feedback. Keep hit targets stable. Honor reduced motion and disabled animation, preserve focus and provide alternatives to gestures. Use system haptics sparingly. Keep navigation and commands independent of animation completion.

## Gesture ownership

Bind a press to its original item. Let scrolling or a recognized hold cancel a competing tap. Respect system Back edges and child scrolling. Keep one active input target during transitions. A closing overlay must block touches through it and relinquish focus and input on dismissal.

On cancellation restore the starting state. On reversal continue from the current position. Ignore callbacks from superseded transitions. Predictive Back previews the previous state without starting work, then pops once on commit. Drop private frames and cancel gestures immediately on access loss.

Try a reversal, a cancelled gesture and the first tap after dismissal. For a slow transition compare [frame timing and input delay](../quality/performance.md).
