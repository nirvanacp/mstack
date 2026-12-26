# Application identity

Keep the generated application ID, product name and labelSuffix. Development builds add "(Dev)" to the name. Keep the launcher filter in its generated manifest to avoid duplicate icons. Compare the exact ID, signer and version code before an upgrade. A different ID creates separate sessions, files and drafts.

Check paths for private identifiers before declaring `websiteRoutes`. Declaring routes can expose paths and matching query names to the renderer even on visits that match no route. Keep canonical addresses within 8,192 UTF-8 bytes.
