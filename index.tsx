
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Gracefully handle the missing API key by rendering a clear error message
// in the DOM, instead of crashing the entire application script.
if (!import.meta.env.VITE_GEMINI_API_KEY) {
  rootElement.innerHTML = `
    <div style="font-family: sans-serif; padding: 2rem; text-align: center; background-color: #FFFBEB; color: #92400E; border: 1px solid #FBBF24; border-radius: 0.5rem; margin: 2rem;">
      <h1 style="font-size: 1.5rem; font-weight: bold;">Configuration Error</h1>
      <p>The VITE_GEMINI_API_KEY is missing.</p>
      <p>Please create a <code>.env.local</code> file in the root of the project and add your API key to it:</p>
      <pre style="background-color: #FEF3C7; padding: 1rem; border-radius: 0.25rem; text-align: left; display: inline-block;">VITE_GEMINI_API_KEY=your_api_key_here</pre>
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
