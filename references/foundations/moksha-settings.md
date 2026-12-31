# Moksha Settings

A person signed out of the website still needs to change browsers. Give the applet its own entry to "Moksha Settings". Keep it available during startup, sign-in and recovery, even if the site has no settings page. An Accessibility menu can offer a second shortcut. Keep website preferences and account checks separate.

## Design the entry and screen

For a signed-out or independent flow, prefer a gear at the trailing edge of the applet header. Give it a 48 dp touch target, a "Moksha Settings" accessibility label and enough contrast in every supported applet theme. Keep it clear of the status bar and website controls. The starter demonstrates this pattern. The SDK leaves the layout and icon choice to the applet.

A settings screen should show the current choices at a glance. Group browser choices as radio rows, mark the applet default and explain separate sign-ins before reopening. Put the debug switch and recording controls in their own section. Let people reset one preference without changing the other. Keep Back available and check that long labels wrap at large text sizes.

## Connect the screen

Call `DebugControls.install(activity)` once during Activity setup, before opening a session. The starter already does this. Open the native panel directly from a tap.

| Screen | Call |
| --- | --- |
| Kotlin or Java | `computer.nirvana.moksha.runtime.MokshaSettings.show(activity)` |
| Flutter | `showMokshaSettings()` from `package:moksha/moksha.dart` |
| React Native | `showMokshaSettings()` from the same module as `openNative` |

For TalkBack and custom actions see [the in-app menu](../design/accessibility.md#in-app-menu).

## Bundled licenses

If the applet's SDK includes the offline viewer, use the "Licenses" section in Moksha Settings. No custom screen is needed. Package each notice as a UTF-8 `.txt` file directly under `assets/licenses/` in the APK. Choose a readable filename. For example, Settings lists `Example_Font.txt` as "Example Font".

Each file can contain at most 131,072 UTF-16 code units. The viewer shows an error for blank, unreadable or oversized notices. Check the built applet offline and scroll to the end of each notice.

## Declare defaults

Place these entries inside the main Android manifest's `application` element. The starter uses the platform defaults.

```xml
<meta-data android:name="moksha.browserEngine" android:value="webview" />
<meta-data android:name="moksha.debugMode" android:value="false" />
```

Choose `webview` or `gecko`. Debug mode offers a [recording](../quality/debugging.md) at process startup. A person must confirm each recording. Moksha reads each saved choice first, then the installed default. "Use applet default" removes that override. Keep this state out of website storage and UI state.

## Browser availability

Both builds support Android System WebView. Neither bundles GeckoView. The applet checks the installed Moksha package and certificate before loading GeckoView into its own processes. An existing Standalone applet with the [trust file](../distribution/upgrades.md) can offer GeckoView after the user installs matching Moksha and reopens the applet. Lite always needs Moksha for its renderer.

If Moksha is missing, has the wrong signer or is too old, Settings explains why GeckoView is unavailable. Standalone falls back to WebView and keeps the preference. WebView cannot replace a missing Lite renderer. Reopen the applet once the problem is fixed. A failed engine start also requires a restart before retrying.

GeckoView uses noticeably more memory than WebView. Updating or removing Moksha closes applets running GeckoView. Their data stays in the applet.

## Check both engines

Verify WebView on the [default Dev build](../distribution/building.md). Check whether Moksha Settings enables GeckoView. This requires a matching, compatible Moksha (Dev) installation even when the APK contains the trust file. If the option is disabled, record the reason shown and report the switch untested. Do not install a companion for this check.

When both engines are available, save drafts and switch in the same applet. After the Activity reopens, check which browser Settings marks as active. The saved preference can differ. Check live rows, a visible site visit, Back, process restart and switching back. Expect separate sign-ins. Wait for fresh [account proof](../website/authentication.md) and reconcile any outstanding [receipt](../interactions/recovery.md) before another submission.

Both engines run the page agent. GeckoView lacks socket taps, binary page file transfer, popups, protected media prompts, forced autoplay, explicit audio mute, profile flush and isolated outside links here. Check operation results and offer another path when needed. Never silently switch engines to complete an action. For an existing build follow [upgrades](../distribution/upgrades.md).
