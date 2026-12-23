# Verification

Run `moksha servelet check .` inside the module with disposable data and synthetic checks.json cases. Check health, valid operations, malformed bodies, cross-owner requests, stale revisions, duplicate creates, rollback and bounded pagination.

Restart and read back the written record. Check that errors contain no private details. Exercise the applet's recovery path when the service is unavailable. Report separately which module and client checks ran.
