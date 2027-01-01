# Measure responsiveness

Start with the delay someone experiences. Compare the same journey before and after under matching build, device, content and network conditions. Use the [default Dev build](../distribution/building.md). Record revisions, individual runs and limits. Keep host numbers separate from device measurements. Debug timings cannot predict release performance.

For startup distinguish first display, useful live content and first enabled action. Separate cold launches from warm returns. For scrolling or navigation compare late frames against total frames and time from input to useful content. A smoother animation can still delay input. Check memory, stale content and lost taps. Use supplied targets where available.

Trace the delay through the screen, SDK, browser and data source. With permission use [diagnostics](debugging.md) to isolate the cause. Try one change, then measure again with tracing off.

## Check the cost of work moved earlier

For [reactive screens](../../skills/mstack-reactive/SKILL.md), count subscriptions opened and closed, document moves, cancelled requests and duplicate commands. Separate queue time from navigation, proof, read, decode and the first frame with useful content. A frame callback cannot establish that images have painted. Record totals and late frames together. Repeat under the same conditions before claiming an improvement.

For a spare document compare an idle hit, a tap during preparation, a miss and no preview. Include the cost before the tap. Skip or remove the optimization if work delays a more important journey, increases pressure or creates visible side effects.

## Optional techniques

These techniques are optional. Choose one that addresses a measured problem.

### Feed updates

Measure the path between receiving a batch and drawing the first useful row. Compare a full replacement with a small update. Check both the normal window and a long list. Record the row count, payload bytes and allocations when available. A faster decoder alone does not establish faster input or startup.

Project only the fields the screen uses. Keep visible ranges bounded and [subscriptions tied to the active query](../data/feeds.md). For [Kotlin object feeds](../stacks/kotlin/overview.md#object-feeds), avoid decoding the same JSON twice. Keep text when comparing it lets the screen reuse expensive models. Measure both paths on repeated updates.

### Idle screens

Measure [retained tabs](../design/navigation.md#one-stack-per-tab) at rest and after switching. Check that hidden pages no longer schedule work. Keep observable reads free of writes.

Compose a native cover only while it is shown. Setting its host view to `GONE` can leave its animations running.

### Paint each pixel once

Call `setBackgroundColor` on the foreground view passed to `mount`. Use an opaque page color and update it with the theme. While the applet covers the website, the WebView runtime can skip both full-window background paints.

The foreground must be visible, fill the mount exactly and have no transform. The runtime keeps a backing color if the view has `clipBounds`, uses `clipToOutline` or has a legacy view `Animation`. In Compose, let the `ComposeView` supply the page color at rest. Paint it on individual pages only while they move over one another. See [mount and session recovery](../stacks/kotlin/overview.md#mount-and-session-recovery) before removing the window background.

Decode the bitmap off the main thread, then call `prepareToDraw()` on the same thread. Remove the placeholder only once the bitmap is opaque, has fully faded in and covers the entire box. Calculate the scale from the full box and bitmap dimensions. Rounding the source crop first can leave a strip uncovered.
