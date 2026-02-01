
import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

// Sentinel: Verify required environment variables before mounting the app.
// This prevents silent crashes from top-level module initializations.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  root.render(
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif',
      padding: '20px',
      textAlign: 'center',
      backgroundColor: '#f8fafc'
    }}>
      <h1 style={{ color: '#0f172a', marginBottom: '16px' }}>🛡️ Security Configuration Required</h1>
      <p style={{ color: '#64748b', maxWidth: '500px', lineHeight: '1.6' }}>
        The <strong>VITE_GEMINI_API_KEY</strong> environment variable is missing.
        Please add it to your <code>.env.local</code> file to enable AI security scanning.
      </p>
    </div>
  );
} else {
  const App = lazy(() => import('./App'));

  root.render(
    <React.StrictMode>
      <Suspense fallback={null}>
        <App />
      </Suspense>
    </React.StrictMode>
  );
}
