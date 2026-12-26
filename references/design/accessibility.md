# Accessibility

Give controls an accessible name, role and state. Keep touch targets at least 48 by 48 dp and separate conflicting gestures. Provide an alternative to swipe-only commands. Pair color with text or shape.

For a modal sheet in the same Compose tree, apply `Modifier.clearAndSetSemantics { }` to the covered content while open. Give a dismissible scrim a named Close action. If a card announces a value twice, use `clearAndSetSemantics` on the redundant label and preserve each independent button's action.

Walk the screen with a reader and large text. Check traversal order, sheet focus, restored focus after Back and announcements for errors. Hide placeholder rows and inactive content from accessibility.

For a link inside a row, open it on tap release. Let a long press open the row menu and cancel the link tap. Check both gestures on the link text.

## In-app menu

The menu is optional and customizable. Keep the full toolbar available to the applet. Do not add a permanent Moksha button or reserve space for one. The menu and its prompts follow the Android system theme independently of the applet palette.

If enabled, put an "Accessibility" row in Settings. It opens a list even when only one action is available. TalkBack users can also invoke the actions on the dialog heading.

The starter calls `DebugControls.install(activity)` once during setup and `DebugControls.showSettings(activity)` when the user selects "Accessibility settings". The defaults are `DEBUG`, `REPORT` and `DELETE`. Report and delete actions appear when a report exists. The timer and stop control appear only during [recording](../quality/debugging.md).

Pass `options` to choose built-in actions and `extra` to add your own. This Kotlin example offers recording and a text size control.

```kotlin
DebugControls.install(
    activity,
    options = setOf(DebugControls.Option.DEBUG),
    extra = listOf(DebugControls.Choice("Text size") { openTextSize() })
)
```

For applet actions alone, pass `options = emptySet()` with `extra`. To omit the menu, remove the installation call and its Settings entry.
