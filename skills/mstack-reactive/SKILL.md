---
name: mstack-reactive
description: Decide what runs, waits or stops when typing, switching tabs, refreshing a feed or changing accounts. Use for stale results, repeated loads and competing browser work.
---

# Coordinate a responsive screen

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md). Check the [installed toolkit](../../references/foundations/sdk-discovery.md). For a local layout fix go straight to [screen](../mstack-screen/SKILL.md).

1. Pick a gesture and an interruption. Decide what changes locally on the first frame. Keep text, selection, focus, scroll and Back usable during a slow read. Avoid replacing a valid list with a loading screen during refresh. Immediately hide data that loses [access](../../references/data/ownership.md).
2. Classify the work below. Write down its owner, resource, cancellation boundary and evidence of completion. Include the document and proof generation for private work. Recheck after every wait that permits a change of owner or target.
3. Choose the [document](../../references/website/browser-contexts.md#choosing-a-document) and [data lifetime](../../references/data/ownership.md). For Kotlin use the [implementation guide](../../references/stacks/kotlin/reactive.md). For Java Views see [replaceable reads](../../references/stacks/java/overview.md#replaceable-reads). Check the installed bindings for the selected toolkit.
4. [Measure](../../references/quality/performance.md) and [verify](../../references/quality/verification.md) the normal journey and the interruption. Include a cold miss, a warm return and loss of proof. Show the outcome and remaining gaps.

| Work | When demand changes | What can update the screen |
|---|---|---|
| Typing or local navigation | Update locally. Cancel obsolete reads and replace pending input. | Current editor, exact query, filters and attempt |
| Feed or detail | Keep stable item and occurrence keys. Stop hidden subscriptions unless a specific continuing task needs them. | An accepted revision under the [batch rules](../../references/data/pagination.md#accepting-a-batch) |
| Optional preview | Skip when busy. Cancel on input, owner loss or budget change. | Fresh matching display data only |
| Playback | Keep one intended player. Stop pending starts on interruption and follow [media rules](../mstack-media/SKILL.md). | Matching item and playback generation |
| Website effect | Follow [action recovery](../mstack-action/SKILL.md) before dispatch. Preserve the receipt if the screen leaves. | Confirmed outcome, explicit refusal or a visible unresolved state |

## Expected result

Trace one interruption end to end. For example, type A, B and A again. The first A completes last. Only the final attempt can change the list or clear its busy state. Press Back during the request. No later callback should navigate back to the editor. Repeat with loss of proof. No old row should reappear.
