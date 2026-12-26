# Debugging

Get consent on the affected installation. In a new starter, open "Accessibility settings" and select "Run in debug mode". Confirm the recording and reproduce once with synthetic data. Starting reloads the applet. Stop before inspecting the report. A run also stops on close or after 30 minutes.

For an authorized local archive run `moksha report run.zip --json`. Check dropped events and gaps before correlating operation and parent IDs. Compare client and renderer durations. A missing reply cannot settle a write. Use [recovery](../interactions/recovery.md).

Preview before sharing. Reports expire locally after 24 hours. Deletion revokes local grants but cannot recall copies. Cancel the chooser for routine checks and remove temporary synthetic reports.

## Accessibility menu

The in-app menu is optional. In the Android activity, call `DebugControls.install(activity)` once during setup. Open the menu with `DebugControls.showSettings(activity)` when the user selects the Accessibility row in Settings. To omit the menu, remove both the installation call and its entry point.

The default options are `DEBUG`, `REPORT` and `DELETE`. Report and delete actions appear when a report exists. To choose a subset or add applet actions, pass `options` and `extra` at installation. For example, this Kotlin applet offers recording and a text size control.

```kotlin
DebugControls.install(
    activity,
    options = setOf(DebugControls.Option.DEBUG),
    extra = listOf(DebugControls.Choice("Text size") { openTextSize() })
)
```

Use `options = emptySet()` for applet actions alone. The timer and stop control appear only during recording.
