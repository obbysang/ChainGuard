## 2025-02-04 - Top-level SDK Initialization Crash
**Vulnerability:** Top-level initialization of the GoogleGenAI SDK in `geminiService.ts` causes a silent, unrecoverable crash if the API key is missing or invalid.
**Learning:** This prevents React from rendering any UI, including error messages, resulting in a blank screen for the user. It violates the "fail securely" principle by not providing a user-friendly error state.
**Prevention:** Use lazy initialization or a factory pattern to defer SDK instantiation until it is actually needed, and wrap it in a try-catch block to handle missing configuration gracefully.
