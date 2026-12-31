---
name: mstack-performance
description: Measure slow startup, laggy input or scrolling regressions.
---

# Measure slow startup, laggy input or scrolling regressions

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

For competing work and unnecessary reloads, [trace one interruption](../mstack-reactive/SKILL.md) and check what can still publish.

1. Define a repeatable journey and [measure it on the default Dev build](../../references/quality/performance.md). Separate first display, useful live content and the first enabled action.
2. Profile a slow run when supported and authorized. Isolate rendering, subscription churn, browser work or storage. Change one variable and repeat with diagnostics off. Check memory and stale data as well as speed.
3. For feed delays, compare [batch delivery and drawing](../../references/quality/performance.md#feed-updates). Check the installed SDK before choosing a decoder.
4. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Comparable timings, conditions and remaining bottleneck.

## Consult as needed

- [perceived performance](../../references/design/screen-states.md)
- [freshness](../../references/data/caching.md#freshness)
