# MStack

MStack stands for Moksha Stack. It gives coding agents task-specific guidance for building Android applets with the Moksha SDK. A request like "keep my place when I go back" leads to a navigation procedure and the selected toolkit's restoration guidance.

## Use it in an applet

If you used `create-moksha-app`, check for `mstack/START.md` first. The generator can install MStack as a submodule in the initial commit or as an ignored local clone when app version control is off. If the app already declares the submodule, run `git submodule update --init -- mstack` to restore it.

For an app without MStack, choose one installation from the repository root.

```sh
git submodule add https://github.com/nirvanacp/mstack.git mstack
```

Commit the submodule pointer and .gitmodules together. Other contributors can run `git submodule update --init -- mstack`. Review changes before updating the pin.

For an independent local copy use `git clone https://github.com/nirvanacp/mstack.git mstack` and exclude /mstack/ locally from the parent repository.

Add this line to your project's agent instructions.

> For Moksha applet tasks read mstack/START.md and follow the relevant route.

See [Codex](integrations/codex.md), [Claude Code](integrations/claude-code.md), [Cursor](integrations/cursor.md) or [other agents](integrations/generic.md). A clone alone does not register slash commands. Keep the whole tree together because skills share references. No global installation or platform checkout is required.

## Choose a task

For a responsiveness change, start with [one interrupted gesture](skills/mstack-reactive/SKILL.md). A slow search and an interrupted submission have different recovery rules.

Ask for a [feature inventory](skills/mstack-feature-inventory/SKILL.md) to compare a milestone with the current applet. For example, "Feature inventory for Reader and Player. Use the design folder I attached. Show screens and journeys by status in a filterable report." You can also name a folder outside the checkout or supply individual flow documents and images. For an agent without skill discovery, start with "Follow mstack/skills/mstack-feature-inventory/SKILL.md".

For a new applet follow the [complete workflow](workflows/new-applet.md). The optional [feature brief](templates/feature-spec.md) helps plan larger changes.

[Start](START.md) lists all specialist skills. Ask the agent to [route a request](skills/mstack/SKILL.md) or point directly to a skill. For example, "Follow mstack/skills/mstack-action/SKILL.md and check what happens if a reply is lost after posting."

Use the [project instructions](templates/project-instructions.md) to connect the applet to MStack. The [project structure](references/foundations/project-structure.md) explains where current requirements, tasks and optional evidence belong. The applet owns product decisions. Check available calls against the SDK used by the build. Check [compatibility](COMPATIBILITY.md) when upgrading. See [Contributing](CONTRIBUTING.md) to change the guides.
