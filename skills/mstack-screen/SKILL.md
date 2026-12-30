---
name: mstack-screen
description: Implement a screen or change the layout of an existing view.
---

# Implement a screen or change the layout of an existing view

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Inherit the project's design notes and nearest working screen. For a new applet with no theme decision, [resolve themes](../mstack-theme/SKILL.md). For a first screen or redesign without a direction, [establish one](../mstack-design/SKILL.md). For a local layout fix, go straight to [composition](../../references/design/composition.md). Draw a useful shell immediately. Check [accessibility](../../references/design/accessibility.md) through the complete shell. Implement the [screen states](../../references/design/screen-states.md) for each load and interruption.
2. For every new screen implement the planned [motion](../../references/design/motion.md) and [render at narrow and large text sizes](../../references/design/journeys.md#build-the-kit-first). Build the defining part of the screen first, such as a feed item, canvas or transport control. Give repeated items stable identities. Keep gesture feedback local and reserve image geometry. Inspect narrow layouts, large fonts and a delayed response before expanding.
3. For a new journey, build the primary interaction through its destination and return. For controls that change site data, [implement the command](../mstack-action/SKILL.md) and show its result in place. Keep the current scroll anchor, focus and draft during the wait. Keep [website visits](../../references/design/direction.md#website-visits) explicit. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Changed states and visual evidence with remaining gaps.

## Consult as needed

- [Screen patterns](../../references/design/patterns.md) for a new destination
- [Composition](../../references/design/composition.md) for type, color, assets or resizing
- [perceived performance](../../references/design/perceived-performance.md)
- [Visual review](../mstack-visual-review/SKILL.md) for refinement
- [sdk discovery](../../references/foundations/sdk-discovery.md)
