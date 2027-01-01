# Website handoff

Use a visible visit for a product requirement, protected step or specific capability gap. For ordinary applet controls [implement the action](../../skills/mstack-action/SKILL.md) by default. If the site must take over, label the destination before leaving. Let the person choose whether to copy private text. A clipboard copy, opened page or return cannot establish success.

Use `showWebsite` for a site challenge and `openLink` for an outside destination. Name the return screen in `WebsiteSheet.title`. Opening the sheet establishes visibility only.

Hide private UI first. Cancel the preceding visit even across contexts. Where cancellation is unavailable await hide and compare the latest request after each wait. If the call returns false, keep the source screen in place and leave any file offer or retry to the runtime. Clear pending feedback on every exit. If `contextReplaced` occurs, abandon that session.

Let the platform consume Back before applet navigation. Check [engine support](../foundations/moksha-settings.md#check-both-engines) before promising an isolated link or sign-in popup. GeckoView supports neither. Explain the limitation and keep the current screen usable. People can choose WebView in Moksha Settings, which reopens the applet with a separate sign-in. Never switch automatically or open an outside destination in the signed-in context.

## Mobile and desktop layouts

Start the visit in the mobile context. When the applet offers a fallback, explain which step needs the site and let the person stay in the applet. Ask again for a new visit. Keep any background desktop context separate.

On supported builds, open **Page options** on an HTTPS page and choose **Desktop view**. Choose **Mobile view** to switch back. Each switch loads the current address again and can discard unsent text. Finish editing first. A site can still serve the same layout. Close while in desktop view and check that the next visit opens on mobile. Verify the return screen and signed-in account after each visit. Older builds and engines without a layout switch may omit the option.

## Outside articles and files

For an existing applet, [rebuild](../distribution/building.md) against a runtime with Reader support. WebView opens the link in a separate profile without the site's session or page module. Outside links send no site visibility events. Supply the source title, detail and colors in `WebsiteSheet`. Outside links ignore its return path. Never infer a completed action from regained focus.

Check the [installed SDK](../foundations/sdk-discovery.md) for the four-argument `openLink(context, url, sheet, panel)`. Kotlin and Java applets can supply a `computer.nirvana.moksha.runtime.LinkPanel` for source actions and discussion. Give each visit a new unattached Android view with wrap-content height. Leave the grip and navigation inset to the runtime. Keep long content scrollable within four fifths of the window. Handle `compact(true)` and `compact(false)` as requests to shrink and restore the row. Let `back()` return true only when it closes a layer within the panel. Move text entry back to the applet before showing the keyboard.

With a panel attached, the browser puts its controls above the article. A plain `LinkPanel` resizes the page whenever its height changes. Choose `ExpandableLinkPanel` for a discussion or menu that should overlay the page without moving the article.

A grip tap restores the controls. Dragging down asks the panel to handle Back and otherwise compacts the row. If the SDK offers `ExpandableLinkPanel`, implement `expand()` to open the discussion on an upward drag. Keep it open on repeated drags. Supply an accessible button for the same action.

Return true from `isExpanded()` only while a discussion or menu overlays the article. The runtime reads this during layout, so use a local flag without side effects. A summary can grow as data arrives. Keep it short, allow room for page controls and avoid animating its height because each change can resize the page.

Bind controls to the original item. Check the owner again before a private read or action. Remove inaccessible content immediately. Subscribe when the view attaches and release subscriptions on detach. A cancelled or failed visit might never attach the view. Keep the source actions available after returning too. An older provider or a retry after a failed visit can show just the ordinary header. Check scroll, Back, reopening another story, large text and the case where the link fails.

When the SDK exposes `openLink(context, url, sheet, panel, readerSize)`, use it for a person's preference to start in Reader view. The size accepts 16 to 30 pixels. Pass zero for normal browsing. A null panel keeps the ordinary header. The browser can still open the normal page if extraction is slow or the page has no suitable article. Do not retry the visit or infer a layout from the return value.

When the link opens in Reader view, the close button returns to the applet. System Back does the same after any panel dismissal. Use "Show original page" in Page options for the publisher's layout. Also try "Reader view" in Page options on a loaded HTTPS page. The runtime formats article text inside the page and supplies text size controls. If it finds no readable article, the original page stays open. When the person entered Reader view from this menu, Back and the close button restore the page first. Close the link and verify the return position in the applet.

For a PDF download the runtime offers "Open file in browser". Page options show the source host and available filename and size. Check that cancelling keeps the person in the applet.

## Site visits

Name the destination only when exact parameters and the page's own item agree. If the site drops the target, explain how to find it. Update instructions as steps finish. Check original pages for clipped text on narrow displays, especially static pages without a mobile viewport. Use a mobile layout for sign-in. Treat a page as clean only after the expected document finishes and the relevant fields are positively absent or unchanged. An inconclusive check cannot justify discarding work.

For a visit that can send a receipt require explicit intent for that opening. Recheck it on retries, fallback and reconnect. Bind it to the owner, destination and visit. Revoke it on close, background or expiry. Never carry permission to an outside destination into a second opening.

Record the actual sign-in return route during discovery. Keep credentials and verification codes on the visible site. Never copy a challenge into a native field. For automatic return from the site, `until` matches the exact root-relative path including its query. In WebView a gesture can open one popup at a time. Back can dismiss a sign-in popup while the site stays open. Await hide or site visibility false. Verify identity on a neutral page before requesting the previous private route. Restore it only for the same verified owner. A request for a conversation can send a receipt even before it appears.

Test a tapped link separately from a sign-in popup. WebView can load a matching plain HTTPS link in the original view. A separate window shares the site profile but has no page module. Check the result in the original page after the window closes.
