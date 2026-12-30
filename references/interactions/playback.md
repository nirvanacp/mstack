# Audio and video

## Sound policy

Keep browsing silent. Start sound only after an intentional playback action with the required permissions. Check [website playback support](website-playback.md) before promising a mode. Coordinate output so competing players cannot start together. Keep Stop reachable and give immediate feedback while preparing. Cancellation or refusal must preserve the prior selection.

Choose behavior for the product. A foreground video should pause when its viewer leaves. An authorized music player can continue through navigation when the runtime and site support it. Respect audio focus, device disconnection and background restrictions. Stop private playback on proof loss. Never change system volume.

Cancel pending starts on Stop, account change or interruption. Reject late callbacks for an earlier attempt or queue entry. Never let returning focus alone restart stopped sound. Preserve the current occurrence and position across queue edits. Advance only within the authorized sequence. Avoid triggering unintended read receipts.

Verify the selected item, progress and audible output separately. Try Stop during preparation, an interruption and a return. Check actual supported devices within [authorization](../foundations/safety.md). State which behaviors remain untested.

Treat signed media addresses as secrets. Validate destinations and redirects, resolve expired addresses afresh and [verify offline availability](../data/caching.md) before advertising downloads.
