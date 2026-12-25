# Files and media

Launch the picker from current user input. Validate receiving context, owner, MIME type and size before consuming a result. Treat cancellation and expired grants as recoverable. Keep opaque handles local and avoid durable device paths or content URIs.

Bound image caches and count bytes as downloads arrive. Stop at the size limit even if the server omitted the length. Limit decode dimensions and concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Test a disappearing provider and a large image. Confirm the destination before sharing.

## Website playback

Give a persistent player its own context and container so browsing cannot replace its document. If the site needs a window-sized layout, clip the container in native code. Keep the page attached and laid out while waiting for its first frame. Check that messages appear above the player and any open sheet. See [Kotlin placement and controls](../stacks/kotlin/overview.md#page-controls).

Follow the actual item, mute state and playback state. When the site advances, keep the current player size and update the item. During ads leave the site's controls reachable. Never change account settings or fake visibility to keep playing.

The site's countdown to the next item can keep running behind the native screen. Pause or cancel it when the native screen controls when to advance.

Check site permission before background or picture-in-picture playback. Without permission, block new starts when leaving the foreground, including delayed callbacks. Check that the player paused. If necessary, repeat an explicit pause within a deadline while the same player is active. Never retry a play/pause toggle.
