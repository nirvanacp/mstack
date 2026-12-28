# Upgrades

Compare a fresh scaffold of the approved target with the existing manifest, dependencies, launcher entries and generated bindings. Keep the application ID and signing identity stable. Preserve local source changes outside generated directories.

In an existing applet's main Android manifest, set `android:launchMode="singleTop"` on `applet.MainActivity` so a relaunch reuses the current session when that activity is already at the top of its task.

Remove the Mozilla Maven repository if only GeckoView needed it. Keep the starter's ABI filters. The React Native starter uses Android SDK Platform 37.2 and `compileSdk { version = release(37) { minorApiLevel = 2 } }` in its app module. Keep the minimum and target SDKs unchanged.

Copy the asset source sets from a fresh starter. Keep the Lite entries and add `standaloneDeveloper` and `standaloneRelease`. Each variant reads `build/generated/moksha/<variant>Assets` from the project root. In React Native's `android/app/build.gradle`, use `../../build/generated/moksha/<variant>Assets`. If they are missing, a Standalone developer build warns and can use only WebView. A release build fails.

For developer builds, the packaged CLI reads the Moksha (Dev) APK at `MOKSHA_RUNTIME_APK`. The workspace CLI reads the one built in the Moksha checkout. Release builds use the installed Moksha certificate digest in `MOKSHA_RUNTIME_RELEASE_SHA256`. Release builds and Lite fail without a signer. A Standalone developer build warns and uses only WebView. Replace old settings bridges with the [SDK action](../foundations/moksha-settings.md).

Check both a clean build and an in-place upgrade with disposable saved data. Exercise interrupted submissions, service migrations and session recovery. If the old data cannot be read, stop before destructive recovery and report the affected state.
