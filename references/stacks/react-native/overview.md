# Overview

Open with openNative on attachment and provide the client through MokshaProvider. Call useRenderer below that provider. Use projectedStore with keyed selection for long lists. Keep Pressable feedback local. Register client.on('account', callback), inspect ownerEpoch and verified and call the returned unsubscribe on unmount.

Use the NativeRenderer client's showWebsite(context, { sheet }) or openLink(context, url, sheet). Subscribe with client.onWebsite(callback) and clean it up. Dropping a Promise leaves the visit pending. Await client.showWebsite(context, { visible: false }) before replacing a visit.

Follow [command receipt recovery](../../interactions/recovery.md) for every `perform`. Use the full key with `NativeRenderer`. Read `(await client.lookup(key)).receipt` and await `client.markReviewed(key)` after review.
