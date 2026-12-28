# Verification

For documentation alone check paths, links and the affected instructions. For implementation use the owner's scripts first. In the applet directory run `moksha applet check .` after source edits and `moksha applet build .` for executable changes. For a manifest change prepare bindings first. Service changes need [module checks](../servelets/verification.md). A successful build leaves device behavior unverified.

For browser changes, check [trust in the APK](../distribution/upgrades.md#browser-trust-in-the-apk) separately from [switching browsers](../foundations/moksha-settings.md#check-both-engines) on the device. Report the result of the affected journey for each engine and explain any gaps.

For page adapter edits the CLI bundles `page.ts` without checking TypeScript types. Run a separate type check, such as `tsc --noEmit` with a project configuration that includes `page.ts` and resolves `@moksha/page`.

For an affected journey exercise entry, visible result, Back and a relevant interruption. Use [fixtures](fixtures.md) for effects and [visual review](visual-review.md) for UI. Follow [device rules](../distribution/installation.md). Separate observed behavior from untested cases. For read-only analysis report existing evidence without mutating the project.

For changes involving commands or effects check [receipt recovery](../interactions/recovery.md) on a fixture. Repeat a scroll command and check that reviewed entries clear. Disconnect after dispatch and switch owners before lookup. In a separate run, stop the process after a send starts. Restart with the original account and verify that a refused submission does not stall cleanup, the user sees any uncertain write and no second send occurs. Open a second context and check that recovery starts when proof returns, without waiting for a conflict.
