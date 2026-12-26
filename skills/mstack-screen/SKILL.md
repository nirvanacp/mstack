---
name: mstack-screen
description: Implement a screen or change the layout of an existing view.
---

# Implement a screen or change the layout of an existing view

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Inherit the project's design notes and nearest working screen. Find the shared controls and current observation. Draw a useful shell immediately. Map pending, live, stale, empty and failed states independently.
2. Build a representative row with stable identity. Keep gesture feedback local and reserve image geometry. Inspect narrow layouts, large fonts and a delayed response before expanding.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Changed states and visual evidence with remaining gaps.

## Consult as needed

- [Screen patterns](../../references/design/patterns.md) for a new destination
- [Composition](../../references/design/composition.md) for type, color, assets or resizing
- [Motion](../../references/design/motion.md) for feedback and gestures
- [screen states](../../references/design/screen-states.md)
- [accessibility](../../references/design/accessibility.md)
- [perceived performance](../../references/design/perceived-performance.md)
- [Visual review](../mstack-visual-review/SKILL.md) for refinement
- [sdk discovery](../../references/foundations/sdk-discovery.md)
