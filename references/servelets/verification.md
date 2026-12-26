# Verification

## Before running a service

Check the module, revision and dependencies first. Only run trusted code. Both `moksha servelet check` and `moksha servelet run` execute the service in Node on your computer without a time limit. If you cannot establish trust, stop at reviewing the source and manifest.

`check` uses a throwaway database. `run` keeps its database across restarts. Neither supplies an applet caller. Verify account ownership in the consuming applet separately.

## Check a trusted service

Run `moksha servelet check .` inside the module with disposable data and synthetic checks.json cases. Check health, valid operations, malformed bodies, cross-owner requests, stale revisions, duplicate creates, rollback and bounded pagination.

Restart and read back the written record. Check that errors contain no private details. Exercise the applet's recovery path when the service is unavailable. Report separately which module and client checks ran.
