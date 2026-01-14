## 2024-08-05 - Insecure Vite `define` Configuration Exposing API Key

**Vulnerability:** A critical vulnerability was discovered where the `GEMINI_API_key` was hardcoded into the client-side bundle. This was caused by the use of Vite's `define` configuration option in `vite.config.ts` to expose `process.env.GEMINI_API_KEY`. This makes the key publicly accessible to anyone inspecting the application's JavaScript files.

**Learning:** The root cause was a misunderstanding of how Vite's `define` feature works. It's a direct text replacement, meaning the value of the environment variable at build time is embedded into the client-side code. This is a highly insecure practice for secrets.

**Prevention:** To prevent this in the future, all environment variables intended for client-side use must be prefixed with `VITE_` as per Vite's official documentation. This makes it explicit that the variable will be exposed. For sensitive keys, the recommended approach is to use a backend proxy that can securely store and use the key, without ever exposing it to the client. The `.env.example` file should also be used to document required environment variables.
