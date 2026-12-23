# Contracts

Use the generated Go module and its pinned library. Register servelet.Serve once in init after servelet.Migrate succeeds. Leave main empty. Keep the declared health endpoint inexpensive and assume no globals survive a request.

For each method specify route, owner scope, content type, field limits, status codes and response shape. Validate before allocation. Default budgets include 256 KiB each way, five seconds, fuel and 4096 Wasm pages. SQL results are capped at 10,000 rows and 4 MiB. Paginate well below these limits. Return stable errors without SQL or body text.
