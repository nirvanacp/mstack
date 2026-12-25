# Visual review

Inspect the running screen with short, long and missing content. Compare launch, refresh and return with the same data. Check keyboard insets, system bars, clipping, touch feedback, large text and focus order. Confirm Back works with a sheet open. In starters that install Debug controls, check the top bar in both layout directions. The Debug button takes 48 dp plus a 12 dp margin at the end edge.

Check SVG icons with several shapes on Android 11. Compose's `PathParser` passes a relative `m` after `z` to Android, which can measure it from the last point drawn. Use an absolute `M` instead. For a shape starting at `M2 3`, write `z M6 4` for `z m4 1`. A newer emulator can miss this error.

Use synthetic content for captures. Describe the exact state and defect. Recheck after correction at the same dimensions. A layout inferred from source is still unverified on device.
