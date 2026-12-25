# Files and media

For uploads declare `files`. Navigate to the upload form before picking. After `loadPath` returns true, the old document can still answer. Wait for a new document marker at the intended path and verify the owner there. A document change can invalidate grants.

## Get grants

Launch the picker from current user input. Recheck the context and owner on return. The picker filter cannot guarantee type or size. Each grant supplies a handle and expiry. Keep handles local. Never persist device paths or content URIs.

| Source | Files per request | Maximum window grants after request | Total per attachment step |
| --- | --- | --- | --- |
| Picker | 16 | 32 | 16 MiB after conversion |
| Applet | 20 | 40 | 256 MiB |

Both window limits count existing grants from either source. One step accepts at most 20 files in all. The byte budgets are separate.

Moksha reads up to 32 MiB per supported photo source. It samples stills for decoding within 4,096 pixels per edge and 12,600,000 pixels overall, corrects orientation and re-encodes as JPEG or PNG without the original metadata. Other files can retain metadata.

For an edited file call Kotlin `session.offerFiles(context, files)` or Java `session.getFiles().offer(context, files)`. Use regular files under the app's `filesDir` or `cacheDir`. Remove unwanted metadata first. The runtime sends the original bytes under a neutral name with the extension. Keep the files unchanged until the grants end. The applet owns cleanup.

## Attach and confirm

Pass live handles from either source in the `files` array of a declared command's `attachFiles` step in that context. The default target is an enabled `<input type="file">`. Check the [image rules](../website/page-lifecycle.md#covered-pages) and accepted formats.

The runtime first describes each file to the page agent by name, MIME type and size. The agent checks the input restrictions and requests permission for the step. Only then does the runtime stream parts of up to 2 MiB. It checks the action and grants before each part. Release, expiry after five minutes or loss of the owning account can stop a transfer in progress.

Confirm the [upload result](confirmation.md) separately. If attachment moves the page, split attachment and save. After `ownerChanged`, verify the original owner again and inspect the destination for the intended file before allowing save. [Reconcile](recovery.md) any missing result.

## Previews

Declare `media` for previews. Request images at display size. Kotlin and Java allow 2,048 pixels per edge and 1,048,576 pixels total. Flutter and React Native allow 256 pixels per edge. Use a placeholder for video, sources over 4 MiB or decode failure. Preview rotation can differ from the upload.

Bound image caches and count bytes as downloads arrive. Stop at the size limit even if the server omitted the length. Limit decode dimensions and concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Treat cancellation and expired grants as recoverable. Test a disappearing provider and a large image. Confirm the destination before sharing.

## Website playback

Give a persistent player its own context and container so browsing cannot replace its document. If the site needs a window-sized layout, clip the container in native code. Keep the page attached and laid out while waiting for its first frame. Check that messages appear above the player and any open sheet. See [Kotlin placement and controls](../stacks/kotlin/overview.md#page-controls).

Follow the actual item, mute state and playback state. When the site advances, keep the current player size and update the item. During ads leave the site's controls reachable. Never change account settings or fake visibility to keep playing.

The site's countdown to the next item can keep running behind the native screen. Pause or cancel it when the native screen controls when to advance.

Check site permission before background or picture-in-picture playback. Without permission, block new starts when leaving the foreground, including delayed callbacks. Check that the player paused. If necessary, repeat an explicit pause within a deadline while the same player is active. Never retry a play/pause toggle.
