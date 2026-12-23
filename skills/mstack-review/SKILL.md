---
name: mstack-review
description: Inspect an implementation for correctness without changing it.
---

# Inspect an implementation for correctness without changing it

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Trace the changed journey against the specification and installed bindings. Follow one row and one effect across ownership boundaries. Inspect cleanup on cancellation and detach.
2. Try to disprove each suspected issue using a concrete state transition. Prioritize cross-account disclosure, duplicate effects and inaccessible recovery. Separate confirmed findings from gaps.

## Expected result

Findings ordered by impact with source locations and reproduction steps, or explicit residual risk.

## Consult as needed

- [privacy](../../references/quality/privacy.md)
- [verification](../../references/quality/verification.md)
- [recovery](../../references/interactions/recovery.md)
