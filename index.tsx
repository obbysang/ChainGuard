
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Security Enhancement: Fail securely if the API key is missing.
// The original code would crash with a blank screen, revealing a poor user experience and a potential configuration issue.
// By checking for the key here, we provide a clear error message without exposing sensitive information.
if (!import.meta.env.VITE_GEMINI_API_KEY) {
  rootElement.innerHTML = `
    <div style="font-family: sans-serif; padding: 2rem; color: #333;">
      <h1 style="color: #d9534f;">Configuration Error</h1>
      <p>The <strong>VITE_GEMINI_API_KEY</strong> is missing.</p>
      <p>Please create a <code>.env.local</code> file in the root of the project and add your API key like this:</p>
      <pre style="background-color: #f5f5f5; padding: 1rem; border-radius: 4px;"><code>VITE_GEMINI_API_KEY=your_api_key_here</code></pre>
      <p>After adding the key, please restart the development server.</p>
    </div>
  `;
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
