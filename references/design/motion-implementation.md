# Implementing the motion presets

Apply the [motion principles](motion.md) to applet-owned UI. Check the installed toolkit before choosing optional APIs. Keep navigation, permission and command state outside the animation. Compute the target synchronously. Animate only how it is drawn.

## Compose

Use a stable occurrence key for the composable that owns each press. This modifier receives the control's current press state. Keep the clickable target outside the scaled child. The state holder owns cancellation and the action.

```kotlin
@Composable
fun Modifier.pressVisual(pressed: Boolean, reduced: Boolean): Modifier {
    val scale = animateFloatAsState(
        targetValue = if (pressed && !reduced) .97f else 1f,
        animationSpec = if (reduced) snap() else
            tween(100, easing = CubicBezierEasing(.2f, 0f, 0f, 1f)),
        label = "press"
    )
    return graphicsLayer {
        scaleX = scale.value
        scaleY = scale.value
    }
}
```

Import animation functions and easing from `androidx.compose.animation.core`, `Composable` from `androidx.compose.runtime`, `Modifier` from `androidx.compose.ui` and `graphicsLayer` from `androidx.compose.ui.graphics`. Keep a color or state cue when scale is off.

For a bounded vertical drag, keep one `Animatable` in pixels per opening. Stop its old settle on down and update its bounds with `y.updateBounds(0f, travelPx)` for a downward dismissal. Clamp the drag to that range and pass velocity in pixels per second. Use the opposite signed range for upward travel. On cancellation choose the starting anchor and zero velocity. Call this helper in a composition-aware coroutine with the current motion scale.

```kotlin
suspend fun settlePanel(
    y: Animatable<Float, AnimationVector1D>,
    targetPx: Float, velocityPx: Float, reduced: Boolean
) {
    if (reduced) y.snapTo(targetPx)
    else y.animateTo(
        targetValue = targetPx,
        animationSpec = spring(dampingRatio = 1f, stiffness = 420f),
        initialVelocity = velocityPx
    )
}
```

Use the latest destination as the source of truth when a coroutine is cancelled. An external scope may lack Compose's frame clock and duration scale. Prefer a composition scope. If work must run elsewhere, propagate the clock and motion scale or snap. Avoid writing observable maps from composition or a snapshot reader. Allocate missing entries in the event handler.

## Java Views

Apply this to the visual child of an already installed click target. Use Android's `View` and `android.view.animation.PathInterpolator`. Cancel the old property animator before retargeting. Reset on release, cancellation, recycling and detachment.

```java
static void pressVisual(View child, boolean held, boolean reduced) {
    child.animate().cancel();
    float scale = held && !reduced ? .97f : 1f;
    if (reduced) {
        child.setScaleX(1f);
        child.setScaleY(1f);
        return;
    }
    child.animate().scaleX(scale).scaleY(scale)
        .setDuration(100)
        .setInterpolator(new PathInterpolator(.2f, 0f, 0f, 1f))
        .start();
}
```

Do not route an action through an animator end listener. For an exiting page detach live input first. If a snapshot is needed, remove it on completion, cancellation or access loss. Recheck the opening identity before clearing the holder. Test through the Activity, including the first tap after a cancelled dismissal.

## Optional presets

Adapt these examples to the product and system preferences.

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
