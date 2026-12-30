# Files and media

For uploads declare `files`. Navigate to the upload form before picking. After `loadPath` returns true, the old document can still answer. Wait for a new document marker at the intended path and verify the owner there. A document change can invalidate grants.

Check [browser support](../foundations/moksha-settings.md#check-both-engines) before offering file transfer. GeckoView lacks binary page file transfer. If the user switches to WebView, verify the sign-in again before requesting files.

## Get grants

Launch the picker from current user input. Bind the result to its owner, recipient and options across recreation. Cancel if any are lost. Stage removable attachments locally with the recipient visible. Only Send authorizes transfer. Keep the source until confirmation or discard.

For sharing, prepare a unique immutable private copy off the main thread. Recheck owner, selection and destination before giving temporary read access. Cancel private exports on screen or proof loss. Clean up temporary copies on every exit after grants end and verify removal. Only explicit Save writes to the gallery. Keep speech on device unless the person approves a network voice.

Recheck the context and owner on return. The picker filter cannot guarantee type or size. Each grant supplies a handle and expiry. Keep handles local. Never persist device paths or content URIs.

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

The runtime first describes each file to the page agent by name, MIME type and size. The agent checks the input restrictions and requests permission for the step. Only then does the runtime stream parts of up to 2 MiB. It checks the action and grants before each part.

A cancelled or expired command stops the transfer. So does releasing a grant, reaching its five-minute expiry or losing the owning account. Bytes already delivered cannot be recalled.

Confirm the [upload result](confirmation.md) separately. If attachment moves the page, split attachment and save. After `ownerChanged`, verify the original owner again and inspect the destination for the intended file before allowing save. [Reconcile](recovery.md) any missing result.

## Previews

Declare `media` for previews. Request images at display size. Kotlin and Java allow 2,048 pixels per edge and 1,048,576 pixels total. Flutter and React Native allow 256 pixels per edge. Use a placeholder for video, sources over 4 MiB or decode failure. Preview rotation can differ from the upload.

Bound image caches and count bytes as downloads arrive. Stop at the size limit even if the server omitted the length. Limit decode dimensions and concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Treat cancellation and expired grants as recoverable. Test a disappearing provider and a large image. Confirm the destination before sharing.

## Sound policy

Plan foreground, background and picture-in-picture behavior before building the player. Default to silence. Require site permission and a supported route for each mode. First prove the riskiest playback path on an [explicitly authorized phone](../foundations/safety.md) before promising it. Without access keep the claim open and continue independent work.

Give one player state machine sole authority to unmute. List each explicit start gesture, including any playback tab. Browsing grants none. Refuse starts during page motion. Keep trial limits independent of the sound switch.

Show pressed feedback within one frame of Play, then Preparing with Cancel. Only a live press of Play or another explicit playback control can authorize sound. Resolve any required consent before changing the queue or player. Cancellation leaves both intact. Give that attempt one generation, owner, queue occurrence, player and monotonic deadline to first playback. Bind it to the visible item and current interruption count. Check remembered consent only after the owner and destination settle. Share the remaining time across permission, lookup, preparation and fallback. Check all of them before each start, after callbacks and when timers fire. On refusal or expiry explain why and offer an in-place remedy and fresh Play.

Pause, remote Stop, unplug, sleep expiry, owner loss, drag to another item or transfer to site controls cancel pending starts even before a player exists. Stop output immediately on Pause, Stop, unplug, expiry or owner loss. End retries and clear Preparing. Pause countdowns whenever Cancel leaves view.

Cut output before querying state or queuing cleanup. For foreground playback do this on navigation, cover, focus loss or background, before the exit animation. Cancel pending starts and forget audible state on interruption. Require confirmed silence before opening any window over Stop, including settings and sharing. Start one deadline at the first loss of control. Later navigation cannot extend it. Never change device volume or mute. Close the applet's player if necessary and report unresolved output.

Keep Stop reachable even without metadata. Close stops sound. Minimize keeps Stop visible. A deliberate Pause then Play on the same uninterrupted item may retain the chosen sound setting. A timer, idle reading, restored focus or return to the app never grants permission. Only a fresh press can restart stopped sound.

Keep page mute separate from applet audio. A muted page must stay silent while an authorized local player runs. Verify both outputs independently. Check Home during preparation, return and Play again. Test cancellation, a late answer, headset removal and a permission refusal.

For downloads distinguish saved files from progress. Check a cold offline start and actual offline playback under applicable proof rules. Reserve turns for small visible downloads. Keep unread buffered parts through the read-ahead limit and bound repeat fetches. Exercise a slow reader.

Treat signed addresses as secrets. Validate the observed origin, path and parameter structure across authorized samples and redirects. Use the exact address in memory for one request. Resolve again from the stable source next time.

Bind notification controls and queued work to their original item and owner. Update controls when the queue changes. Count pause time across sleep. Preserve the timer and expanded state on authorized advance. Reordering must never replay or truncate tracks. Stop before any next item that leaves a receipt. Cover private video frames and small windows on proof loss.

## Website playback

Apply the [sound policy](#sound-policy) to the site player. Keep browsing muted. If safety requires silence before loading and the runtime cannot guarantee it, leave that path disabled.

Before unmuting verify the chosen item advances while muted and silence every other element in that context. Refuse ambiguous playback. Recheck after unmuting. A quiet opening can advance normally. If unmuting pauses playback, offer Play again. Never restart automatically. Announce the end of a live event only to viewers who saw it live or waiting. Treat a replay as ordinary video. Check transitions for clipped endings and hold an allowed cover until the first video frame.

Try protected content in the visible player first. With a supporting runtime, mount the player with `SiteOptions(protectedMedia = true)` in Kotlin or `new SiteOptions(false, null, true)` in Java. Leave it off elsewhere. This option is separate from file previews and autoplay.

The applet WebView can ask the person to allow one protected media identifier request. Both the requesting origin and the top page must match the context’s HTTPS start origin. A request while the page is covered waits for a visible website visit in a resumed window. Popups, mixed permissions and a second simultaneous request are refused. Navigation cancels the pending request. Covering the page or pausing while the prompt is open cancels it too.

Handle refusal without reopening the prompt in a loop. The website, device and account still determine whether playback is available. A preview or a Pause button does not prove the full item plays. Check the item, advancing position and audible output separately.

When the window stops, the runtime pauses WebView or deactivates the GeckoView session and invalidates account proof. Verify that audio actually paused and check the owner again on return. Activity recreation closes the browser. Test rotation during sign-in and playback. See [Kotlin configuration changes](../stacks/kotlin/overview.md#screens-and-back).

Give a persistent player its own context and container so browsing cannot replace its document. If the site needs a window-sized layout, clip the container in native code. Keep the page attached and laid out while waiting for its first frame. Check that messages appear above the player and any open sheet.

Follow the actual item, mute state and playback state. When the site advances, keep the current player size and update the item. During ads leave the site's controls reachable. Never change account settings or fake visibility to keep playing.

An automatic item change can retire [account proof](../website/authentication.md#proof-across-contexts) in the same document. Clear old media metadata and reject late callbacks. Verify the player again before reopening its private observation. If the owner differs or proof fails, explicitly pause and confirm silence. Covering a page or releasing native controls can leave audio running. Check a delayed Play after sign-out and a headset disconnect during navigation.

The site's countdown to the next item can keep running behind the native screen. Pause or cancel it when the native screen controls when to advance.

When leaving a foreground-only player, verify pause. If necessary, repeat an explicit pause within a deadline while the same player is active. Never use a toggle to silence playback. Pause only verified local media.

GeckoView lacks explicit audio mute. In WebView with Kotlin and Java, call `session.setAudioMuted(context, true)` to silence local output when a pause cannot reach every player. Check the result. False means the browser could not confirm the change. Muting covers the mounted site, its popup and outside links until unmount or an explicit unmute. Keep a visible way to restore sound on a fresh press. A new mount starts audible. Keep mute intent in applet state across recreation. If it is set, request mute again after mounting and wait for confirmation before allowing playback. A muted stream can still advance and use data. Request pause separately and never infer remote playback state from this result.

## Page controls

[Kotlin](../stacks/kotlin/overview.md#page-controls) and [Java](../stacks/java/overview.md#page-controls) can place a page inside the applet. React Native and Flutter lack these calls. GeckoView cannot force autoplay. In WebView enable `SiteOptions.autoplay` only when applet controls must start playback without a page gesture. It defaults to false and applies only while the page is in place.

Call `session.place(context, place)` and check the result. False means the request failed. Opening the site or an outside link suspends the current placement. Moksha restores it automatically when the visit closes.

| Place | Behavior |
| --- | --- |
| `PagePlace.COVERED` | The applet covers the page. Playback can continue. |
| `PagePlace.PICTURE` | The page draws in its container. The applet keeps input and commands work. |
| `PagePlace.TOUCH` | The person uses the page directly. Account checks work but commands are refused. |

Declare only local playback operations in the page module's `controls`. The handler receives an argument object and the document and returns JSON or a promise of JSON. It skips account checks and the action log. Use [browser navigation](../website/browser-contexts.md) to move and a [command](commands.md) to write.
