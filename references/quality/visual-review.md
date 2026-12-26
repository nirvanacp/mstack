# Visual review

Inspect the running screen with short, long and missing content. Compare launch, refresh and return with the same data. Check keyboard insets, system bars, clipping, touch feedback, large text and focus order. Confirm Back works with a sheet open. Check the top bar in both layout directions. Use the full width for the applet's own controls.

If the applet offers the [Accessibility menu](../design/accessibility.md#in-app-menu), open it from the applet's settings. Switch Android appearance with the applet theme held fixed where possible. Check the dialog and its prompts follow the system. Check a single action still opens a list. Check that TalkBack offers the same actions on the dialog heading as the visible list. Dismiss the dialog and check where focus returns. During a consented debug run, check that the timer opens the recording controls and disappears when recording stops.

When the menu is omitted, check for a stray entry, launcher or toolbar gap. Screen reader and touch checks still apply.

Check SVG icons with several shapes on Android 11. Compose's `PathParser` passes a relative `m` after `z` to Android, which can measure it from the last point drawn. Use an absolute `M` instead. For a shape starting at `M2 3`, write `z M6 4` for `z m4 1`. A newer emulator can miss this error.

Use synthetic content for captures. Describe the exact state and defect. Recheck after correction at the same dimensions. A layout inferred from source is still unverified on device.
