# Files and media

Launch the picker from current user input. Validate receiving context, owner, MIME type and size before consuming a result. Treat cancellation and expired grants as recoverable. Keep opaque handles local and avoid durable device paths or content URIs.

Limit decode dimensions and concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Test a disappearing provider and a large image. Confirm the destination before sharing.

## Files the applet makes

With the `files` capability, lend an edited file through Kotlin `session.offerFiles(context, files)` or Java `session.getFiles().offer(context, files)`. Pass the grant handles to `attachFiles` in that context. Use regular files under the app's `filesDir` or `cacheDir`. Remove unwanted metadata first. The page receives the original bytes under a neutral name with the extension.

Offer at most 20 files at once. A window holds 40 grants. One step takes at most 20 files total, with separate budgets of 256 MiB for offered files and 16 MiB for prepared picker files. Leave each offered file unchanged until its grant ends. Release, expiry after five minutes or loss of the owning account stops even a transfer in progress. The applet still owns cleanup of the file.

If attaching moves the page, split attachment and save. An `ownerChanged` result leaves the effect uncertain. Prove the original owner again and inspect the destination for the intended attachment before allowing save. [Reconcile](recovery.md) any missing publication result.
