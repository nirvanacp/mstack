# Private Android release

Use this route only for an explicit private release request with the Moksha release tool. Confirm the owner's [versions](../foundations/repository.md#versions), identity and reviewed clean revisions. Ordinary development uses the [default Dev build](building.md).

## Unsigned verification

Export `APPLET` as the absolute applet root and `MOKSHA_REFERENCE_APK` as the path to a trusted signed production Moksha APK for Lite verification. In the matching Moksha checkout run `npm run release:applet -- help` and `npm run release:applet -- check "$APPLET"`. This checks both variants. Report revisions and resolve failures. Never install these outputs. Agents may run only help and unsigned check modes.

## Developer handoff

Only the developer handles setup, credentials, keys, Keychain, signing, encrypted backups and publication. Confirm there is no previous signing identity before first enrollment. For an existing app never use `--first`. If enrollment is missing the developer restores the original key and runs `npm run release:applet -- setup "$APPLET" "$TRUSTED_APK"` with a trusted previous signed Standalone APK. Store passwords separately from backups.

Give the developer the verified working directory and environment. The developer personally runs `npm run release:applet -- sign "$APPLET"` in macOS Terminal, reviews the inputs and types `SIGN`. Ask only for the completed archive directory. Verify SHA256SUMS, source revisions, package, version, code and certificate against the approved build and previous APK where applicable. Stop on mismatch. Keep APKs private. Signing grants no installation or upload permission.

## After the release merge

Open a release pull request from `develop` to `main` only on request. After the maintainer merges, fetch `origin main`. Identify the actual merge in that history and compare its tree with the applet revision in the signed archive. Stop if they differ.

Check `git ls-remote --tags origin` for `v<versionName>`. If missing, give the developer the annotated tag and single-tag push commands for the verified full merge SHA. Only the developer creates or pushes tags. Never move, delete or reuse a published tag. Verify the remote target using the line ending in `^{}` for an annotated tag. Report the version, code, merge SHA, tag target and gaps. Leave the release open if the tag is missing or wrong.
