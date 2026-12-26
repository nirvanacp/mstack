---
name: mstack-servelet
description: Build or change a local Go service consumed by an applet.
---

# Build or change a local Go service consumed by an applet

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Confirm why a local service is needed and locate its owner. For a new module use `moksha servelet create sample` from its parent. Match the service ID and methods at both ends.
2. [Confirm the service and its dependencies are trusted](../../references/servelets/verification.md#before-running-a-service) before running local code. Implement bounded handlers and ordered migrations. Check the service in isolation, then exercise the consuming applet with the service available and unavailable.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Contract, migration path, restart results and client integration evidence.

## Consult as needed

- [when to use](../../references/servelets/when-to-use.md)
- [contracts](../../references/servelets/contracts.md)
- [storage](../../references/servelets/storage.md)
- [integration](../../references/servelets/integration.md)
- [verification](../../references/servelets/verification.md)
