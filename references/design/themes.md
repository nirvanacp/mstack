# Applet themes

Use the [theme selection procedure](../../skills/mstack-theme/SKILL.md) first. These are authoring defaults. The applet supplies the resources and components. Keep one screen implementation and resolve its colors, type and shapes by role at the root. Keep browser content, permission prompts and the [Moksha Settings panel](accessibility.md#in-app-menu) under their respective owners.

## Moksha theme

Use "Moksha theme" in questions, option labels and settings. Reserve `moksha-theme` for identifiers and technical references.

This is a single warm, paper-like theme. Reading stays white even in Android dark mode. Reserve dark backgrounds for immersive photos, video and playback. A compact player can sit above navigation as a dark strip.

| Role | Value and use |
| --- | --- |
| Page, raised surface, footer | `#FFFFFF` for content, `#FBF7EF` for bars and sheets, `#F3ECE0` for a distinct footer |
| Selected row, resting chip, placeholder | `#F7F1E6`, `#F1E8DA`, `#E9E1D1` |
| Heading, body, secondary, muted | `#22100C`, `#1E1419`, `#3B2F35`, `#65585E` |
| Divider, border | `#3C1828` at 12% and 24%. Strengthen outlines when needed to identify a control. |
| Primary, pressed, on primary | Wine `#5E1A14`, `#4A140F`, white |
| Error or unread | `#A0322F` with an explicit message, count or shape |
| Media, on media, accent | `#231A1D`, `#F7F1E6`, `#ECC6A0` |

Use gold for at most one exceptional action, such as Create. Run a vertical gradient through `#F7D98C`, `#E8BA5C` at 48% and `#D29A3C`, with `#C99636` edging and `#2A1406` text. Reserve the cream, apricot, rust and plum sequence (`#F6EBE0`, `#F2D6C4`, `#EBA985`, `#D8673F`, `#A0322F`, `#4E1430`) for artwork and empty illustrations. Keep actual media recognizable.

Start with 16 dp side margins, 4 dp fine adjustments, 8 or 10 dp within a group and 20 or 28 dp between groups. Use 3 dp corners for controls and images, 8 dp at sheet tops, circles for people and squares for publications, communities and covers. Separate rows with hairlines. Reserve soft elevation for floating menus and overlapping sheets.

Draw outline icons on a 24-unit grid with a 1.8 stroke and round caps and joins. Reinforce selection with fill, a heavier label or an underline. Give focus a 2 dp outline with 3 dp clearance. Preserve [48 dp Android targets](accessibility.md) around compact glyphs.

### Bundle the theme fonts

Use Zen Maru Gothic at 400, 500 and 700. Set welcome, screen and section titles at 32, 22 and 18 sp bold. Start body text at 15 sp with 1.5 line height and details at 13 sp. Use IBM Plex Mono Regular for counts, times, code and short labels. For uppercase labels use 11 sp with 0.08 em tracking. Honor font scaling.

The Moksha app uses different fonts. Get [Zen Maru Gothic](https://github.com/google/fonts/tree/main/ofl/zenmarugothic) and [IBM Plex Mono](https://github.com/google/fonts/tree/main/ofl/ibmplexmono) from Google Fonts or their official upstream projects. Bundle the fonts so the first screen works offline. Include each family's full license and copyright notice in the [format Moksha Settings can display](../foundations/moksha-settings.md#bundled-licenses).

Register each weight in the toolkit and apply it through the theme's text roles. If a family is unavailable, document the rounded sans or monospace substitute.

Measure how much the fonts add to the APK. If you subset a large family, keep the supported scripts and attribution. Rename the subset when the license's Reserved Font Name terms require it.

## Classic dark and classic light

Use the toolkit's familiar neutral dark or light surfaces, standard Android type hierarchy and the applet's existing shapes where available. Choose a legible accent for each background. The following starter pairs are suggestions for a project with no palette.

| Role | Classic dark | Classic light |
| --- | --- | --- |
| Page / surface | `#121212` / `#202124` | `#FFFFFF` / `#F5F5F5` |
| Body / secondary | `#F5F5F5` / `#C4C7C5` | `#191C1B` / `#454746` |
| Primary / on primary | `#A8C7FA` / `#062E6F` | `#174EA6` / `#FFFFFF` |
| Selected / error | `#253856` / `#FFB4AB` | `#E6EFFF` / `#A02020` |

## Check the result

For the Moksha theme, inspect the built APK for the fonts and notices. On a cold offline launch, verify the rendered family and weight for each role, including headings, body text and counters. Try mixed scripts and characters outside the bundled fonts to check glyph fallback.

Resolve icons, system bars, dialog scrims, focus, progress, placeholders, selection, pressed and disabled states in every palette. Check normal text at 4.5:1 and large text and meaningful control boundaries at 3:1 against their actual backgrounds. Check labels over both bright and dark artwork. Repeat with large text and missing art. Change themes mid-task, return and relaunch. Check the selected option and the active item separately.
