# Debugging

Get consent on the affected installation. In a new starter, open [Moksha Settings](../foundations/moksha-settings.md) and select "Record a debug session". Confirm the recording and reproduce once with synthetic data. Starting reloads the applet. Stop before inspecting the report. A run also stops on close or after 30 minutes.

For an authorized local archive run `moksha report run.zip --json`. Check dropped events and gaps before correlating operation and parent IDs. Compare client and renderer durations. A missing reply cannot settle a write. Use [recovery](../interactions/recovery.md).

Preview before sharing. Reports expire locally after 24 hours. Deletion revokes local grants but cannot recall copies. Cancel the chooser for routine checks and remove temporary synthetic reports.

## Troubleshooting specific symptoms

If an emulator returns to Home before the applet can record a session, check the process exit reason for that launch. A Chromium abort while creating an OpenGL ES context can point to the emulator's graphics driver. Compare the baseline and candidate on the same journey with the same WebView and graphics settings. A failure on both builds alone does not identify the cause.

If permitted, cold boot the assigned emulator with software graphics, keep its data and retry the same APK. Confirm which renderer actually ran. Report where startup reached in each mode. For [frame comparisons](performance.md), run both builds again with the same renderer.

When only the installed app fails, check for physical touches during scripted input and trace the caller of the unexpected page change in an authorized debuggable build. After an incremental build reports a missing field or method, run a full compile of the affected toolkit before handing over the APK. For a Kotlin NoSuchFieldError rebuild without incremental compilation and open every page using the changed class.
