---
name: mstack-create
description: Scaffold a new Android applet in an empty destination.
---

# Scaffold a new Android applet in an empty destination

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. For a new applet [resolve themes](../mstack-theme/SKILL.md) if still undecided. Confirm the project ID, approved HTTPS origin and toolkit. For an interactive starter use `npm create moksha-app@latest` from the parent. When Git is available, confirm the repository choice even inside another repository. There, No comes first and Yes starts a nested repository. For a lower-level SDK sample run `moksha applet create sample --target kotlin --mode embedded --origin https://example.com` with the chosen destination, target and origin. Check local help for ID options.
2. Enter the project, inspect moksha.json and install the generated dependencies. Run the [full Dev build with lint](../../references/quality/verification.md#build-and-first-visit) on the unchanged starter before replacing its first journey. Check [MStack setup](../../README.md) before adding anything. For a Git starter verify the initial commit and submodule with `git log -1 --oneline` and `git submodule status -- mstack`. For an unversioned starter check the local guide without initializing Git. Respect the owner’s decision when recovering from a setup warning.
3. Set out the approved journeys in root SPEC.md and the open work in TODO.md. Follow the [project structure](../../references/foundations/project-structure.md) and replace starter prompts as decisions become known. For implementation changes run the [applicable checks](../../references/quality/verification.md) and report anything unverified.

## Expected result

The project path, manifest identity, selected toolkit and baseline build result.

If the request includes a working applet, continue the [new applet workflow](../../workflows/new-applet.md). The starter demonstrates wiring. Establish the mobile design before building on it.

## Consult as needed

- [project structure](../../references/foundations/project-structure.md)
- [Keep Moksha Settings and choose applet defaults](../../references/foundations/moksha-settings.md)
- [sdk discovery](../../references/foundations/sdk-discovery.md)
- [verification](../../references/quality/verification.md)
