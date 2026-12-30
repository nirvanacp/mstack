# Project structure

Find moksha.json by applet ID. It can live under android/ while package scripts and the page module live at the repository root. Inspect package scripts before choosing a working directory. Use the manifest directory for direct applet commands unless the project wraps them.

Follow imports from the foreground entry and the page entry. Edit source declarations and run `moksha applet prepare .` after manifest changes. Leave generated bindings alone. Find a service by its servelet.json, including separately maintained modules. Keep reusable project decisions in the owner's brief.
## Applet repository

Use existing conventions. Generated projects suggest a README for building, SPEC.md for the intended experience and TODO.md for open work. Use the [feature prompts](../../templates/feature-spec.md), [website map](../../templates/website-map.md) or [verification notes](../../templates/verification-report.md) when useful. Keep site choices in the applet.

## Keep tasks current

If the project tracks tasks, update affected entries within the authorized scope. Distinguish implemented behavior from observed results. For advice, report gaps without editing.
