---
name: mstack-create
description: Scaffold a new Android applet in an empty destination.
---

# Scaffold a new Android applet in an empty destination

Follow the owner's instructions and [safety rules](../../references/foundations/safety.md).

1. Confirm the project ID, approved HTTPS origin and toolkit. For an interactive starter use `npm create moksha-app@latest` from the parent. When Git is available, confirm the repository choice even inside another repository. There, No comes first and Yes starts a nested repository. For a lower-level SDK sample run `moksha applet create sample --target kotlin --mode embedded --origin https://example.com` with the chosen destination, target and origin. Check local help for ID options.
2. Enter the project, inspect moksha.json and install the generated dependencies. Run the [full Dev build with lint](../../references/quality/verification.md#build-and-first-visit) on the unchanged starter before replacing its first journey. Check [MStack setup](../../README.md) before adding anything. For a Git starter verify the initial commit and submodule with `git log -1 --oneline` and `git submodule status -- mstack`. For an unversioned starter check the local guide without initializing Git. Respect the owner’s decision when recovering from a setup warning.
3. Follow the project’s [conventions](../../references/foundations/project-structure.md) and confirm the starter is ready for the first feature.
