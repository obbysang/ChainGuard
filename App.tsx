
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Scanner from './components/Scanner';
import Report from './components/Report';
import LandingPage from './components/LandingPage';
import HistoryPage from './HistoryPage';
import RegistryPage from './RegistryPage';
import EducationPage from './EducationPage';
import { analyzeContract } from './services/geminiService';
import { SecurityReport } from './types';
import { X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const Toast: React.FC<{ message: string, type: 'success' | 'error', onClose: () => void }> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-8 right-8 z-[100] p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-fade-in-up border ${
      type === 'success' ? 'bg-emerald-900 border-emerald-800 text-white' : 'bg-red-900 border-red-800 text-white'
    }`}>
      {type === 'success' ? <CheckCircle2 className="text-emerald-400" /> : <AlertCircle className="text-red-400" />}
      <span className="text-sm font-bold tracking-tight">{message}</span>
      <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg transition">
        <X size={16} />
      </button>
    </div>
  );
};

const SkeletonLoader: React.FC = () => (
  <div className="max-w-6xl mx-auto py-24 px-6 space-y-12 animate-pulse">
    <div className="h-64 bg-slate-200 rounded-[3rem]"></div>
    <div className="grid grid-cols-4 gap-6">
      <div className="h-24 bg-slate-200 rounded-[2rem]"></div>
      <div className="h-24 bg-slate-200 rounded-[2rem]"></div>
      <div className="h-24 bg-slate-200 rounded-[2rem]"></div>
      <div className="h-24 bg-slate-200 rounded-[2rem]"></div>
    </div>
    <div className="grid grid-cols-3 gap-12">
      <div className="col-span-2 space-y-6">
        <div className="h-32 bg-slate-200 rounded-[2rem]"></div>
        <div className="h-32 bg-slate-200 rounded-[2rem]"></div>
        <div className="h-32 bg-slate-200 rounded-[2rem]"></div>
      </div>
      <div className="h-96 bg-slate-200 rounded-[3rem]"></div>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const [report, setReport] = useState<SecurityReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const handleAnalyze = async (address: string, network: string, sourceCode?: string) => {
    // Security: Validate Ethereum address format to prevent malformed input and basic prompt injection
    const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
    if (!ethAddressRegex.test(address)) {
      setToast({
        message: "Invalid Ethereum address format. Must start with 0x followed by 40 hex characters.",
        type: 'error'
      });
      return;
    }

    setLoading(true);
    setToast(null);
    try {
      const result = await analyzeContract(address, network, sourceCode);
      setReport(result);
      setToast({ message: "Analysis completed successfully.", type: 'success' });
    } catch (err: any) {
      console.error(err);
      setToast({ message: "Failed to analyze contract. Please verify the address.", type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
  };

  return (
    <>
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      {loading ? (
        <div className="flex flex-col items-center">
           <SkeletonLoader />
           <div className="fixed inset-0 z-50 flex flex-col items-center justify-center glass bg-white/20">
              <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center border border-slate-100 flex flex-col items-center gap-6 animate-fade-in-up">
                 <Loader2 className="animate-spin text-pink-500" size={64} />
                 <div>
                    <h3 className="text-2xl font-black text-slate-900 mb-2">Analyzing Security</h3>
                    <p className="text-slate-500 font-medium">Scanning 120+ known exploits...</p>
                 </div>
              </div>
           </div>
        </div>
      ) : !report ? (
        <Scanner onAnalyze={handleAnalyze} loading={loading} isError={toast?.type === 'error'} />
      ) : (
        <Report report={report} onBack={handleReset} />
      )}
    </>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<Layout />}>
          <Route path="/app" element={<AppContent />} />
          <Route path="/app/history" element={<HistoryPage />} />
          <Route path="/app/registry" element={<RegistryPage />} />
          <Route path="/app/education" element={<EducationPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
