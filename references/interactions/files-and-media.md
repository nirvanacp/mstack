# Attachments and uploads

For uploads declare `files`. Navigate to the upload form before picking. After `loadPath` returns true, the old document can still answer. Wait for a new document marker at the intended path and verify the owner there. A document change can invalidate grants.

Check [browser support](../foundations/moksha-settings.md#check-both-engines) before offering file transfer. GeckoView lacks binary page file transfer. If the user switches to WebView, verify the sign-in again before requesting files.

## Get grants

Launch the picker from current user input. Bind the result to its owner, recipient and options across recreation. Include export scope, whether to include notes and a request ID. Cancel if any are lost. Never widen the selection after recreation. Stage removable attachments locally with the recipient visible. Only Send authorizes transfer. Treat camera results the same way. Keep the source until confirmation or discard.

### Build an ordered selection

For a native Android picker, subtract the current selection from the product limit. Disable Add at zero, request a single item at one and cap multiple selection at the remaining count where supported. Check the result again because some pickers ignore the limit. Android read access alone does not create a Moksha file grant.

For example, with three places left, the picker returns a photo, an unreadable file and another photo. Validate each item off the UI thread. Keep both valid photos in the order returned, even if the second preview finishes first. Explain what was skipped. Number the accepted items after the existing ones. Let the person inspect the order and renumber after removal or reordering. If the provider cannot guarantee tap order, describe only the order shown.

For native results, accept only readable content URIs from the picker. Check the actual type, limit bytes while reading and bound image dimensions before decoding a [preview](#previews). Reject unsafe input even when its name looks right. Keep a placeholder for a valid file that lacks a preview.

Before applying any result, match the owner, draft, request and selection revision. For a replacement, match the original item too. Drop stale results and release their resources. Keep the old item until the new one passes.

Cancel leaves the previous selection intact. Retry opens a fresh request for the remaining places. Disable Next while validation is pending or the selection fails the destination's requirements. Explain what to fix. Try a mixed batch, a full selection, cancellation and a late result after removal or an account switch.

### Share or transfer files

For sharing, prepare a unique immutable private copy off the main thread. Recheck owner, selection and destination before giving temporary read access. Cancel private exports on screen or proof loss. Put cleanup in a finally path. If a grant is still active, arrange cleanup after it ends. Verify removal and never reuse the name because a previous reader could see the next file. Only explicit Save writes to the gallery. Keep speech on device unless the person approves a network voice.

Recheck the context and owner on return. The picker filter cannot guarantee type or size. Each grant supplies a handle and expiry. Keep handles local. Never persist device paths or content URIs.

The limits below apply to Moksha grants. Kotlin `session.pickFiles(types, multiple)` accepts a single or multiple choice without a numeric cap from the caller. The runtime can refuse an entire request over its limits. In that case preserve earlier choices and ask for a smaller batch. When grants arrive, release any the applet cannot accept.

| Source | Files per request | Maximum window grants after request | Total per attachment step |
| --- | --- | --- | --- |
| Picker | 16 | 32 | 16 MiB after conversion |
| Applet | 20 | 40 | 256 MiB |

Both window limits count existing grants from either source. One step accepts at most 20 files in all. The byte budgets are separate.

Moksha reads up to 32 MiB per supported photo source. It samples stills for decoding within 4,096 pixels per edge and 12,600,000 pixels overall, corrects orientation and re-encodes as JPEG or PNG without the original metadata. Other files can retain metadata.

For an edited file call Kotlin `session.offerFiles(context, files)` or Java `session.getFiles().offer(context, files)`. Use regular files under the app's `filesDir` or `cacheDir`. Remove unwanted metadata first. The runtime sends the original bytes under a neutral name with the extension. An account change during the offer can cancel it. Keep the files unchanged until the grants end. The applet owns cleanup.

## Attach and confirm

Pass live handles from either source in the `files` array of a declared command's `attachFiles` step in that context. The default target is an enabled `<input type="file">`. Check the [image rules](../website/page-lifecycle.md#covered-pages) and accepted formats.

Each `attachFiles` step requests the files again. Keep each grant live through the last step that uses it.

A cancelled or expired command stops the transfer. So does releasing a grant, reaching its five-minute expiry or losing the owning account. Bytes already delivered cannot be recalled.

Confirm the [upload result](confirmation.md) separately. If attachment moves the page, split attachment and save. After `ownerChanged`, verify the original owner again and inspect the destination for the intended file before allowing save. [Reconcile](recovery.md) any missing result.

## Restricted content

Apply the source's current restrictions to preview, forwarding, copy, printing, sharing, downloads and external tools. Recheck on each action and on return. Remove a blocked or expired preview immediately. For remote pictures that require consent, reserve a labelled placeholder and prevent the request itself, including prefetch. Keep a one-time reveal separate from a saved exception for a verified source. Check request counts before and after reveal. If the embedded page already made the request, report that limitation.

## Previews

Declare `media` for previews. Request images at display size. Kotlin and Java allow 2,048 pixels per edge and 1,048,576 pixels total. Flutter and React Native allow 256 pixels per edge. Use a placeholder for video, sources over 4 MiB or decode failure. Preview rotation can differ from the upload.

Bound image caches and count bytes as downloads arrive. Stop at the size limit even if the server omitted the length. Limit decode dimensions and concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Treat cancellation and expired grants as recoverable. Test a disappearing provider and a large image. Confirm the destination before sharing.
