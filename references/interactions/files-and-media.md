# Files and media

Launch the picker from current user input. Recheck the receiving context and owner on return. A grant supplies a handle and expiry. Do not infer type or size from the picker filter. Treat cancellation and expired grants as recoverable. Keep opaque handles local and avoid durable device paths or content URIs.

Declare `files` for picking and `media` for previews. Pass live handles to a declared command's `attachFiles` step. The page agent checks the staged file descriptions before the runtime permits byte transfer. Allow for renamed files and re-encoded stills. The batch takes up to 16 files and 16 MiB total after conversion. Supported photo sources can reach 32 MiB, with decoding sampled to 4,096 pixels per edge and 12,600,000 pixels overall.

Request image previews at display size within the toolkit limits. Kotlin and Java allow 2,048 pixels per edge and 1,048,576 pixels total. Flutter and React Native allow 256 pixels per edge. Use a placeholder for video, sources over 4 MiB or decode failure. Preview rotation can differ from the upload. Limit concurrent previews. Cancel work as rows detach. Release handles on success, failure, dismissal and account change. Test a disappearing provider and a large image.
