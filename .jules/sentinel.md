## 2025-05-15 - Top-Level Module Initialization Crash
**Vulnerability:** Top-level instantiation of classes that perform environment variable checks (e.g., `new GoogleGenAI({ apiKey })`) can cause a silent, unrecoverable crash if the variable is missing. This prevents React from rendering any error UI, resulting in a blank screen.
**Learning:** React cannot catch errors that occur during the module evaluation phase (import time).
**Prevention:** Use lazy initialization (getters) for modules that depend on environment variables, and verify critical variables in the application entry point before dynamically importing the rest of the app.
