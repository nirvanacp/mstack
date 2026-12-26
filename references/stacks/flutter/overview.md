# Overview

Open MokshaSession on attachment and discard stale opens. Check mounted and generation before setState. Retain focus and scroll controllers across rebuilds. Listen for AccountChanged on session.events and compare context, owner.ownerEpoch and owner.verified. Cancel subscriptions in dispose.

Use session.showWebsite(context, sheet: sheet) or session.openLink(context, url, sheet: sheet). Observe WebsiteChanged. Dropping a Future leaves the visit pending. Await session.showWebsite(context, visible: false). Test system Back separately from Close because FlutterFragmentActivity can forward Back to Flutter.

Follow [command receipt recovery](../../interactions/recovery.md) for every `perform`. Await `session.lookup(key)` and `session.markReviewed(key)`.
