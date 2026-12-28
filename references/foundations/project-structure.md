# Project structure

Find moksha.json by applet ID. It can live under android/ while package scripts and the page module live at the repository root. Inspect package scripts before choosing a working directory. Use the manifest directory for direct applet commands unless the project wraps them.

Follow imports from the foreground entry and the page entry. Edit source declarations and run `moksha applet prepare .` after manifest changes. Leave generated bindings alone. Find a service by its servelet.json, including separately maintained modules. Keep reusable project decisions in the owner's brief.

## Applet repository

Keep one current description of each decision. Start new applets at the repository root with the selected toolkit's generated layout. Respect existing manifest locations and separate Git owners. A documentation change does not require moving working code.

| Location | What belongs there |
| --- | --- |
| README.md | What runs today, where the sources live and how to build them |
| AGENTS.md | How to find MStack, local constraints and exceptions. Use the [project instructions](../../templates/project-instructions.md) as a starting point. |
| SPEC.md | Intended journeys, design, exclusions, failure behavior and acceptance criteria. Use the [brief](../../templates/product-brief.md) and [feature prompts](../../templates/feature-spec.md) as sections when helpful. |
| TODO.md | One actionable checklist for the spec and unresolved work |
| CONTRIBUTING.md | Human contribution and local check instructions when these need more detail |
| docs/site.md | Optional durable [site observations](../../templates/website-map.md), account boundaries and integration limits |
| docs/verification.md | Optional reusable [verification cases](../../templates/verification-report.md) and dated evidence with its limits |

Read only what the task needs. Keep applet decisions outside MStack and generated files. When consolidating older notes, carry forward unique constraints, evidence and open questions first. Avoid parallel plans, per-feature spec files and chronological entries. Use the [commit body](../../skills/mstack-commit/SKILL.md) for development history.

## Keep tasks current

When implementing a feature, discovering existing support or reasoning through SPEC.md, reconcile affected TODO.md entries with the evidence and decisions in the thread. Add missing work, split partial items, update changed outcomes and remove duplicates or superseded tasks. Preserve unrelated notes. Give each task an observable result. For example, a host fixture can verify the parser. Keep "Show live rows on the device" open until observed. A requested capability alone proves neither implementation nor permission to act. For a read-only request report proposed edits instead.

Use these marks only in TODO.md. Check a completed note or verified feature with ✅. Leave ordinary open or unassessed items unchecked and unmarked. For incomplete work use ❌ for a direct conflict with the applet's goals and ⚠️ for a partial or uncertain conflict. Explain the conflict and what would resolve it. Revisit marks when the evidence changes.
