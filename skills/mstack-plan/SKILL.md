---
name: mstack-plan
description: Translate a product request into a feasible applet design without editing code.
---

# Translate a product request into a feasible applet design without editing code

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Use the [feature plan](../../templates/feature-spec.md) for every requested flow. Fill the [feature tables](../../templates/feature-spec.md). Complete the [inventory](../../references/design/journeys.md) and assign [motion](../../references/design/motion.md) to each new screen. Map each screen to its source, owner and visible result. Flag writes and permission boundaries.
2. Check the highest-risk capability first. For saved work plan [upgrade recovery](../../references/data/persistence.md). For each change identify the [control and target](../../references/interactions/commands.md#one-gate-for-website-changes), the state users will see immediately and what will confirm it. Include these steps even when only a still screen shows the control. For playback decide [sound and background limits](../../references/interactions/files-and-media.md#sound-policy). Split at independently usable outcomes and define a failure case for each. Leave unsupported behavior explicit.
3. For a new applet or redesign, include the [mobile design](../mstack-design/SKILL.md) in the plan. Specify what people will see and do on each core screen. Give visual quality, interaction and [website visits](../../references/design/direction.md#website-visits) their own acceptance cases alongside functional coverage.

## Expected result

A scoped plan with acceptance cases and unanswered product decisions. For an authorized documentation update use the [existing spec and checklist](../../references/foundations/project-structure.md). For advice alone return the plan in chat.

## Consult as needed

- [mental model](../../references/foundations/mental-model.md)
- [capabilities](../../references/foundations/capabilities.md)
- [product brief](../../templates/product-brief.md)
