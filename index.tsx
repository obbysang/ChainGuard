
import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

// Security Check: Verify environment variables before booting the app
// to prevent silent crashes and provide a user-friendly error UI.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  root.render(
    <div style={{
      padding: '40px',
      textAlign: 'center',
      fontFamily: 'Inter, system-ui, sans-serif',
      color: '#0f172a',
      background: '#f8fafc',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        background: 'white',
        padding: '48px',
        borderRadius: '32px',
        boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.05)',
        maxWidth: '500px'
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: '900', marginBottom: '16px' }}>🛡️ Security Configuration Required</h1>
        <p style={{ color: '#64748b', lineHeight: '1.6', marginBottom: '24px' }}>
          The <code>VITE_GEMINI_API_KEY</code> is missing. To use ChainGuard, please add your Gemini API key to your <code>.env.local</code> file.
        </p>
        <div style={{ fontSize: '12px', background: '#f1f5f9', padding: '12px', borderRadius: '12px', textAlign: 'left', fontWeight: '600' }}>
          VITE_GEMINI_API_KEY=your_key_here
        </div>
      </div>
    </div>
  );
} else {
  // Use lazy loading to prevent top-level module initializations
  // until we are sure the environment is ready.
  const App = lazy(() => import('./App'));

  root.render(
    <React.StrictMode>
      <Suspense fallback={null}>
        <App />
      </Suspense>
    </React.StrictMode>
  );
}
