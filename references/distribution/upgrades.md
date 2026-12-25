# Upgrades

Compare a fresh scaffold of the approved target with the existing manifest, dependencies, provider flavors, launcher aliases and generated bindings. Keep the application ID and signing identity stable. Preserve local source changes outside generated directories.

In an existing applet's main Android manifest, set `android:launchMode="singleTop"` on `applet.MainActivity` so a relaunch reuses the current session when that activity is already at the top of its task.

Check both a clean build and an in-place upgrade with disposable saved data. Exercise interrupted submissions, service migrations and Lite reconnect. If the old data cannot be read, stop before destructive recovery and report the affected state.
