# MStack

MStack stands for Moksha Stack. It gives coding agents task-specific guidance for building Android applets with the Moksha SDK. A request like "keep my place when I go back" leads to a navigation procedure and the selected toolkit's restoration guidance.

## Use it in an applet

From your repository root choose one installation.

```sh
git submodule add https://github.com/nirvanacp/mstack.git mstack
```

Commit the submodule pointer and .gitmodules together. Other contributors can run `git submodule update --init -- mstack`. Review changes before updating the pin.

For an independent local copy use `git clone https://github.com/nirvanacp/mstack.git mstack` and exclude /mstack/ locally from the parent repository.

Add this line to your project's agent instructions.

> For Moksha applet tasks read mstack/START.md and follow the relevant route.

See [Codex](integrations/codex.md), [Claude Code](integrations/claude-code.md), [Cursor](integrations/cursor.md) or [other agents](integrations/generic.md). A clone alone does not register slash commands. Keep the whole tree together because skills share references. No global installation or platform checkout is required.

## Choose a task

[Start](START.md) lists all specialist skills. Ask the agent to [route a request](skills/mstack/SKILL.md) or point directly to a skill. For example, "Follow mstack/skills/mstack-action/SKILL.md and check what happens if a reply is lost after posting."

Use [project templates](templates/project-instructions.md) as starting points outside this directory. The applet owns product decisions and the installed SDK defines available calls. Check [compatibility](COMPATIBILITY.md) when upgrading. See [Contributing](CONTRIBUTING.md) to change the guides.
