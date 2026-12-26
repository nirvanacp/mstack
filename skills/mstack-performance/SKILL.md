---
name: mstack-performance
description: Measure slow startup, laggy input or scrolling regressions.
---

# Measure slow startup, laggy input or scrolling regressions

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Define a repeatable journey and a visible milestone. Compare cold, warm and cached runs on the same device. Separate first paint from first live content.
2. Profile one slow run. Isolate rendering, subscription churn, browser work or storage. Change one variable and repeat with diagnostics off. Check memory and stale data as well as speed.
3. For feed delays, compare [batch delivery and drawing](../../references/quality/performance.md#feed-updates). Check the installed SDK before choosing a decoder.
4. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Comparable timings, conditions and remaining bottleneck.

## Consult as needed

- [performance](../../references/quality/performance.md)
- [perceived performance](../../references/design/perceived-performance.md)
- [freshness](../../references/data/freshness.md)
