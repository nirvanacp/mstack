---
name: mstack-upgrade
description: Assess or migrate an existing project to an approved SDK revision.
---

# Assess or migrate an existing project to an approved SDK revision

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

When migrating reactive screens, [trace one interruption](../mstack-reactive/SKILL.md) and check what can still publish.

1. Record the baseline build, manifest, package pins and current API. Compare the requested revision against bindings in use. Identify removed calls and local changes to generated files.
2. With approval update related dependencies together, regenerate bindings and inspect the diff. Compare the browser repository and [Moksha Settings](../../references/foundations/moksha-settings.md) entry with a fresh starter. Exercise the [oldest store](../../references/data/persistence.md#launch-and-upgrades), existing data, interrupted actions and Back on the upgraded build.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

Compatibility findings, exact changes and recovery plan.

## Consult as needed

- [upgrades](../../references/distribution/upgrades.md)
- [sdk discovery](../../references/foundations/sdk-discovery.md)
- [COMPATIBILITY](../../COMPATIBILITY.md)
