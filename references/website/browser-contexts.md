# Browser contexts

Map each declared context to its allowed origins, purpose and lifetime. Prefer one owner for related reads and writes. Add a separate context when two journeys must keep independent documents alive. Mount only what the current task needs.

A context name does not establish an account. Recheck origin and document after redirects. A result from a previous context cannot authorize a command in the current one.

When screens share a hidden page, serialize operations that move or use its current view. Release the page between polls. Recheck the owner and route when work resumes.

For a mounted single-page site with an account reader, use `openPath` with a root-relative path and optional query. Use `back` only for the expected previous address. True proves the account at the destination. Cancellation, a newer move, a redirect or a replacement document can interrupt proof. On false, check that the destination is still wanted before proceeding. On a direct load, the site can embed the first list in the document and send no list reply. A reader that relies on tapped replies can then wait forever. In that case, load a lightweight page on the same site, prove the account again and call `openPath` for the destination. Use a direct `loadPath` only as a last resort and verify again.
