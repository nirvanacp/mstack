---
name: mstack-debug
description: Reproduce an applet failure and identify the first failing boundary.
---

# Reproduce an applet failure and identify the first failing boundary

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Record expected and observed behavior with the target, build and synthetic input. Reproduce once without diagnostics. Follow a single request through screen, binding, page and result.
2. Compare the last correct observation with the first incorrect one. Use a consented trace only when needed. Reproduce after the smallest fix if a fix was requested.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

A redacted timeline, supported diagnosis and unverified alternatives.

## Consult as needed

- [debugging](../../references/quality/debugging.md)
- [privacy](../../references/foundations/safety.md#privacy-checks)
- [fixtures](../../references/quality/fixtures.md)
