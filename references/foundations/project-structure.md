# Project structure

Find moksha.json by applet ID. It can live under android/ while package scripts and the page module live at the repository root. Inspect package scripts before choosing a working directory. Use the manifest directory for direct applet commands unless the project wraps them.

Follow imports from the foreground entry and the page entry. Edit source declarations and run `moksha applet prepare .` after manifest changes. Leave generated bindings alone. Find a service by its servelet.json, including separately maintained modules. Keep reusable project decisions in the owner's brief.
