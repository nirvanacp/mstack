# New applet

Start with the owner's instructions and [safety](../references/foundations/safety.md). Use the feature document as the list of outcomes. Keep one checklist keyed to those outcomes. Carry the same identifiers through discovery, implementation and verification. When the starter exists, verify its identity and baseline and skip generation. For advice or a plan stop before implementation.

## 1. Establish scope and evidence

1. Fill the [product brief](../templates/product-brief.md) in the owner's existing spec when documentation is authorized. Identify the first useful result and the highest-risk dependency. Resolve [themes](../skills/mstack-theme/SKILL.md) once. Continue independent discovery while a choice is pending.
2. [Inspect the site](../skills/mstack-discover/SKILL.md) for each requested capability. Start with an approved public or synthetic page. Use the [website map](../templates/website-map.md) to separate read-only observations, visits with side effects, authenticated actions and gaps. Reuse reliable observations from this project. If live access is missing, build the command, UI and recovery against controlled examples. Record which checks still need access. Enforce [target checks](../references/interactions/commands.md#one-gate-for-website-changes) whenever the command runs.
3. Check the [installed toolkit](../references/foundations/sdk-discovery.md), engine, declarations and actual destination before relying on uploads, microphone, camera, protected playback or outside links. A native picker and a file input in a visible website are separate paths. Name the missing step if neither works.
4. [Plan the journeys](../skills/mstack-plan/SKILL.md). Read every frame and its flow text together. Include steps absent from the drawings. Fill the [inventory, states and motion tables](../templates/feature-spec.md) and [design decisions](../templates/design-system.md). Reconcile contradictions before building the affected step. Keep a row open for every unresolved design, permission or site dependency.

## 2. Establish a working baseline

[Create the project](../skills/mstack-create/SKILL.md) in the agreed empty destination or inspect the existing starter. Verify the manifest ID, context, approved origin, selected toolkit, foreground entry, page module, dependencies and guide location. Run the unchanged [Dev build and lint](../references/quality/verification.md#build-and-first-visit). Record the baseline separately from feature failures.

Build a shell with signed-out access to [Moksha Settings](../references/foundations/moksha-settings.md). Implement [launch and upgrades](../references/data/persistence.md#launch-and-upgrades) before loading saved preferences. A missing or unreadable account choice opens a neutral chooser even for one saved account. Write nothing before selection. Define the cold offline screen now.

## 3. Prove one complete journey

Choose the most-used entry, action, result and return. For an interactive applet prove a real change early, such as saving a post and seeing it in the saved list. Include the opposite action when the site offers it. Resolve a risky dependency early enough to change the plan. A reader should first prove that a person can open, read and return to the same paragraph. A player should first prove the selected item starts, can be stopped and stays stopped after interruption.

1. Apply the [sound policy](../references/interactions/files-and-media.md#sound-policy) before the first mount, including browsing. Wire [authentication](../skills/mstack-auth/SKILL.md) and its loss before private rendering. Check guest, pending, verified, switched and expired owners. Validate a visible sign-in and neutral return under the intended account.
2. Build the [adapter](../skills/mstack-adapter/SKILL.md) and [data model](../skills/mstack-data/SKILL.md). Trace one real field through declaration, reader, publication, subscription and displayed key. Define [cache eligibility](../references/data/caching.md), [pagination](../references/data/pagination.md) and [offline edits](../references/data/persistence.md#offline-edits) before reusing the path.
3. Build the [shared design kit](../skills/mstack-design/SKILL.md), [navigation](../skills/mstack-navigation/SKILL.md) and first [screen](../skills/mstack-screen/SKILL.md). Render populated and interrupted states. Implement both directions of each [transition](../references/design/motion.md). Check [accessibility](../references/design/accessibility.md) through the full shell.
4. For edits and sends follow [actions](../skills/mstack-action/SKILL.md). Define confirmation and lost-reply recovery before dispatch. For files or playback follow [media](../skills/mstack-media/SKILL.md). For a separate service follow [servelet](../skills/mstack-servelet/SKILL.md) only when the feature requires it.
5. [Compare the render](../skills/mstack-visual-review/SKILL.md) with the design and exercise the actual return. Repair shared components before repeating them. Check the next tap after dismissal and the same route after recreation.

## 4. Finish the inventory

Repeat the relevant parts of step 3 for every remaining flow. Check each entry point, control and alternate route. Include settings, overflow, long press, deep links, refusal and empty-state links. Reconcile counts with distinct inventory IDs. A shared component proves neither reachability nor the behavior of its caller.

[Measure](../skills/mstack-performance/SKILL.md) the first useful content, first interaction and warm return. [Verify](../skills/mstack-verify/SKILL.md) the final revision after the last change. Report read-only observations and authorized changes separately. Obtain an [independent sample](../references/quality/visual-review.md#independent-sample) before reporting completion. Reopen mismatches and repeat affected checks.

## 5. Hand over the result

Update the [project documents](../references/foundations/project-structure.md) and reconcile open tasks. Use the [verification report](../templates/verification-report.md) for observed results and limits. Give the owner the revision, reproducible build and check commands with working directories, safe fixture setup, outstanding decisions and the first missing observation for each gap. Follow the [commit procedure](../skills/mstack-commit/SKILL.md) when authorized. Keep installation and publication permissions separate.
