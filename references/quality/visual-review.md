# Visual review

For a local fix, limit checks to the affected state and a nearby use of any shared control. For a new applet or redesign, compare the first viewport, main destination and return with the [planned journey](../design/direction.md#specify-the-mobile-journey). Trace [entries and exits](../design/journeys.md).

## Compare the rendered state

For each materially different journey with a reference, open the approved PNG beside the matching rendered state. Compare the visual hierarchy, [artwork bounds and crop](../design/composition.md#images-and-icons) and placement of the primary action. Even with matching fonts and colors, a taller illustration can push the action off screen.

- Can you identify the content, current destination and next action at a glance? If a toolbar of text commands dominates, move infrequent actions into context and give the primary action a clear target.
- Does each destination fit its task? Compare a populated screen with its missing-image state. If both look like the same stack of labels, check the available imagery, grouping, type hierarchy and controls. A text-led design can succeed through typography and space.
- Tap the primary target on a slow load and on a warm return. Check feedback, selection, continuity and restored position. Compare every visible [website visit](../design/direction.md#website-visits) with the plan, including paths triggered by timeouts.

For each inventory ID, match the viewport, insets, content state, scroll anchor, theme and font scale. Compare at the same logical width without stretching. Mark the first visible row, text baselines, image edges, control bounds and last reachable action. Record differences in dp when density is known. Otherwise compare proportions and wrapping. Trace each visible control to a working destination or an explicit gap. Repeat for variants that reuse the same component. A still cannot verify the gesture or timing.

Compare launch, refresh and return with the same data. Try short, long and missing content. Check for clipping at large text sizes and verify contrast over artwork in each affected [theme](../design/themes.md#check-the-result). Where switching is available, change themes mid-task.

On the running screen, open the keyboard where relevant. Do the keyboard or system bar insets hide the primary action? Check focus order, Back with a sheet open and the top bar in both layout directions. Use the full width for the applet's own controls.

## Settings and icons

Open [Moksha Settings](../foundations/moksha-settings.md) before signing in and after a failed connection. Switch Android appearance with the applet theme held fixed where possible. Check the settings screen and its prompts follow the system. With TalkBack, find the gear by its label, hear the selected browser and debug state, and check the recording shortcuts on the heading. Cancel an engine change and check the previous choice stays selected. Go back and check where focus returns. During a consented debug run, check that the timer opens the recording controls and disappears when recording stops.

When the optional Accessibility shortcut is omitted, check for a stray entry, launcher or toolbar gap. Screen reader and touch checks still apply.

Check SVG icons with several shapes on Android 11. Compose's `PathParser` passes a relative `m` after `z` to Android, which can measure it from the last point drawn. Use an absolute `M` instead. For a shape starting at `M2 3`, write `z M6 4` for `z m4 1`. A newer emulator can miss this error.

## Independent sample

Review a stable revision. Check for queued work that could restart edits. If edits are pending, use a separate checkout at the recorded commit. For a new applet or redesign, have someone other than the builder draw ten random completion candidates, or all if fewer. Place the drawing, flow text and matching render side by side. Compare each original image with the matching render and trace every control, state and return against the feature description and implementation. Watch the [transitions](../design/motion.md) in both directions. Record the sample and gaps. A mismatch reopens the full inventory for correction and another sample. Without independent review leave acceptance pending.

## Evidence and rechecks

Keep capture protections enabled. Use synthetic data for captures and renders. If screenshots are blocked, an isolated host render of the actual components with packaged fonts can reveal clipping and overlap. Label it as a host layout render. Leave device behavior, live navigation and [performance](performance.md) unverified until checked separately. Source or a successful build alone cannot establish visual quality.

Report the visible result separately from functional success. Name what worked and the most consequential defect, if any. After a correction, recheck the failing state at the same dimensions, text scale and theme before reusing the design.
