# Upgrades

Compare a fresh scaffold of the approved target with the existing manifest, dependencies, provider flavors, launcher aliases and generated bindings. Keep the application ID and signing identity stable. Preserve local source changes outside generated directories.

Check both a clean build and an in-place upgrade with disposable saved data. Exercise interrupted submissions, service migrations and Lite reconnect. If the old data cannot be read, stop before destructive recovery and report the affected state.
