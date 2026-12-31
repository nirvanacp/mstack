---
name: mstack-action
description: Build native interactions such as likes, saves, follows, comments and replies, handle local edits or recover a lost result.
---

# Implement a command, recover a lost reply or handle a local edit

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Start at the person's gesture and name the outcome. Distinguish a [local edit](../../references/data/persistence.md), navigation, a website toggle and a one-time send. Trace the current implementation through the screen, declaration, page adapter and result. For a requested working interaction include submission unless the scope ends earlier.
2. For website changes [build the action](../../references/interactions/commands.md#one-gate-for-website-changes). Check the [installed API](../../references/foundations/sdk-discovery.md). Use the same pending state across controls for one resource. Define [independent evidence](../../references/interactions/confirmation.md) before dispatch.
3. Track [receipts](../../references/interactions/recovery.md) for every command. Reconcile a lost reply or interrupted page move before offering any retry. Keep unfinished work with its original owner.
4. Run the [applicable checks](../../references/quality/verification.md). For a requested change, verify that the ordinary path stays in the applet, dispatches once and agrees with the next independent read. If the desired state already holds, expect no input. Try a duplicate tap, rejection, account change and document replacement. Record any fallback trigger and what remains unverified.

## Expected result

A working native action with visible feedback and recovery, or the precise missing step and evidence needed to finish it.

## Consult as needed

- [commands](../../references/interactions/commands.md)
- [confirmation](../../references/interactions/confirmation.md)
- [persistence](../../references/data/persistence.md)
