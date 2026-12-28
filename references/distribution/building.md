# Build the applet

Run `moksha doctor` and use matching local dependencies. In the manifest directory run `moksha applet check .` and `moksha applet build . --json` without a runtime flag. Rebuild after page or manifest changes. If the project wraps the CLI, check that its script builds only the default applet.

For an existing project check the [trust assets and signer source](upgrades.md) before relying on [GeckoView availability](../foundations/moksha-settings.md#browser-availability).

Expect one Dev APK with the embedded renderer. Check the reported artifact and [application identity](identity.md) against the APK manifest. If the build returns extra packages, stop before installation and resolve the mismatch. Follow the owner's separate release procedure only for a release request. Never use a development identity for release.
