# Accounts and saved work

## Launch and upgrades

Protect saved work before changing storage. Distinguish missing, empty, damaged and conflicting records. Preserve unreadable originals and backups. Never rebuild a damaged collection from just the entries that parsed. Keep uncertain data read-only. For a supported migration validate the source and replacement, preserve ownership and preferences, and ensure rollback after interruption. Check older stores as well as fresh installs.

If a saved account choice is missing or unreadable, show a neutral chooser, even with one profile. Never infer sign-in from saved records. New background permissions default off.

## Remembering an account choice

Track the account in use separately from the last choice confirmed on disk. A preference read can return the value in memory even after a failed save. Wait for the storage result off the UI thread. Match it to the choice that started the save so a late result cannot change a newer selection. Neither choice proves who is signed in.

If a verified account can still open, explain the consequence after the chooser closes. For example, "We couldn't save this choice. The app may open with your previous account next time." Keep any separate warning about damaged settings visible. Clear each warning only when its own problem is resolved.

With disposable profiles, save A, refuse the save of B and open another window. Restart the process and check which choice survived. Repeat with damaged settings. Check both warnings and require fresh proof before showing private content in either window.

## Sign-in and removal

Separate active profiles, interrupted sign-ins and pending or completed removals. Mark a new slot exposed before showing it. On cancel restore the prior selection without clearing its preferences, drafts or browser data. Only an unused slot created by that attempt and never shown qualifies for cleanup. End the intent on failure, timeout or departure. Missing proof or a closed page cannot establish sign-out.

Keep removed handles outside all selectable, fallback and interrupted lists. Treat unexplained traces as unrecognized data. Show a stored private request only to its freshly proven owner. Name that account and check again on acceptance. Never let a later sign-out consume an earlier page's expired intent. For a restart-sensitive operation persist and verify its intent and scope before the first change. Require confirmed clearance before reusing the affected stores. If a protective copy or marker fails, explain the failure and change nothing.

For destructive changes confirm the exact account and scope at the tap. For restart-sensitive removal verify durable intent before changing stores, cancel dependent work and block reuse. A restart requires a fresh decision. Never apply an old removal to newer data.

Follow [profile removal](../website/authentication.md#multiple-sign-ins) for browser data. Verify each store and the cleared marker before reporting removal or allowing reuse. Keep incomplete removals out of account choices. Offer a safe way to finish without exposing private details.

## Offline edits

Keep deliberately saved local work distinct from a command that might already have reached the site. Show saved, unsaved and [unconfirmed](../interactions/recovery.md) separately under current proof. Derive any waiting count from those records. Reconnect restores eligible reads only. For unsent work recheck the owner, destination, latest revision and attachments, then offer an explicit submission. Recover an earlier attempt first. If a design requires automatic sends or private reading without proof, flag the conflict before implementation. Never make a queue of executable clicks.

Test disconnection before saving, after local acknowledgement and after dispatch. Restart offline, reconnect twice and switch accounts. Verify the visible count, unchanged drafts and zero duplicate sends.

## Drafts and edits

Keep Undo bound to the same owner, item and revision. Recheck owner, item, revision and consent when a timer fires. Include delayed search and debounced saves. Cancel on any mismatch.

Restore the draft for the correct owner, item and purpose before enabling autosave. Protect existing work on read failure. Preserve input and attachments during layout changes. End input on proof loss. Reject saves and callbacks from superseded revisions. On conflict reread and ask before replacing newer work. Show failed saves and preserve a recoverable copy.

Check the final recipient, text and attachments before sending. Require valid uploads and offer reselection for expired grants. Clear only the confirmed submitted revision or an explicit discard. Recover [receipts](../interactions/recovery.md) before another send.

For the document client use get and put with expected revisions. Keep JSON values within 32,768 bytes, track keys explicitly and write an empty state to clear a draft.
