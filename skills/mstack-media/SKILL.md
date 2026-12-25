---
name: mstack-media
description: Handle file selection, uploads, previews and website playback.
---

# Handle file selection, uploads, previews and website playback

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

For [website playback](../../references/interactions/files-and-media.md#website-playback), check who receives touches, test an automatic item change and verify pause when background playback is disallowed. Run the [applicable checks](../../references/quality/verification.md). For files follow these steps.

1. Identify the initiating gesture, allowed types, destination and account. Keep the previous selection until the picker succeeds.
2. Bound preview work and release handles on every exit. Simulate cancellation, lost permission and backgrounding during selection. For uploads verify the remote effect separately.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Report playback and input behavior or file lifetime, cancellation and upload evidence.

## Consult as needed

- [Installed API and toolkit](../../references/foundations/sdk-discovery.md)
- [files and media](../../references/interactions/files-and-media.md)
- [confirmation](../../references/interactions/confirmation.md)
