# Accounts and saved work

## Launch and upgrades

Launch reads applet records. Never rewrite them on startup, even to refresh a name, tidy files, migrate a format or finish a removal. Keep refreshed labels in memory. Treat restored UI state as old input. Drop unowned private text and requests.

Enumerate stored keys, including gaps. Protect originals before recovery. An empty preferences map can indicate damage. Validate complete files including types and end of input. If protection fails or validity is uncertain, block all writers, including reminders, defaults and cleanup, until deliberate recovery.

Decode entries separately. Distinguish absent, successfully empty, unreadable and contradictory data. Set aside only suspect entries in memory, reserve their keys and preserve the original bytes. Let people use independently verified entries. Never rewrite a damaged collection by saving the rows that parsed. Reconcile companion indexes, files and recovery copies before changing anything. Unexplained files are saved data, never a sign-in.

For a missing or invalid selection show a neutral chooser even with one account. Defer repairs to a deliberate change after selection. Check the oldest and last released writer and reader for legitimate omissions. Preserve historical defaults and explicit choices. New background permissions default off. On an authorized change, verify the replacement by reading it back before retiring any original or backup.

Before opening Android preferences check both the primary file and its .bak for existence. Validate the backup with the platform's types through end of input before the framework can promote it. A parser that skips malformed lines is for inspection only. Re-encoding healthy values changes their damaged neighbors. Keep a damaged document read-only. Store deliberate edits separately only if their ownership and revision can be established independently.

Keep safe fallback values and a pending repair in memory. Theme migration, cache trimming and offered defaults wait for selection and a deliberate change. Preserve historical intervals, cutoffs and per-item switches. Check background consent before each request in a batch. A missing account choice always goes to the chooser, even if an older reader selected the first account.

Exercise upgrades with the oldest store ever written, the actual installed build and the current format. Include omitted fields, one malformed sibling, duplicate keys, an unreadable index and interrupted saves. Check unchanged bytes on launch, usable healthy entries and the correct destination after proof.

## Remembering an account choice

Track the account in use separately from the last choice confirmed on disk. A preference read can return the value in memory even after a failed save. Wait for the storage result off the UI thread. Match it to the choice that started the save so a late result cannot change a newer selection. Neither choice proves who is signed in.

If a verified account can still open, explain the consequence after the chooser closes. For example, "We couldn't save this choice. The app may open with your previous account next time." Keep any separate warning about damaged settings visible. Clear each warning only when its own problem is resolved.

With disposable profiles, save A, refuse the save of B and open another window. Restart the process and check which choice survived. Repeat with damaged settings. Check both warnings and require fresh proof before showing private content in either window.

## Sign-in and removal

Separate active profiles, interrupted sign-ins and pending or completed removals. Mark a new slot exposed before showing it. On cancel restore the prior selection without clearing its preferences, drafts or browser data. Only an unused slot created by that attempt and never shown qualifies for cleanup. End the intent on failure, timeout or departure. Missing proof or a closed page cannot establish sign-out.

Keep removed handles outside all selectable, fallback and interrupted lists. Treat unexplained traces as unrecognized data. Show a stored private request only to its freshly proven owner. Name that account and check again on acceptance. Never let a later sign-out consume an earlier page's expired intent. For a restart-sensitive operation persist and verify its intent and scope before the first change. Require confirmed clearance before reusing the affected stores. If a protective copy or marker fails, explain the failure and change nothing.

Route every removal through one warning. Require fresh confirmation for the named target. Recheck its identity and scope at the tap. Persist and read back a versioned deletion record with the exact target and generation before changing anything. Stop on failure. Block reopening that target and cancel its notices, jobs and renewals. Only the process that received the tap may act. After restart or upgrade require a new decision, even for a current record. Never apply an old marker to newer work.

Follow [profile removal](../website/authentication.md#multiple-sign-ins) for browser data. Verify each store and the cleared marker before reporting removal or allowing reuse. Keep incomplete removals out of account choices. Offer a safe way to finish without exposing private details.

## Offline edits

Keep deliberately saved local work distinct from a command that might already have reached the site. Show saved, unsaved and [unconfirmed](../interactions/recovery.md) separately under current proof. Derive any waiting count from those records. Reconnect restores eligible reads only. For unsent work recheck the owner, destination, latest revision and attachments, then offer an explicit submission. Recover an earlier attempt first. If a design requires automatic sends or private reading without proof, flag the conflict before implementation. Never make a queue of executable clicks.

Test disconnection before saving, after local acknowledgement and after dispatch. Restart offline, reconnect twice and switch accounts. Verify the visible count, unchanged drafts and zero duplicate sends.

## Drafts and edits

Keep Undo bound to the same owner, item and revision. Recheck owner, item, revision and consent when a timer fires. Include delayed search and debounced saves. Cancel on any mismatch.

Key drafts by owner, purpose and item. Name drafts consistently in the list, editor and exit prompt. Restore before enabling edits or autosave. Compare changes with opening text or the last acknowledged deliberate save. Autosave never moves that baseline. Close unchanged work without prompting. Clearing text leaves the saved copy intact. A failed read leaves autosave and editing off, even during retry. Dispose of the previous editor's attachment bindings on replacement without deleting its saved files. Restoration is never an edit. Preserve unknown fields and attachments. Cancel old callbacks when replacing an editor.

Serialize saves. Bind owner, destination and revision before waiting and recheck on retry. Compare exact links including port and fragment. On revision conflict reread and ask before replacing newer work. Ask before overwriting any filled field. Report imported, duplicate, invalid and over-capacity counts separately. Keep the editor open until acknowledged storage or an explicit exit. On failure retain the words and warning, allow closing and show how to reopen. Before queuing final Save or Delete, close that revision to lifecycle saves. Keep a recovery copy until the replacement has been stored and checked or the person explicitly discards it. Clear only the confirmed submitted revision or an explicit discard. Recover [command receipts](../interactions/recovery.md) before another send.

Keep local draft, uploaded attachment, remote draft and sent result separate. Identify sender, recipients, reply target and attachment set in the revision. Preserve formatting and unfinished input during local layout changes. Apply text changes as edits arrive. Before a deliberate close, finish IME composition and capture the final revision before detaching the field. On proof loss end input immediately and reject late commits. Test an active keyboard correction, rotation and immediate Back. Do not include uncommitted text in a send. Recheck recipient changes and require the person to inspect the final preview. Keep submission unavailable while a required file is missing, uploading or unconfirmed. If a grant expires, offer reselection. A grant alone cannot restore a draft attachment after restart.

For the document client use get and put with expected revisions. Keep JSON values within 32,768 bytes, track keys explicitly and write an empty state to clear a draft.
