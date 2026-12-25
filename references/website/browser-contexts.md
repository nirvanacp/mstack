# Browser contexts

Map each declared context to its allowed origins, purpose and lifetime. Prefer one owner for related reads and writes. Add a separate context when two journeys must keep independent documents alive. Mount only what the current task needs.

A context name does not establish an account. Recheck origin and document after redirects. A result from a previous context cannot authorize a command in the current one.

## Desktop pages

Check the same task on a phone and a desktop. A site can choose controls by user agent as well as width. For an occasional desktop task, declare a second context with `lazy: true`. In Kotlin or Java pass `DesktopPage` after the color in `mount`. The default width is 1280 CSS pixels. The allowed range is 960 to 1600. Give the browser an opaque foreground view.

Prove the second page belongs to the intended owner before use. Retire it when the task ends or the owner changes. Only a lazy context accepts `unmount(context)`. A visible page or running action returns false. Wait for it to finish and try again. After mounting again, obtain fresh proof.
