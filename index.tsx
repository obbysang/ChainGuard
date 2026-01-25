
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  // Gracefully handle the error by displaying a message to the user.
  document.body.innerHTML = `
    <div style="font-family: sans-serif; text-align: center; padding: 2rem;">
      <h1>Application Error</h1>
      <p>Could not find the root element to mount the application.</p>
      <p>Please ensure you have a div with id="root" in your HTML file.</p>
    </div>
  `;
  console.error("Could not find root element to mount to");
} else {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
