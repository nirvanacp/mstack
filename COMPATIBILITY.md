# Compatibility

Pin a reviewed MStack commit independently of your dependencies. The installed CLI, SDK bindings and manifest schema determine support. See [SDK discovery](references/foundations/sdk-discovery.md). This guide covers embedded Android projects and local Go servelets. Use the SDK linked by the project, including [local builds](references/foundations/repository.md#independent-builds). Describe missing support for that revision and toolkit. Check alternatives or an approved upgrade before promising the feature.

For an older exported kit, keep its files intact while your CLI or CI verifies them. Point the owner instructions at one active guide. Compare the old project's overrides, move product decisions into the project, and check a clean build before retiring generated guidance. Never modify an indexed export by hand. See [upgrade](skills/mstack-upgrade/SKILL.md).
