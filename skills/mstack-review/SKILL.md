---
name: mstack-review
description: Inspect an implementation for correctness without changing it.
---

# Inspect an implementation for correctness without changing it

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

For screens that issue work while the person navigates, [trace one interruption](../mstack-reactive/SKILL.md) and check what can still publish.

1. Trace the changed journey against the specification and installed bindings. For data or command changes trace affected rows and effects across ownership boundaries. Check the ordinary gesture reaches a registered handler and the result updates the intended item. Flag a disabled command, clipboard shortcut or unexpected trip to the website even if the editor renders correctly. Trace [receipt cleanup](../../references/interactions/recovery.md) through cancellation, detach and restart, including commands that only navigate.
2. Try to disprove each suspected issue using a concrete state transition. Prioritize cross-account disclosure, duplicate effects and inaccessible recovery. Separate confirmed findings from gaps.
3. For UI changes, include a separate [visual review](../mstack-visual-review/SKILL.md). Verify [motion and cancellation](../../references/design/motion.md). Compare the intended foreground with what people actually see, including any website handoff.

## Expected result

Findings ordered by impact with source locations and reproduction steps, or explicit residual risk.

## Consult as needed

- [privacy](../../references/foundations/safety.md#privacy-checks)
- [verification](../../references/quality/verification.md)

When reviewing a proposed installation, [compare each blocker with the installed baseline](../../references/quality/verification.md#decide-what-is-ready-to-install).
