# Command receipts and recovery

Share one durable attempt record across all entry points for the same owner and effect. Answer each tap immediately. Keep unresolved status on its item across screen recreation.

Persist uncertainty before handing text to the site, including a manual handoff. Before every `perform`, even a scroll or a navigation command, save the full key durably under the verified owner. Keep `context`, `command`, `target`, `submissionId`, `attemptId` and `beforeRevision`. Give each new gesture fresh IDs.

Recover one entry at a time after a lost reply and whenever a context opens with the original account verified. Never wait for a conflict. If review is already recorded locally, repeat `markReviewed(key)`. Otherwise call `lookup(key)`.

| Result | Next step |
| --- | --- |
| Lookup failed | Keep the entry for later. If storage is unreadable, keep the draft and show "Not confirmed". |
| No receipt | Retire a known refusal before grant once settled. Absence alone settles nothing. Keep an unresolved attempt blocked locally until a matching final result or informed review. |
| `dispatched` | Wait for settlement. The host refuses review. After process death the next receipt request for the applet treats interrupted dispatches as uncertain. |
| `confirmed` | Apply the [result](confirmation.md) once. |
| `rejected` or `cancelled` | Revert optimistic state and retain the draft. |
| `uncertain` | Reverify the owner and read the site independently, by original submission ID if possible. Lookup cannot reconstruct missing evidence. If a write remains unclear, preserve the draft, explain what may have happened and wait for acknowledgement. |

Checking again only reads. Require evidence naming this attempt, effect and exact target. An identical older comment or a generic membership badge proves nothing. Otherwise let the person review that attempt after seeing the exact item under the same proof. Opening a page or dismissing a notice leaves the attempt unconfirmed. Acknowledgement never establishes success.

For an existing reviewable receipt, record review locally before calling `markReviewed(key)` under the same proof. Remove the entry after success. If the reply is lost, retry that exact review call. Lookup after review returns `conflict`.

A dispatched or uncertain receipt blocks new submissions for that owner's command and target. On `conflict`, check the earlier result. Review releases the target without sending input. Never resubmit a `cancelled` or `uncertain` command. A new gesture can start a new submission after review. Explain any uncertainty first. Fresh IDs can duplicate a send or undo a toggle.

The host allows 4,096 unreviewed receipts across all states per applet, profile and account. Each applet can have 64 dispatched receipts and 256 dispatched or uncertain combined across all owners and contexts. Android reports grant failures at these limits as `serviceFailure`. Review remains available. Never mark a result reviewed just to free space.
