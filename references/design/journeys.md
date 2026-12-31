# Design a journey

Follow the person from entry through the primary action, result and return. Read supplied images with their flow descriptions. Preserve the intended outcome when a step is missing from a drawing. Distinguish a native action, a necessary [website visit](../website/website-handoff.md) and a gap in the [selected build](../foundations/capabilities.md). A fallback can work while the requested native action remains unfinished.

Choose [layout](composition.md) and [motion](motion.md) for the activity. Start with a real component and representative content. Check a narrow screen and enlarged text. Reuse what works across the next journey.

## Examples

Adapt these examples to the product. Preserve the applet's existing components and navigation.

| Screen | Design decision | Stress case |
| --- | --- | --- |
| Home or onboarding | Lead with the first useful action. Defer permissions until needed. | Return after declining access. Can the person continue? |
| Feed or notifications | Align repeated fields and distinguish unread items without relying on color. | Insert rows above the viewport. Keep the anchor and reveal hidden bars on a short list. |
| Search | Keep the query editable and filters reversible. | Type a second query before the first returns. Retire the old [feed](../data/feeds.md). |
| Profile or detail | Keep identity and the primary task together. Defer secondary fields. | Replace the document during loading. Hide private fields until [proof](../website/authentication.md#identity) returns. |
| Thread | Limit indentation and expose the parent of deep replies. | Delete the parent and enlarge text. Keep the reply target clear. |
| Form or composer | Keep errors by their fields and preserve a draft under its owner and target. | Cancel the [picker](../interactions/files-and-media.md), then interrupt a send. Follow [recovery](../interactions/recovery.md). |
| Player or viewer | Keep playback controls reachable without covering captions. | Leave during playback. Check [page and media lifetime](../../skills/mstack-media/SKILL.md) and sound on return. |
| Settings or sheet | Group by consequence. Show the current value and a clear exit. | Dismiss with Back. Check focus and the [Moksha Settings panel](accessibility.md#in-app-menu). |

For empty, offline and delayed content use [screen states](screen-states.md). For a failed session, keep reconnection reachable after the mounted foreground disappears. Check recovery in the [selected toolkit](../foundations/sdk-discovery.md).
