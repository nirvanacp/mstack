# Performance

Measure a non-debuggable Dev build. Record whether it was precompiled. Keep compilation state, build type, provider, device, dataset and network conditions fixed. Compare late frames with the official app on the same device and journey when available.

Repeat cold launch, warm return and cached startup separately. Record first useful row, first live window and input response. Compare typical and slow runs.

Collect a separate consented trace to locate delays. For supported diagnostics use fixed categories render, ready, input, retry, cache or resync and whole milliseconds from 0 to 1800000. Never encode site content in measurements. Remeasure with tracing off.

Measure the time between account proof and the first live rows before adding a [startup cache](../data/caching.md).

For [covered pages](../website/page-lifecycle.md#covered-pages), measure requests per second, CPU and memory. A player can retry blocked video in a tight loop. `page.net.holdMedia(true)` pauses playback without guaranteeing decoder release. If the page needs no video, try `page.net.block({ types: ["media"] })`. WebView delays some blocked video GET fetch results by up to ten seconds while covered. [Check detached images](../website/page-lifecycle.md#detached-images) after a long scroll. Test upload previews separately. Blocking images can also hide `blob:` previews.
