---
name: mstack-distribute
description: Prepare an applet for distribution review.
---

# Prepare an applet for distribution review

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Confirm the audience and approved application ID. Check the local toolchain and distinguish development artifacts from release candidates.
2. For an explicit private release with the Moksha release tool, follow [private releases](../../references/distribution/private-release.md). For an ordinary distribution review [inspect risks](../mstack-review/SKILL.md), check the [default build](../../references/distribution/building.md) and verify its identity. A distribution review does not authorize installation. Record what still requires owner signing or publication. Stop before releasing.

## Expected result

Artifact path, package identity and remaining owner actions.

## Consult as needed

- [Application identity](../../references/distribution/identity.md)
- [building](../../references/distribution/building.md)
- [installation](../../references/distribution/installation.md)
- [verification](../../references/quality/verification.md)
