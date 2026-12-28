# Website handoff

Check [engine support](../foundations/moksha-settings.md#check-both-engines) first. GeckoView cannot open isolated outside links or sign-in popups. Explain an unavailable route and preserve the return state. Never load an outside destination in the signed-in context as a workaround.

Use `showWebsite` for a site challenge and `openLink` for an outside destination in an isolated browser. Name the return screen in `WebsiteSheet.title`. For automatic return from the site, `until` matches the exact root-relative path including its query. Opening the sheet establishes visibility only.

Hide private UI first. Cancel the preceding visit even across contexts. Where cancellation is unavailable await hide and compare the latest request after each wait. A false open leaves the source screen in place. Clear pending feedback on every exit. If `contextReplaced` occurs, abandon that session.

Let the platform consume Back on overlays and the visible site before applet navigation. In WebView a gesture can open one popup at a time. Back can dismiss a sign-in popup while the site stays open. Await hide or site visibility false, then verify identity. Outside links do not send site visibility events. Avoid duplicating platform recovery controls.

Test a tapped link separately from a sign-in popup. WebView can load a matching plain HTTPS link in the original view. A separate window shares the site profile but has no page module. Check the result in the original page after the window closes.
