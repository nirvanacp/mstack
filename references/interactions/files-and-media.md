# Files and media

Declare `files`. Navigate to the upload form before picking. After `loadPath` returns true, the old document can still answer. Wait for a new document marker at the intended path and verify the owner there. A document change can invalidate grants.

Launch the picker from current user input. Recheck the context and owner on return. A grant supplies a handle and expiry. Keep handles local. Never persist device paths or content URIs. Treat cancellation and expired grants as recoverable. The picker filter cannot guarantee type or size.

Moksha reads up to 32 MiB per supported photo source. It samples stills for decoding within 4,096 pixels per edge and 12,600,000 pixels overall, corrects orientation and re-encodes as JPEG or PNG without the original metadata. Other files can retain metadata.

Pass live handles in the `files` array of a declared command's `attachFiles` step. Target an enabled `<input type="file">` on the covered page. Check the [image rules](../website/page-lifecycle.md#covered-pages) and accepted formats. The agent checks outgoing names, types and sizes before requesting permission for the step. Only then does the runtime stream parts of up to 2 MiB. It checks the action and grants before each part. A step takes up to 20 files and 16 MiB of prepared picker data. Confirm the [upload result](confirmation.md) separately.

Declare `media` for previews. Request images at display size. Kotlin and Java allow 2,048 pixels per edge and 1,048,576 pixels total. Flutter and React Native allow 256 pixels per edge. Use a placeholder for video, sources over 4 MiB or decode failure. Preview rotation can differ from the upload.

Limit concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Test a disappearing provider and a large image. Confirm the destination before sharing.
