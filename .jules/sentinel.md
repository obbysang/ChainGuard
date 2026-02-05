## 2025-05-14 - Top-level module initialization crash
**Vulnerability:** Top-level imports of modules that perform initialization checks (e.g., `new GoogleGenAI()`) cause a silent, unrecoverable crash if a required environment variable is missing.
**Learning:** This prevents React from rendering any error UI, resulting in a blank page and poor fail-secure behavior.
**Prevention:** Use lazy initialization patterns for service clients and ensure that environment variable checks happen within a try-catch block or after the application has partially mounted.
