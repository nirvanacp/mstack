# Accessibility

Give controls an accessible name, role and state. Keep touch targets at least 48 by 48 dp and separate conflicting gestures. Provide an alternative to swipe-only commands. Pair color with text or shape.

For a modal sheet in the same Compose tree, apply `Modifier.clearAndSetSemantics { }` to the covered content while open. Give a dismissible scrim a named Close action. If a card announces a value twice, use `clearAndSetSemantics` on the redundant label and preserve each independent button's action.

Walk the screen with a reader and large text. Check traversal order, sheet focus, restored focus after Back and announcements for errors. Hide placeholder rows and inactive content from accessibility.

For a link inside a row, open it on tap release. Let a long press open the row menu and cancel the link tap. Check both gestures on the link text.
