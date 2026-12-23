# Building

Run `moksha doctor` and use matching local dependencies. Rebuild through the CLI after page or manifest changes. Run `moksha applet build . --json` for Standalone, add `--runtime shared` for Lite or `--runtime all` for both. Inspect the artifacts array and each APK manifest.

Keep diagnostics on implementation and the embedded and shared providers on standaloneRuntimeOnly and liteRuntimeOnly respectively. Verify one provider per APK. Release verification requires both variants and the approved public runtime certificate digest. Never use a development identity for release.
