# Compose a screen

Start with the content somebody came to see. Trace a line through the leading edges of the title, body and next item. Use smaller gaps within a group than between groups. Remove a nested surface if spacing alone still makes ownership clear. Reserve strong contrast for the next useful action.

## Type and color

Set body size and line spacing with a real paragraph in the supported scripts. Give readers a comfortable column on wide displays. Compare the same title on one and three lines. Let essential text wrap before shrinking it. Keep short metadata such as a source and age together. Collapse missing lines. Align actions along the bottom of equal-height cards in a row. Show zero explicitly and omit unknown counts with their labels. Use stable numeral widths for changing counters. Check text scaling, localized dates, plurals and mixed reading directions.

Assign colors by role in each supported theme. Derive an accent from artwork only if text, disabled controls and focus remain legible with both pale and dark images. Provide a stable fallback and avoid recoloring the screen as rows arrive. Check system bars, focus and disabled controls on each background. Reuse semantic roles across themes.

## Images and icons

Use approved assets and retain license and attribution. Choose one icon family and compare stroke weight and optical size side by side. Test recognition without surrounding copy. Label ambiguous actions. Give meaningful images a description and skip decorative duplicates.

Reserve the final aspect ratio before decoding. Crop a thumbnail around the subject, fit an image whose edges carry information and try a missing image at the same size. Avoid a wall of identical fallback tiles when a text layout works better. Check [bitmap coverage and drawing](../quality/performance.md#paint-each-pixel-once).

Check the painted edges of custom artwork. A Compose `Canvas` can draw beyond its measured bounds. At a screen width of 390 dp, for example, a curve can overlap the title even when the layout boxes fit. Scale the drawing to the available space or clip it at the intended crop.

## Available space

Reserve space for page notices, Cancel and Stop before fitting the title. Check at 200% text with a message above a small player. With the keyboard up, show the completion action and the whole field outline when the text fits. Type immediately after autofocus. Follow the [visit's focus rules](navigation.md#one-stack-per-tab). On a narrow screen move secondary metadata below the title. On a wide screen use a second pane if it saves repeated trips to a list. Resize with a selection, draft and scroll anchor. Keep one active detail, preserve focus and check [Back](navigation.md) after resizing.
