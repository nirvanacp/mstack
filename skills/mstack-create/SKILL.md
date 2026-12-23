---
name: mstack-create
description: Scaffold a new Android applet in an empty destination.
---

# Scaffold a new Android applet in an empty destination

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Confirm the project ID, approved HTTPS origin and toolkit. From the parent run `moksha applet create sample --target kotlin --mode embedded --origin https://example.com` with the chosen destination, target and origin. Check local help for ID options.
2. Enter the project, inspect moksha.json and install the generated dependencies. Build the unchanged starter before replacing its first journey. Add MStack alongside the owner's instructions only when requested.
3. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

The project path, manifest identity, selected toolkit and baseline build result.

## Consult as needed

- [project structure](../../references/foundations/project-structure.md)
- [sdk discovery](../../references/foundations/sdk-discovery.md)
- [verification](../../references/quality/verification.md)
