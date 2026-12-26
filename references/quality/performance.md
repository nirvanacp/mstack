# Performance

Measure frame times on a profileable, non-debuggable Dev build compiled ahead of time with a profile. A debuggable app can skip that compiled code and overstate jank. Record the compilation state. Keep it, the build type, device, dataset and network conditions fixed. Compare late frames with the official app on the same device and journey when available.

Repeat cold launch, warm return and cached startup separately. Record first useful row, first live window and input response. Compare typical and slow runs.

Collect a separate consented trace to locate delays. For supported diagnostics use fixed categories render, ready, input, retry, cache or resync and whole milliseconds from 0 to 1800000. Never encode site content in measurements. Remeasure with tracing off.

Measure the time between account proof and the first live rows before adding a [startup cache](../data/caching.md).

For [covered pages](../website/page-lifecycle.md#covered-pages), measure requests per second, CPU and memory. A player can retry blocked video in a tight loop. `page.net.holdMedia(true)` pauses playback without guaranteeing decoder release. If the page needs no video, try `page.net.block({ types: ["media"] })`. WebView delays some blocked video GET fetch results by up to ten seconds while covered. [Check detached images](../website/page-lifecycle.md#detached-images) after a long scroll. Test upload previews separately. Blocking images can also hide `blob:` previews.

## Feed updates

Measure the path between receiving a batch and drawing the first useful row. Compare a full replacement with a small update. Check both the normal window and a long list. Record the row count, payload bytes and allocations when available. A faster decoder alone does not establish faster input or startup.

Project only the fields the screen uses. Keep visible ranges bounded and [subscriptions tied to the active query](../data/feeds.md). For [Kotlin object feeds](../stacks/kotlin/overview.md#object-feeds), avoid decoding the same JSON twice. Keep text when comparing it lets the screen reuse expensive models. Measure both paths on repeated updates.

## Idle screens

On Android 11, an extra WebView created by the applet can keep requesting frames while `INVISIBLE` because it cannot finish drawing. While idle, keep it `VISIBLE` behind opaque native content, clip it to one pixel and exclude it from focus and accessibility.

Compose a native cover only while it is shown. Setting its host view to `GONE` can leave its animations running.

## Paint each pixel once

Call `setBackgroundColor` on the foreground view passed to `mount`. Use an opaque page color and update it with the theme. While the applet covers the website, the WebView runtime can skip both full-window background paints.

The foreground must be visible, fill the mount exactly and have no transform. The runtime keeps a backing color if the view has `clipBounds`, uses `clipToOutline` or has a legacy view `Animation`. In Compose, let the `ComposeView` supply the page color at rest. Paint it on individual pages only while they move over one another. See [mount and session recovery](../stacks/kotlin/overview.md#mount-and-session-recovery) before removing the window background.

Decode the bitmap off the main thread, then call `prepareToDraw()` on the same thread. Remove the placeholder only once the bitmap is opaque, has fully faded in and covers the entire box. Calculate the scale from the full box and bitmap dimensions. Rounding the source crop first can leave a strip uncovered.

In one scrolling feed on a mid-range Android 11 phone, these changes cut full-window paints per frame from about five to one or two. Median GPU time per frame fell from about 14 ms to 11 ms.
