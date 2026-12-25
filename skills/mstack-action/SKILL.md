---
name: mstack-action
description: Implement a user gesture that changes local or website state.
---

# Implement a user gesture that changes local or website state

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Classify the effect as a reversible local edit, website toggle or one-time send. Capture target, owner and expected result at the gesture. Define independent success evidence before dispatch.
2. Share pending state between controls for the same resource. For a lost reply or a page move, follow [recovery](../../references/interactions/recovery.md) before considering a retry. Exercise duplicate taps, rejection and document replacement on controlled fixtures.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Each observed outcome and how the user can recover.

## Consult as needed

- [Installed API and toolkit](../../references/foundations/sdk-discovery.md)
- [commands](../../references/interactions/commands.md)
- [confirmation](../../references/interactions/confirmation.md)
- [persistence](../../references/data/persistence.md)
