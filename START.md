# Build an applet

Use MStack for applet and servelet code. Platform source changes follow the platform owner's instructions. SDK limits describe what the consuming build supports today. When using a modified SDK or runtime, check the [matching local build](references/foundations/repository.md#independent-builds) and its actual API.

Read the owner's instructions and [safety](references/foundations/safety.md). Identify the [project](references/foundations/project-structure.md) and requested outcome. For advice, stay read-only. Before running a service [check its source](references/servelets/verification.md#before-running-a-service).

Build the everyday interactions implied by the request. For example, a reply editor should send and show the reply under the right comment. Respect narrower scopes like a mockup or reader. Implementation alone grants no permission to change a real account.

## Pick one starting point

For a [new applet](workflows/new-applet.md), [feature](workflows/new-feature.md), [redesign or polish](workflows/redesign.md) or [diagnosis](workflows/diagnose-failure.md), follow the relevant workflow. For a focused task use a skill directly. Read further only when a decision needs it.

Safety and API requirements apply wherever relevant. Adapt design recommendations to the product. Recipes and templates are optional. Follow the project's own conventions for records, commits and distribution.

| Request | Start here |
| --- | --- |
| Responsive state, tab reloads, stale suggestions, spare pages or work blocking a switch | [Coordinate reads and actions](skills/mstack-reactive/SKILL.md) |
| Learn a site or scope a change | [Discover](skills/mstack-discover/SKILL.md) or [plan](skills/mstack-plan/SKILL.md) |
| Choose, add or switch themes | [Design](skills/mstack-design/SKILL.md) or [theme examples](references/design/themes.md) |
| Scaffold a known target | [Create](skills/mstack-create/SKILL.md) |
| Visual language, one screen or motion, Back or scroll restoration | [Design](skills/mstack-design/SKILL.md), [screen](skills/mstack-screen/SKILL.md) or [navigation](skills/mstack-navigation/SKILL.md) |
| Browser choice, availability, debug mode or signed-out settings | [Moksha Settings](references/foundations/moksha-settings.md) |
| Accessibility or TalkBack | [Screen](skills/mstack-screen/SKILL.md) and [accessibility](references/design/accessibility.md) |
| Critique a screen or refine a journey | [Visual review](skills/mstack-visual-review/SKILL.md) or [polish](workflows/redesign.md) |
| Missing rows, sign-in, keyed feeds or stale results | [Adapter](skills/mstack-adapter/SKILL.md), [auth](skills/mstack-auth/SKILL.md) or [data](skills/mstack-data/SKILL.md) |
| Implement an interaction, send an edit or recover a lost reply | [Action](skills/mstack-action/SKILL.md) |
| Pick files, upload or control sound and playback | [Media](skills/mstack-media/SKILL.md) |
| Protect saved work or add local storage logic | [Persistence](references/data/persistence.md) or [servelet](skills/mstack-servelet/SKILL.md) |
| Unknown failure or latency | [Debug](skills/mstack-debug/SKILL.md) or [performance](skills/mstack-performance/SKILL.md) |
| Inspect changes or exercise a journey | [Review](skills/mstack-review/SKILL.md) or [verify](skills/mstack-verify/SKILL.md) |
| "Feature inventory", feature coverage or a milestone breakdown by completion status | [Compare designs and code, then filter screens and journeys](skills/mstack-feature-inventory/SKILL.md) |
| Applet layout, feature tracking or independent builds | [Project structure](references/foundations/project-structure.md) or [repository workflow](references/foundations/repository.md) |
| Adopt another SDK revision or prepare builds | [Upgrade](skills/mstack-upgrade/SKILL.md) or [distribute](skills/mstack-distribute/SKILL.md) |

Older projects may link directly to [theme selection](skills/mstack-theme/SKILL.md) or [commit guidance](skills/mstack-commit/SKILL.md).

Check [SDK declarations](references/foundations/sdk-discovery.md) when unsure. [Verify the affected behavior](references/quality/verification.md) and distinguish observed results from gaps.
