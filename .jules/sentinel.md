## 2024-08-05 - Client-Side API Key Exposure via Vite's `define`

**Vulnerability:** A critical vulnerability was identified where the `GEMINI_API_KEY` was exposed to the client-side. The `vite.config.ts` file used a `define` block to substitute `process.env.GEMINI_API_KEY` directly into the compiled JavaScript, making the key publicly accessible in the browser.

**Learning:** The root cause was a misunderstanding of how Vite handles environment variables. Unlike traditional Node.js environments, Vite's `define` feature is not suitable for secrets, as it performs a direct string replacement. Any variable injected this way becomes part of the client-side bundle.

**Prevention:** To prevent this in the future, all client-exposed environment variables must be prefixed with `VITE_` (e.g., `VITE_GEMINI_API_KEY`) and accessed via `import.meta.env.VITE_GEMINI_API_KEY`. This is Vite's standard, secure mechanism for managing environment variables. Developers should be trained to avoid using `define` for any sensitive information.
