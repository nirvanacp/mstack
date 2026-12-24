# Files and media

Declare the `files` capability. If a gesture needs a new upload page, navigate before opening the picker. When `loadPath` returns true, the old document can still answer. For example, publish a fresh marker per document and wait for a different marker at the intended path. Verify the owner there before picking. A document change can invalidate the grants.

Launch the picker from current user input. Validate receiving context, owner, MIME type and size before consuming a result. Treat cancellation and expired grants as recoverable. Keep opaque handles local and avoid durable device paths or content URIs.

Pass live picker handles in the `files` array of an `attachFiles` step. Only the covered page running the command receives the files. The default target is an enabled `<input type="file">`. Check the [image rules](../website/page-lifecycle.md#covered-pages) and the formats the form accepts.

Moksha applies orientation and strips original metadata when it re-encodes supported still photos as JPEG or PNG. Other files can retain metadata. Confirm the [upload result](confirmation.md) separately.

Limit decode dimensions and concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Test a disappearing provider and a large image. Confirm the destination before sharing.
