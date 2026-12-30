# Verification

For documentation alone check paths, links and the affected instructions. For implementation use the owner's scripts first. In the applet directory run `moksha applet check .` after source edits and `moksha applet build .` for executable changes. For a manifest change prepare bindings first. Service changes need [module checks](../servelets/verification.md). A successful build leaves device behavior unverified.

## Build and first visit

Choose checks by scope and risk. Use [safe fixtures](fixtures.md) and [device rules](../distribution/installation.md). A feature request grants no permission to change real accounts.

- For a local fix reproduce the issue and check the correction and a nearby use of the changed component.
- For a feature exercise entry, action, visible result, interruption and return through the applet. Include [visual checks](visual-review.md) for UI changes.
- For a new applet or substantial rebuild check the starter and final Dev build with lint. Exercise the main journeys, accessibility, relevant account changes and [responsiveness](performance.md). Broaden coverage for explicit audits.

## Journey checks

The page bundle step does not check TypeScript. For page changes run a project type check that includes page.ts and resolves @moksha/page.

For browser changes, check [trust in the APK](../distribution/upgrades.md#browser-trust-in-the-apk) separately from [switching browsers](../foundations/moksha-settings.md#check-both-engines) on the device. Report the result of the affected journey for each engine and explain any gaps.

For private data check that delayed results cannot reveal another account’s content. For commands test refusal and a lost response on a fixture. Check [receipt recovery](../interactions/recovery.md) after restart, with no duplicate effect. Verify native completion separately from opening a fallback.

## Decide what is ready to install

Check package, signer and version against the installed build. Compare artifacts when versions match. Exercise [upgrades](../distribution/upgrades.md) with disposable data where relevant. Report observed results, remaining risks and untested cases. Verification grants no installation or publication permission.
