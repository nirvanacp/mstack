# Verification

For documentation alone check paths, links and the affected instructions. For implementation use the owner's scripts first. In the applet directory run `moksha applet check .` after source edits and `moksha applet build .` for executable changes. For a manifest change prepare bindings first. Service changes need [module checks](../servelets/verification.md). A successful build leaves device behavior unverified.

## Build and first visit

For a new applet or substantial rebuild run the full [default Dev build](../distribution/building.md) with lint on the unchanged starter or baseline and again after the last commit on the final revision. Verify lint ran for the built variant. Run the owner's lint separately if needed. Before upgrading, match installed package, signer and version to known artifacts. Compare APK digests when builds share a version. Compare the candidate against the actual installed revision in project history. Record unknown provenance honestly. Verify the installed result again.

Inspect the [control and target](../interactions/commands.md#one-gate-for-website-changes) before pressing. Plan around side effects such as marking a message seen, playing sound or sending a receipt. Within existing authorization, continue directly to controlled interaction checks. Use [fixtures](fixtures.md) if a real change falls outside that scope. Distinguish what the fixture proved from what happened on the site.

After each install, use safe fixture content to swipe, switch tabs and open a row through the full app shell. Check the foreground app before each scripted input. Verify the visible result of each command. A press or an empty log proves nothing. Confirm each diagnostic started and finished. Run long checks in bounded foreground stages when a background result might go unnoticed. For delegated checks, verify progress and collect the final outcome before counting it. A silent worker or an exited launcher leaves the check open.

Exercise the full root in existing host simulations too. Press an image, avatar, quote, card and media target with zero, one and several retained pages. Repeat with the list empty, populated and hidden. A later full-size sibling can intercept every tap. Place an empty message below the controls or replace only the list body. Remove pointer handlers from idle overlay hosts even if they never consume a gesture.

Exercise each page kind in the installed app. Press real targets with different numbers of retained pages, including empty and loading states. Open each overlay on the first try after launch, press its controls and check the underlying page immediately after dismissal. Try typing without a second tap. Press every empty-state link and verify each declared command on an authorized fixture. Check the first page after an upgrade with a previously signed-in owner. Repeat timing-sensitive checks and report passes out of attempts. Interrupt a drag before fling, dismiss a sheet under a held key and tap twice at the same coordinates across a route change. Check that no old event triggers a new action.

Check the instrument before filing a defect. Confirm the active screen and build. Compare parsed output with the raw structure locally. Quoted text can change delimiters and a listed node can be absent from TalkBack. Verify focus with TalkBack. Keep private dumps out of evidence.

For a new applet measure [startup, first scroll and tab changes](performance.md) and check [store upgrades](../data/persistence.md#launch-and-upgrades) where applicable.

## Journey checks

For browser changes, check [trust in the APK](../distribution/upgrades.md#browser-trust-in-the-apk) separately from [switching browsers](../foundations/moksha-settings.md#check-both-engines) on the device. Report the result of the affected journey for each engine and explain any gaps.

For page adapter edits the CLI bundles `page.ts` without checking TypeScript types. Run a separate type check, such as `tsc --noEmit` with a project configuration that includes `page.ts` and resolves `@moksha/page`.

For an affected journey exercise entry, visible result, Back and a relevant interruption. Use [fixtures](fixtures.md) for effects and [visual review](visual-review.md) for UI. Follow [device rules](../distribution/installation.md). Separate observed behavior from untested cases. For read-only analysis report existing evidence without mutating the project.

For an interactive feature start on the real screen. Check that the keyboard action, menu and direct button reach the same command where offered. Confirm that the ordinary route stays in the applet and the change survives an independent read. Try an unsupported target and verify the fallback explains why it opens the site. Record native success and fallback success separately. A missing observation is an open check.

For changes involving commands or effects check [receipt recovery](../interactions/recovery.md) on a fixture. Repeat a scroll command and check that reviewed entries clear. Disconnect after dispatch and switch owners before lookup. In a separate run, stop the process after a send starts. Restart with the original account and verify that a refused submission does not stall cleanup, the user sees any uncertain write and no second send occurs. Open a second context and check that recovery starts when proof returns, without waiting for a conflict.

## Decide what is ready to install

For a large repair, isolate the smallest independently usable change that addresses installation blockers. Build, check and review it separately before adding unrelated fixes. Identify both artifacts so evidence cannot drift between revisions.

For each blocker compare the same journey on the installed build and the candidate using existing evidence or authorized checks. Record whether it is new, unchanged, improved or unknown. Describe the remaining risk and the faults the candidate fixes. An improvement can justify recommending the smaller change first. It cannot waive an unresolved safety requirement, authorize installation or turn an unverified case into a pass.
