---
name: mstack-verify
description: Qualify a completed applet journey against acceptance criteria.
---

# Qualify a completed applet journey against acceptance criteria

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

For delayed responses and superseded work, [trace one interruption](../mstack-reactive/SKILL.md) and check what can still publish.

1. Identify revision, target, default Dev package and allowed environment. Translate each requirement into an observable result. Follow the [build and first visit](../../references/quality/verification.md#build-and-first-visit) before exercising any effects.
2. Exercise the happy path and [interruption cases](../../references/quality/verification.md). [Inspect changed screens](../mstack-visual-review/SKILL.md). Record pass, fail or untested for each case and clean up only authorized temporary resources.

## Expected result

A redacted verification report with missing coverage.

## Consult as needed

- [fixtures](../../references/quality/fixtures.md)
- [visual review](../../references/quality/visual-review.md)
- [verification report](../../templates/verification-report.md)
