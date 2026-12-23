# Browser contexts

Map each declared context to its allowed origins, purpose and lifetime. Prefer one owner for related reads and writes. Add a separate context when two journeys must keep independent documents alive. Mount only what the current task needs.

A context name does not establish an account. Recheck origin and document after redirects. A result from a previous context cannot authorize a command in the current one.
