
import React from 'react';
import ReactDOM from 'react-dom/client';
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

if (!import.meta.env.VITE_GEMINI_API_KEY) {
  rootElement.innerHTML = `
    <div style="font-family: sans-serif; padding: 2rem; color: #111827;">
      <h1 style="font-size: 1.5rem; font-weight: 600;">Configuration Error</h1>
      <p style="margin-top: 1rem;">The <code>VITE_GEMINI_API_KEY</code> is missing.</p>
      <p style="margin-top: 0.5rem;">Please create a <strong>.env.local</strong> file in the project root and add your key:</p>
      <pre style="background-color: #f3f4f6; padding: 1rem; border-radius: 0.25rem; margin-top: 1rem;">VITE_GEMINI_API_KEY="your_api_key_here"</pre>
      <p style="margin-top: 1rem;">After adding the key, please restart the development server.</p>
    </div>
  `;
} else {
  // Dynamically import the App component only when the API key is present.
  // This prevents the GoogleGenAI constructor from throwing an error on module load.
  import('./App').then(({ default: App }) => {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }).catch(error => {
    console.error("Failed to load the App component:", error);
    rootElement.innerHTML = `<div style="font-family: sans-serif; padding: 2rem; color: #b91c1c;"><h1>Application Error</h1><p>Could not load the main application. See the console for details.</p></div>`;
  });
}
