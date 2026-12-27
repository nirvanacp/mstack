# Upgrades

Compare a fresh scaffold of the approved target with the existing manifest, dependencies, launcher entries and generated bindings. Keep the application ID and signing identity stable. Preserve local source changes outside generated directories.

In an existing applet's main Android manifest, set `android:launchMode="singleTop"` on `applet.MainActivity` so a relaunch reuses the current session when that activity is already at the top of its task.

For the dual-engine SDK, add the Mozilla Maven repository to dependency resolution, restricted to `org.mozilla.geckoview`. Copy the repository and ABI filters from a fresh starter. React Native declares repositories in the root Android build script. Install Android SDK Platform 37.2 and use `compileSdk { version = release(37) { minorApiLevel = 2 } }` in its app module. Keep the minimum and target SDKs unchanged. Other targets use the Gradle settings file for repositories. Both engines ship together. Compare installed size on the target architecture and keep GeckoView current through SDK upgrades. Replace old app-specific settings bridges with the [SDK action](../foundations/moksha-settings.md).

Check both a clean build and an in-place upgrade with disposable saved data. Exercise interrupted submissions, service migrations and session recovery. If the old data cannot be read, stop before destructive recovery and report the affected state.
