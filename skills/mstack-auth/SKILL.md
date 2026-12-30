---
name: mstack-auth
description: Implement sign-in, handle expired proof or repair an account switch.
---

# Implement sign-in, handle expired proof or repair an account switch

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Check [account records](../../references/data/persistence.md) and [authentication](../../references/website/authentication.md), including proof across contexts. Trace the identity reader, its browser context and the account signal. Identify any private state visible before verification. Route credentials to the visible website.
2. Invalidate old work before checking the new owner. Delay a proof response across navigation, then switch accounts while a row read is pending. Ensure neither result can repaint.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

The verified transition sequence and proof-loss behavior.

## Consult as needed

- [Installed API and toolkit](../../references/foundations/sdk-discovery.md)
- [identity](../../references/website/authentication.md#identity)
- [authentication](../../references/website/authentication.md)
- [website handoff](../../references/website/website-handoff.md)
- [ownership](../../references/data/ownership.md)
