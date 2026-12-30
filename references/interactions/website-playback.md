# Website media

## Website playback

Apply the [sound policy](playback.md#sound-policy) to the site player. Keep browsing muted. Where pre-load silence is required, verify it before the first load. A post-mount call cannot undo sound already emitted. If safety requires silence before loading and the runtime cannot guarantee it, leave that path disabled.

Before unmuting verify the chosen item advances while muted and silence every other element in that context. Refuse ambiguous playback. Recheck after unmuting. A quiet opening can advance normally. If unmuting pauses playback, offer Play again. Never restart automatically. Announce the end of a live event only to viewers who saw it live or waiting. Treat a replay as ordinary video. Never mute a fixed interval before the natural end. Check transitions for clipped endings and hold an allowed cover until the first video frame.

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
