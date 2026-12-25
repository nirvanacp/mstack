# Performance

Measure a non-debuggable Dev build. Record whether it was precompiled. Keep compilation state, build type, provider, device, dataset and network conditions fixed. Compare late frames with the official app on the same device and journey when available.

Repeat cold launch, warm return and cached startup separately. Record first useful row, first live window and input response. Compare typical and slow runs.

Collect a separate consented trace to locate delays. For supported diagnostics use fixed categories render, ready, input, retry, cache or resync and whole milliseconds from 0 to 1800000. Never encode site content in measurements. Remeasure with tracing off.
