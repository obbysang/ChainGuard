
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} catch (error) {
  console.error("Application failed to start:", error);
  const errorElement = document.createElement('div');
  errorElement.textContent = "Application failed to start. Please check the console for details and ensure your VITE_GEMINI_API_KEY is set correctly in .env.local.";
  errorElement.style.color = "red";
  errorElement.style.padding = "20px";
  errorElement.style.fontFamily = "sans-serif";
  errorElement.style.textAlign = "center";
  document.body.innerHTML = '';
  document.body.appendChild(errorElement);
}
