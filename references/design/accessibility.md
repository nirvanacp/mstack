# Accessibility

Give controls an accessible name, role and state. Keep touch targets at least 48 by 48 dp and separate conflicting gestures. Provide an alternative to swipe-only commands. Pair color with text or shape.

For a modal sheet in the same Compose tree, apply `Modifier.clearAndSetSemantics { }` to the covered content while open. Give a dismissible scrim a named Close action. If a card announces a value twice, use `clearAndSetSemantics` on the redundant label and preserve each independent button's action.

Use sp for type. Apply the system font scale once. Let controls grow, wrap or scroll before clipping a label or hiding a choice. With TalkBack, move through the heading, content and each action in reading order. Expose selected, disabled, expanded and pending states. Announce a changed result or error once, never each animation frame. Give reorder controls Move up and Move down actions and announce the new position. Keep input focus distinct from reader focus. Check keyboard Tab, Shift+Tab, Enter and Back across modal entry and exit.

Walk the screen with a reader and large text. Check traversal order, sheet focus, restored focus after Back and announcements for errors. Hide placeholder rows and inactive content from accessibility.

For a link inside a row, open it on tap release. Let a long press open the row menu and cancel the link tap. Check both gestures on the link text.

At 360 dp and 200% text check the drag grip's full 48 dp target, Cancel and Stop before allocating title space. Let the player grow or cap the title. Reflow tabs or let them scroll instead of shrinking type until it fits. Check the [row layout](composition.md) with a missing subtitle and long translated actions.

Check a page-wide offline notice in its own layout space beside the first screen's title and account action. Keep the full outline of a short editor above the keyboard. Repeat with TalkBack and verify the first focusable action after every dismissal.

## In-app menu

Keep [Moksha Settings](../foundations/moksha-settings.md) available without a website session. The panel follows the Android system theme. TalkBack users can invoke recording and report actions on the heading. The recording timer opens the panel while a run is active.

Pass `options` to choose built-in actions and `extra` to add your own. Import `computer.nirvana.moksha.runtime.DebugControls`. Supply the current `Activity` as `activity` and an applet callback `openTextSize()` for this example.

```kotlin
DebugControls.install(
    activity,
    options = setOf(DebugControls.Option.DEBUG),
    extra = listOf(DebugControls.Choice("Text size") { openTextSize() })
)
```

An empty option set hides diagnostic actions. Browser selection stays available.
