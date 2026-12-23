---
name: mstack-media
description: Handle file selection, uploads and media previews.
---

# Handle file selection, uploads and media previews

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Identify the initiating gesture, allowed types, destination and account. Keep the previous selection until the picker succeeds.
2. Bound preview work and release handles on every exit. Simulate cancellation, lost permission and backgrounding during selection. For uploads verify the remote effect separately.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Resource lifetime, cancellation behavior and upload evidence if applicable.

## Consult as needed

- [Installed API and toolkit](../../references/foundations/sdk-discovery.md)
- [files and media](../../references/interactions/files-and-media.md)
- [confirmation](../../references/interactions/confirmation.md)
