# Moksha Settings

A person signed out of the website still needs to change browsers. Put a labelled "Moksha Settings" entry in the applet's own menu or home screen. Keep it available during startup, sign-in and recovery, even if the site has no settings page. An Accessibility menu can offer a second shortcut. Keep website preferences and account checks separate.

## Connect the screen

Call `DebugControls.install(activity)` once during Activity setup, before opening a session. The starter already does this. Open the native panel directly from a tap.

| Screen | Call |
| --- | --- |
| Kotlin or Java | `computer.nirvana.moksha.runtime.MokshaSettings.show(activity)` |
| Flutter | `showMokshaSettings()` from `package:moksha/moksha.dart` |
| React Native | `showMokshaSettings()` from the same module as `openNative` |

For TalkBack and custom actions see [the in-app menu](../design/accessibility.md#in-app-menu).

## Declare defaults

Place these entries inside the main Android manifest's `application` element. The starter uses the platform defaults.

```xml
<meta-data android:name="moksha.browserEngine" android:value="webview" />
<meta-data android:name="moksha.debugMode" android:value="false" />
```

Choose `webview` or `gecko`. Debug mode offers a [recording](../quality/debugging.md) at process startup. A person must confirm each recording. Moksha reads each saved choice first, then the installed default. "Use applet default" removes that override. Keep this state out of website storage and UI state.

## Check both engines

Switch engines in the same installed applet. The Activity reopens. Save drafts before switching. Check live rows, a visible site visit, Back, process restart and switching back. Expect separate sign-ins. Wait for fresh [account proof](../website/authentication.md) and reconcile any outstanding [receipt](../interactions/recovery.md) before another submission.

Both engines run the page agent. GeckoView lacks socket taps, file transfer, popups, protected media prompts, forced autoplay, explicit audio mute, profile flush and isolated outside links here. Check operation results and offer another path when needed. Never silently switch engines to complete an action. For an existing build follow [upgrades](../distribution/upgrades.md).
