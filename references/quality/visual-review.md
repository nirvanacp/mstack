# Visual review

For a new applet or redesign, compare the first viewport, main destination and return with the [planned journey](../design/direction.md#specify-the-mobile-journey). Inspect them together before reading code. Trace [entries and exits](../design/journeys.md) and compare the selected [themes](../design/themes.md#check-the-result). Check a full theme switch only when the applet offers one.

- Can you identify the content, current destination and next action at a glance? If a toolbar of text commands dominates, move infrequent actions into context and give the primary action a clear target.
- Does each destination fit its task? Compare a populated screen with its missing-image state. If both look like the same stack of labels, check the available imagery, grouping, type hierarchy and controls. A text-led design can succeed through typography and space.
- Tap the primary target on a slow load and on a warm return. Check feedback, selection, continuity and restored position. Compare every visible [website visit](../design/direction.md#website-visits) with the plan, including paths triggered by timeouts.

Report the visible result separately from functional success. Name a specific choice that worked and the most consequential weakness you observed, if any. During implementation, correct mismatches and inspect the same states again before reusing the design. If only source or a build is available, leave visual quality unverified.

Inspect the running screen with short, long and missing content. Compare launch, refresh and return with the same data. Check keyboard insets, system bars, clipping, touch feedback, large text and focus order. Confirm Back works with a sheet open. Check the top bar in both layout directions. Use the full width for the applet's own controls.

If the applet offers the [Accessibility menu](../design/accessibility.md#in-app-menu), open it from the applet's settings. Switch Android appearance with the applet theme held fixed where possible. Check the dialog and its prompts follow the system. Check a single action still opens a list. Check that TalkBack offers the same actions on the dialog heading as the visible list. Dismiss the dialog and check where focus returns. During a consented debug run, check that the timer opens the recording controls and disappears when recording stops.

When the menu is omitted, check for a stray entry, launcher or toolbar gap. Screen reader and touch checks still apply.

Check SVG icons with several shapes on Android 11. Compose's `PathParser` passes a relative `m` after `z` to Android, which can measure it from the last point drawn. Use an absolute `M` instead. For a shape starting at `M2 3`, write `z M6 4` for `z m4 1`. A newer emulator can miss this error.

Use synthetic content for captures. Describe the exact state and defect. Recheck after correction at the same dimensions. A layout inferred from source is still unverified on device.
