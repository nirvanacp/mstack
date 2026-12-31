# Work in an applet repository

Follow the owner's version control, version selection and distribution rules. Preserve unrelated changes. Get explicit permission before publishing.

## Independent builds

Use the project’s installed CLI and dependencies for a published SDK. For a source build use the matching Moksha checkout and its setup instructions. Set `MOKSHA_HOME` to its absolute path where required. After SDK changes rebuild local artifacts with `npm run build:local` there. Check that the applet resolves the intended CLI, packages and Android dependencies before relying on new behavior.

Run the owner's checks and the [default build](../distribution/building.md) in the applet. Follow [device safety](safety.md).

## Versions

Confirm versions with the owner before changing dependencies or release identifiers. Keep the package and signer consistent across upgrades.
