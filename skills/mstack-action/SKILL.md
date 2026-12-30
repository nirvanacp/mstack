---
name: mstack-action
description: Implement a command, recover a lost reply or handle a local edit.
---

# Implement a command, recover a lost reply or handle a local edit

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Distinguish local edits, navigation commands, website toggles and one-time sends. For website changes apply the [single write gate](../../references/interactions/commands.md#one-gate-for-website-changes). For local edits follow [persistence](../../references/data/persistence.md). Capture target, owner and expected result at the gesture. Define [independent success evidence](../../references/interactions/confirmation.md) before dispatch.
2. Share pending state between controls for the same resource. Track [receipts](../../references/interactions/recovery.md) for every command. Reconcile a lost reply or interrupted page move before offering any retry. Exercise duplicate taps, rejection and document replacement on controlled fixtures.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Each observed outcome and how the user can recover.

## Consult as needed

- [Installed API and toolkit](../../references/foundations/sdk-discovery.md)
- [commands](../../references/interactions/commands.md)
- [confirmation](../../references/interactions/confirmation.md)
- [persistence](../../references/data/persistence.md)
