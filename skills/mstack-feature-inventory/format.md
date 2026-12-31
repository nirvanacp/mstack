# Render an inventory

The agent reads the designs and code. The renderer checks the resulting inventory and builds the view without fetching anything. It uses Node's built-in modules. Keep the renderer and its [HTML template](report.html) together.

For a new report include a top-level `interactions` array. Each row has a unique feature and one short label per app in the same order as `apps`. For example, `{"feature":"Save","cells":["🟢 Verified","🔵 Implemented"]}` compares two apps. These labels describe evidence separately from the inventory counts. Older reports without this array still render.

Use one JSON document per milestone. Write the [reader's explanation](SKILL.md#explain-each-feature-to-the-reader) in `description` and keep the supporting facts and checks in `evidence`. The description can contain several sentences in one plain text field. Here is a synthetic example.

```json
{
  "milestone": "Reader preview",
  "scope": "Compared the reading brief with the current checkout. No device checks.",
  "apps": [{
    "name": "Reader",
    "revision": "local checkout with edits",
    "screens": {
      "expected": 1,
      "items": [{
        "id": "01.01",
        "area": "Library",
        "name": "Saved articles",
        "status": "Partially complete",
        "description": "Open Saved articles in your library to find stories you bookmarked for later. If you have no bookmarks, the list is blank and gives no hint about how to save your first article.",
        "evidence": "Reading brief §1, frame 01.01. Library.kt, SavedList renders only article rows."
      }]
    },
    "journeys": {
      "expected": 1,
      "items": [{
        "id": "1.1",
        "area": "Library",
        "name": "Save for later",
        "status": "Website handoff",
        "description": "Bookmark an article so you can find it again in Saved articles. Choosing Save in the app opens the publisher's website, where you still need to confirm the bookmark.",
        "evidence": "Reading brief §1.1. Article.kt, save opens the provider's bookmark page.",
        "estimated": true
      }]
    }
  }]
}
```

Use the exact four [status names](SKILL.md#compare-intent-with-behavior). Each ID is a string unique within its applet and list. Use a JSON null for an unassessed status. Explain the missing evidence. The optional estimated field is a boolean. Use plain text throughout. Put revision details, assessment limits and any count differences in the report itself.

Set expected to the independent design count or null when unknown. Include every item even when its status is unknown. If a source count disagrees, reconcile duplicates and variants, then use the reconciled count and explain both figures in scope. Omit a list only when out of scope or unavailable. An empty list means zero known items. Include at least one list per applet.

Set the skill path to the directory containing this file. Use the actual input and a fresh output path in permitted storage. The output goes to standard output. Check the exit status before sharing.

```sh
skill="/path/to/mstack/skills/mstack-feature-inventory"
node "$skill/render.mjs" "/path/to/inventory.json" > "/path/to/inventory.html"
node "$skill/render.mjs" "/path/to/inventory.json" --markdown > "/path/to/inventory.md"
```

Open the HTML offline or use the client's interactive renderer. When the client accepts only text, paste the Markdown summary and grouped rows or link the full report. No client-specific command is needed to invoke the analysis.
