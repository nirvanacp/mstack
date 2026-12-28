# Work in an applet repository

Apply the owner's branch and publication policy. For applets using the Moksha development workflow, verify the actual Git root, remote, branch, HEAD and local changes before editing. Keep concurrent work in separate worktrees. Start a short task branch from `origin/develop`. Work directly on `develop` only on explicit request. Leave `main` and merges to the maintainer.

Use [applet commits](../../skills/mstack-commit/SKILL.md) for independently verifiable changes. Publish only on request. Normally open a pull request into `develop`. A direct push to `develop` needs explicit authorization for this task. Fetch the remote, inspect the complete outgoing range and stop on divergence, unexpected commits or rejection. Never force-push. Compare the remote branch SHA with the intended commit after pushing.

## Independent builds

Check the owner's README for the toolkit and dependencies. Use the project's installed packages for a published SDK. If the applet requires a source checkout, set `MOKSHA_HOME` to the absolute path of the matching [Moksha checkout](https://github.com/nirvanacp/moksha). Record the revision. Use JDK 17 and point `ANDROID_HOME` at the SDK with the project's required platform. Run `npm run setup` on first use in the platform root and `npm run build:local` after setup or SDK changes. Restore a missing guide there with `git submodule update --init -- mstack`.

Return to the applet root for the owner's checks and [default build](../distribution/building.md). Use the [device rules](safety.md) and respect stricter local approvals.

## Versions

Only the developer chooses versions. Confirm exact values for SDKs, dependencies, manifest formats and protocols and check compatibility before changing them. For a release obtain the exact Android `versionName` and positive `versionCode`. Check remote tags and earlier distributed builds. Require a fresh name and a higher code for the same production package. Preserve the applet ID and signer. Align package and lockfile metadata where they track the app version. Follow [private releases](../distribution/private-release.md) only when requested.
