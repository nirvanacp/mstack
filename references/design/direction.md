# Choose a direction

Use this for a new identity or a requested redesign. For a local change inherit the applet's current design and nearest working screen.

Name a repeated action, what gets in its way on the website and what the applet can remove. Check the riskiest [capability](../foundations/capabilities.md) before designing around it.

Pair each distinct journey with its approved mobile reference when available. A compact player and an expanded queue give different controls priority. Identify what draws the eye first, which action stays in reach and how people return. Distinguish observations from your own choices. Without a reference, start with familiar Android interactions and the product's content.

Only for an unsettled layout, compare two arrangements with identical synthetic content. Change what dominates, how much fits and where the next action lives. A palette swap proves little.

| Task | Try | Compare against |
| --- | --- | --- |
| Read an essay | A quiet text column with a distinctive title and source line | A photo lead that costs the first paragraph |
| Scan a community feed | Flat rows with aligned counts and compact previews | Expanded excerpts that save opening each thread |
| Find a video | A poster grid with duration on each image | A list with enough text to distinguish similar titles |
| Resume music | A persistent compact player with queue context | An artwork-led detail with reachable transport controls |
| Reply to a conversation | Group consecutive messages around the composer | Individually attributed replies when quoting matters |
| Compare products | Align prices and variants across rows | Larger photos when appearance decides the choice |
| Triage work or alerts | Emphasize status, change and next action | Group by time when recency matters more |

Follow the owner's direction. Where the brief leaves room, choose the stronger arrangement and explain the tradeoff. Keep a card, gradient, badge or animation when it helps grouping, contrast, recognition or feedback.

## Specify the mobile journey

Sketch the first viewport of each core destination in the plan. A short description in reading order is enough if another builder could place the controls without guessing. Include the following decisions.

- **Hierarchy.** What identifies this product? Name the first thing the eye should find, what sits beside or below it, what repeats and what stays visible on scroll. Choose a [pattern](patterns.md) for each task.
- **Composition.** Specify type roles and sizes, spacing, alignment, image shapes and crops, icon family, accent and contrast. Use [representative content](composition.md) to choose dimensions. Show how a long title and absent imagery change the layout. Request the data the design needs and name a useful fallback for missing fields.
- **Interaction.** Place the primary action within reach. Separate secondary actions from navigation. Specify selection, press feedback, loading, interruption and [Back](navigation.md). Say which position, focus or active item survives the return.

Pick a recurring detail grounded in the content, such as a source line paired with a distinctive headline style or a cover shape repeated in the player. Use a consistent set of [icons and image treatments](composition.md#images-and-icons). Keep familiar actions easy to recognize and label ambiguous ones. Preserve [accessible targets](accessibility.md) even in dense layouts.

For example, a reading feed can lead with publication identity, a two-line headline and a trailing thumbnail. Let the whole story open it. Give Save its own target. In the article, give the space to the text and collapse the toolbar on scroll. Back restores the story in place. A row of equally weighted text links on both screens loses those distinctions.

For a player, the compact strip can show artwork, title and Pause above navigation. Tapping the title expands the same item into artwork, progress, transport and queue. Collapse keeps the position and returns to the same collection. Check [playback and toolkit limits](../interactions/files-and-media.md#website-playback) before promising controls.

Keep durable decisions in the existing brief or [design notes](../../templates/design-system.md). Link to real components as they become available. Use the selected toolkit's controls, layout, accessibility and motion facilities. A toolkit change should preserve the intended experience wherever supported.

## Website visits

Trace launch, the primary tap, its destination and return. For each step distinguish applet UI, an intentional visit to the visible site and missing support. A browser supplying data or playback behind the applet is different from handing the person its controls.

Keep routine browsing and supported interactions in the applet. A slow response, missing field or pending account check should leave a useful [native state](screen-states.md) with a safe next step. Hide private content until proof returns. Never retry an uncertain effect.

For sign-in, required site interaction or a capability the applet cannot provide, explain why the website is needed. Label the action with its real destination, preserve site prompts and controls, and [check the return](../website/website-handoff.md) under current account proof. Record the trigger, reason and return behavior. Count a site-assisted step separately from native completion. Flag unexpected visits as defects.
