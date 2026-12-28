# Upgrades

Compare a fresh scaffold of the approved target with the existing manifest, dependencies, launcher entries and generated bindings. Keep the application ID and signing identity stable. Preserve local source changes outside generated directories.

In an existing applet's main Android manifest, set `android:launchMode="singleTop"` on `applet.MainActivity` so a relaunch reuses the current session when that activity is already at the top of its task.

Remove the Mozilla Maven repository if only GeckoView needed it. Keep the starter's ABI filters. The React Native starter uses Android SDK Platform 37.2 and `compileSdk { version = release(37) { minorApiLevel = 2 } }` in its app module. Keep the minimum and target SDKs unchanged.

## Browser trust in the APK

Match the starter's asset source sets. Older projects with only Lite entries also need `standaloneDeveloper` and `standaloneRelease`. Each variant reads `build/generated/moksha/<variant>Assets` from the project root. In React Native's `android/app/build.gradle`, use `../../build/generated/moksha/<variant>Assets`.

For developer builds, the packaged CLI reads the Moksha (Dev) APK at `MOKSHA_RUNTIME_APK`. The workspace CLI reads the one built in the Moksha checkout. Release builds use the installed Moksha certificate digest in `MOKSHA_RUNTIME_RELEASE_SHA256`. Lite and release builds fail if the signer or packaged trust file is missing.

After changing source sets, run the [default Dev build](building.md) without cleaning first. Older builds can reuse a stale Gradle asset merge even when the CLI generates a new trust file.

Check `result.warnings` and `result.runtimeCertificateSha256` in the JSON. A non-null digest means the CLI verified `assets/moksha-runtime.txt` inside `result.apk` against the build inputs. With `null`, Standalone warns and runs only on WebView. If the file was generated but omitted, check the variant path and rebuild with a CLI that reruns the variant's asset merge.

## In-place upgrade

Replace old settings bridges with the [SDK action](../foundations/moksha-settings.md). Check both a clean build and an in-place upgrade with disposable saved data. Exercise interrupted submissions, service migrations and session recovery. If the old data cannot be read, stop before destructive recovery and report the affected state.
