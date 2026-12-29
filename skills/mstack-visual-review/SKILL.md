---
name: mstack-visual-review
description: Critique a running screen or compare a journey before and after a visual change.
---

# Review a screen in use

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md). Keep a review read-only. Use the [assigned Dev environment](../../references/distribution/installation.md) and synthetic content. Use approved captures if available. Mark anything they cannot show as untested.

1. Name the task, first thing the person should notice and next action. Inspect the screen before reading the implementation. What actually draws the eye first? Can the person reach the action without guessing or scrolling past decoration?
2. Follow [visual checks](../../references/quality/visual-review.md) on the affected states. Compare the same content, size and theme. Check [motion](../../references/design/motion.md) and at final acceptance run the [independent sample](../../references/quality/visual-review.md#independent-sample) for new applets and redesigns. A still cannot establish responsiveness or focus order.
3. Prioritize hidden content, inaccessible actions and lost position before cosmetic differences. Describe the state, visible problem, user cost and smallest correction. For example, a long author name pushes Reply off screen at large text. Move metadata below the name and keep Reply reachable.
4. During authorized implementation, correct the issue and repeat that case plus an adjacent screen sharing the control. For suspected jank, use [measurements](../mstack-performance/SKILL.md) before claiming improvement.

## Expected result

Report observed differences, regressions and untested cases. If no device or approved evidence is available, label source findings as predictions. Do not score your own design or claim a visual pass.
