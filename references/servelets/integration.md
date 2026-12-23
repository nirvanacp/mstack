# Integration

Declare the service ID in moksha.json services and match the client schema. Use the supported LocalService callback or bundle the checked dist/servelet.wasm. For ID notes place it at moksha-services/notes.wasm under Android main assets and write notes.wasm.sha256 alongside it as 64 lowercase ASCII hex characters without a newline.

Compute the digest from the checked bytes. Verify both entries in the APK and rebuild the consumer after any service change. Handle conflicts, invalid requests and unavailable modules separately.
