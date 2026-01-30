## 2025-05-22 - Silent Crash on Missing Environment Variables
**Vulnerability:** Top-level module initialization that throws errors (like `new GoogleGenAI()`) causes a silent, unrecoverable crash if required environment variables are missing, resulting in a blank page for users.
**Learning:** React cannot catch or handle errors that occur during the initial module import phase. This prevents any Error Boundary from working and stops the application from rendering any UI.
**Prevention:** Avoid top-level initialization of modules that may throw based on environment state. Use dynamic imports for the main application and implement a plain HTML/DOM-based check in the entry point (`index.tsx`) to display friendly error messages before the application attempts to load.
