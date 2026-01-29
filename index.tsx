
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

if (!apiKey) {
  rootElement.innerHTML = `
    <div style="font-family: sans-serif; text-align: center; padding: 40px;">
      <h1 style="color: #ff4d4d; font-size: 24px;">Configuration Error</h1>
      <p style="color: #333; font-size: 16px;">
        The Gemini API key is missing. Please add it to your .env file.
      </p>
      <p style="color: #666; font-size: 14px;">
        Refer to the <code>.env.example</code> file for guidance.
      </p>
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
