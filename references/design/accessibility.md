# Accessibility

Give controls an accessible name, role and state. Keep touch targets at least 48 by 48 dp and separate conflicting gestures. Provide an alternative to swipe-only commands. Pair color with text or shape.

For a modal sheet in the same Compose tree, apply `Modifier.clearAndSetSemantics { }` to the covered content while open. Give a dismissible scrim a named Close action. If a card announces a value twice, use `clearAndSetSemantics` on the redundant label and preserve each independent button's action.

Walk the screen with a reader and large text. Check traversal order, sheet focus, restored focus after Back and announcements for errors. Hide placeholder rows and inactive content from accessibility.

For a link inside a row, open it on tap release. Let a long press open the row menu and cancel the link tap. Check both gestures on the link text.

At 360 dp and 200% text check the drag grip's full 48 dp target, Cancel and Stop before allocating title space. Let the player grow or cap the title. Keep a short source and age together. Remove the second line and its gap when absent. Show zero with its count label or omit both while unknown. Align actions at the bottom of equal-height cards in one row.

Check a page-wide offline notice in its own layout space beside the first screen's title and account action. Keep the full outline of a short editor above the keyboard. Repeat with TalkBack and verify the first focusable action after every dismissal.

## In-app menu

Keep [Moksha Settings](../foundations/moksha-settings.md) available without a website session. The panel follows the Android system theme. TalkBack users can invoke recording and report actions on the heading. The recording timer opens the panel while a run is active.

Pass `options` to choose built-in actions and `extra` to add your own. This Kotlin example offers recording and a text size control.

```kotlin
DebugControls.install(
    activity,
    options = setOf(DebugControls.Option.DEBUG),
    extra = listOf(DebugControls.Choice("Text size") { openTextSize() })
)
```

An empty option set hides diagnostic actions. Browser selection stays available.
