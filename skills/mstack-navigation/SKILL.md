---
name: mstack-navigation
description: Fix Back, return position, deep links or website transitions.
---

# Fix Back, return position, deep links or website transitions

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

When a transition moves a browser document, [trace one interruption](../mstack-reactive/SKILL.md) and check what can still publish.

1. Trace the affected journey, such as opening a detail and returning to its list. Determine whether the applet, a platform overlay or the site currently owns the transition. Capture the row key and offset before leaving.
2. Apply the [navigation rules](../../references/design/navigation.md) and [motion principles](../../references/design/motion.md). Restore only after the matching data arrives. Cancel superseded transitions and handle a vanished item. For site visits observe dismissal before resuming private work.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

A route trace covering Back, cancellation and a changed list.

## Consult as needed

- [same-document moves](../../references/website/browser-contexts.md#same-document-moves)
- [website handoff](../../references/website/website-handoff.md)
- [sdk discovery](../../references/foundations/sdk-discovery.md)
