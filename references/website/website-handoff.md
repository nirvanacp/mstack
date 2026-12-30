# Website handoff

Use `showWebsite` for a site challenge and `openLink` for an outside destination. Name the return screen in `WebsiteSheet.title`. Opening the sheet establishes visibility only.

Hide private UI first. Cancel the preceding visit even across contexts. Where cancellation is unavailable await hide and compare the latest request after each wait. If the call returns false, keep the source screen in place and leave any file offer or retry to the runtime. Clear pending feedback on every exit. If `contextReplaced` occurs, abandon that session.

Let the platform consume Back before applet navigation. Check [engine support](../foundations/moksha-settings.md#check-both-engines) before promising an isolated link or sign-in popup. GeckoView supports neither. Explain the limitation and keep the current screen usable. People can choose WebView in Moksha Settings, which reopens the applet with a separate sign-in. Never switch automatically or open an outside destination in the signed-in context.

## Outside articles and files

For an existing applet, [rebuild](../distribution/building.md) against a runtime with Reader support. Keep the same `openLink` call. WebView opens the link in a separate profile without the site's session or page module. Outside links send no site visibility events.

On a loaded HTTPS page, choose "Reader view" in "Page options". The runtime formats article text inside the page and supplies text size controls. If it finds no readable article, the original page stays open. Check that Back or "Show original page" restores the page. Close the link and verify the return position in the applet.

For a PDF download the runtime offers "Open file in browser". Page options show the source host and available filename and size. Check that cancelling keeps the person in the applet.

## Site visits

Name the destination only when exact parameters and the page's own item agree. If the site drops the target, explain how to find it. Update instructions as steps finish. Check original pages for clipped text on narrow displays.

For a visit that can send a receipt require explicit intent for that opening. Recheck it on retries, fallback and reconnect. Revoke it on close, background or expiry.

For automatic return from the site, `until` matches the exact root-relative path including its query. In WebView a gesture can open one popup at a time. Back can dismiss a sign-in popup while the site stays open. Await hide or site visibility false. Verify identity on a neutral page before requesting the previous private route. Restore it only for the same verified owner. A request for a conversation can send a receipt even before it appears.

Test a tapped link separately from a sign-in popup. WebView can load a matching plain HTTPS link in the original view. A separate window shares the site profile but has no page module. Check the result in the original page after the window closes.
