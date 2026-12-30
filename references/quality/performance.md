# Performance

Use the [default Dev APK](../distribution/building.md). Check whether Android marks the installed app debuggable. [Moksha debug mode](../foundations/moksha-settings.md#declare-defaults) controls recording prompts independently. Compare the same journey before and after the change. Record both revisions. Match and report the build type, compilation state, device, workload and network conditions.

On an emulator, record the WebView version and the active graphics renderer for each run. After a [graphics failure](debugging.md), keep software and hardware results separate.

Measure at least two cold starts. Time the first launch after an update separately from other cold launches, warm returns and cached starts. Match Android's `Displayed` event to the current package and launch time. Leave first display unmeasured if you cannot match it. Time the first useful live content and the first enabled action from that same launch. A cached row can appear before either. Check input response once the action is available.

Measure the first scroll after cold start separately from repeated scrolling. Use the same list, distance and gesture. Time each tab press to the first useful destination frame, separating first visits from returns. Time first and repeat viewer, menu and sheet openings. Count interruptions to input and private covers. With authorized synthetic content, sample a recording twice a second across tab change, open, Back, Home and return to find blank intervals. Report late and total frames for each interval where available. Keep host render times separate.

Report the run count. A single run cannot establish a trend. With repeated trials, compare typical and slow runs. For a debuggable build, report janky frames out of total frames for the measured interval. Debuggable apps can skip compiled code and overstate jank. These coarse counts describe the Dev build only and cannot predict release performance.

If the Dev build is profileable and non-debuggable, measure frame times with ahead-of-time compilation using a profile. Compare late frames with the official app on the same device and journey when available.

If tracing is available, collect a separate trace with consent to locate delays. For supported diagnostics use fixed categories render, ready, input, retry, cache or resync and whole milliseconds from 0 to 1800000. Never encode site content in measurements. Remeasure with tracing off.

Fix specific main thread work before comparing debug runs. Defer secondary contexts until needed. Start idle delays after the first screen settles and wait through presses, scrolling and field focus. Measure the time between account proof and the first live rows before adding a [startup cache](../data/caching.md).

For [covered pages](../website/page-lifecycle.md#covered-pages), measure requests per second, CPU and memory. A player can retry blocked video in a tight loop. `page.net.holdMedia(true)` pauses playback without guaranteeing decoder release. If the page needs no video, try `page.net.block({ types: ["media"] })`. WebView delays some blocked video GET fetch results by up to ten seconds while covered. [Check detached images](../website/page-lifecycle.md#detached-images) after a long scroll. Test upload previews separately. Blocking images can also hide `blob:` previews.

For an authorized synthetic recording, a local contact sheet can reveal pauses that frame totals miss. For example, run `ffmpeg -i journey.mp4 -vf "fps=2,scale=320:-2,tile=4x4" sheet-%03d.png` on permitted material only. Compare adjacent frames with the input timeline. Use frame timing separately for short transitions.

Cancel queued prefetch and outstanding list preparation handles when scrolling starts. Do not start a second player context before the first list needs it. Check the first opening of every menu and sheet for time spent measuring text before the panel draws. At 60 Hz a frame has about 16.7 ms, at 120 Hz about 8.3 ms. Trace a missed frame to a specific operation before changing the animation.

## Set acceptance limits

Use the display interval, 1000 ms divided by the active refresh rate, as the frame budget. Aim for a pressed indication on the next frame, no blank frames, no missed or duplicate inputs and no extra account checks on a purely local return. Count these separately. Review a transition frame by frame at the original recording rate for jumps, duplicate layers and a live target under an exiting panel. Two samples a second cannot establish these results.

Before coding, put a numeric target and measurement conditions beside each latency in the feature plan. Use a supplied target where available. Otherwise measure the unchanged starter for display and the first working journey for live data, input and return. Use those medians as provisional ceilings for subsequent changes under matching conditions. Record individual runs, the slowest run and any dependency wait. Investigate regressions before accepting a new baseline. Label missing measurements untested. A slow baseline alone cannot establish acceptable latency.

## Feed updates

Measure the path between receiving a batch and drawing the first useful row. Compare a full replacement with a small update. Check both the normal window and a long list. Record the row count, payload bytes and allocations when available. A faster decoder alone does not establish faster input or startup.

Project only the fields the screen uses. Keep visible ranges bounded and [subscriptions tied to the active query](../data/feeds.md). For [Kotlin object feeds](../stacks/kotlin/overview.md#object-feeds), avoid decoding the same JSON twice. Keep text when comparing it lets the screen reuse expensive models. Measure both paths on repeated updates.

## Idle screens

On Android 11, an extra WebView created by the applet can keep requesting frames while `INVISIBLE` because it cannot finish drawing. While idle, keep it `VISIBLE` behind opaque native content, clip it to one pixel and exclude it from focus and accessibility.

Measure [retained tabs](../design/navigation.md#one-stack-per-tab) at rest and after switching. Check that hidden pages no longer schedule work. Keep observable reads free of writes.

Draw a sheet frame first. Reserve final row heights as content arrives or delay answers until stable. Keep dismissal available.

Compose a native cover only while it is shown. Setting its host view to `GONE` can leave its animations running.

## Paint each pixel once

Call `setBackgroundColor` on the foreground view passed to `mount`. Use an opaque page color and update it with the theme. While the applet covers the website, the WebView runtime can skip both full-window background paints.

The foreground must be visible, fill the mount exactly and have no transform. The runtime keeps a backing color if the view has `clipBounds`, uses `clipToOutline` or has a legacy view `Animation`. In Compose, let the `ComposeView` supply the page color at rest. Paint it on individual pages only while they move over one another. See [mount and session recovery](../stacks/kotlin/overview.md#mount-and-session-recovery) before removing the window background.

Decode the bitmap off the main thread, then call `prepareToDraw()` on the same thread. Remove the placeholder only once the bitmap is opaque, has fully faded in and covers the entire box. Calculate the scale from the full box and bitmap dimensions. Rounding the source crop first can leave a strip uncovered.

In one scrolling feed on a mid-range Android 11 phone, these changes cut full-window paints per frame from about five to one or two. Median GPU time per frame fell from about 14 ms to 11 ms.
