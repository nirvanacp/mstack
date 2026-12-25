# Standalone and lite

Standalone bundles the renderer and works without Moksha. Lite requires a compatible Moksha installation and consent. Both keep their own browser and data. A user switching variants starts with separate login, drafts and caches.

Keep the same product name and generated labelSuffix. Retain the Lite launcher aliases and badge resources. Keep the launcher filter in the variant manifests to avoid duplicate icons. Test consent refusal and reconnection without losing the foreground.

Check paths for private identifiers before declaring `websiteRoutes`. Lite normally reports the origin and a salted digest of the full address. With routes the renderer also sees the path and matching declared query names, even on visits that match no route. Keep canonical addresses within 8,192 UTF-8 bytes.
