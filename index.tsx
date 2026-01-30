
import React from 'react';
import ReactDOM from 'react-dom/client';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const apiKey = (import.meta as any).env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  rootElement.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif; text-align: center; padding: 20px;">
      <h1 style="color: #e11d48; margin-bottom: 16px;">Configuration Required</h1>
      <p style="color: #475569; max-width: 500px; line-height: 1.6;">
        The <strong>VITE_GEMINI_API_KEY</strong> environment variable is missing.
        Please create a <code>.env.local</code> file in the project root and add your Gemini API key.
      </p>
      <div style="margin-top: 24px; padding: 16px; background: #f1f5f9; border-radius: 8px; font-family: monospace;">
        VITE_GEMINI_API_KEY=your_key_here
      </div>
    </div>
  `;
} else {
  const root = ReactDOM.createRoot(rootElement);

  // Dynamically import App to prevent top-level module initialization crashes
  import('./App').then(({ default: App }) => {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }).catch(err => {
    console.error("Failed to load application:", err);
    rootElement.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif; text-align: center;">
        <h1 style="color: #e11d48;">Initialization Error</h1>
        <p>A critical error occurred while starting the application.</p>
      </div>
    `;
  });
}
