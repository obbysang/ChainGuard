
import React, { useState, useEffect } from 'react';
import { NETWORKS } from '../types';
import { Search, Loader2, Clipboard, Eraser, Cpu, Database, Info, History, Zap } from 'lucide-react';

interface ScannerProps {
  onAnalyze: (address: string, network: string, sourceCode?: string) => void;
  loading: boolean;
  isError?: boolean;
}

const EXAMPLES = [
  { name: 'Safe (DAI)', address: '0x6B175474E89094C44Da98b954EedeAC495271d0F', network: 'eth' },
  { name: 'Caution (Token)', address: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2', network: 'eth' },
  { name: 'Dangerous (Meme)', address: '0x123...example', network: 'polygon' }
];

const Scanner: React.FC<ScannerProps> = ({ onAnalyze, loading, isError }) => {
  const [address, setAddress] = useState('');
  const [network, setNetwork] = useState(NETWORKS[0].id);
  const [statusMessage, setStatusMessage] = useState('');
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (loading) {
      const messages = [
        "Fetching contract code...",
        "Running AI analysis...",
        "Calculating risk score...",
        "Generating report..."
      ];
      let idx = 0;
      const interval = setInterval(() => {
        setStatusMessage(messages[idx]);
        idx = (idx + 1) % messages.length;
      }, 1500);
      return () => clearInterval(interval);
    } else {
      setStatusMessage('');
    }
  }, [loading]);

  const handleAnalyze = () => {
    if (!address) return;

    // Validate Ethereum address format
    const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/;
    if (!ethAddressRegex.test(address)) {
      // If invalid, we rely on the parent's toast or we could add local feedback.
      // For now, we just prevent submission to maintain security.
      console.warn('Invalid Ethereum address submitted:', address);
      return;
    }

    onAnalyze(address, network);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setAddress(text);
    } catch (err) {
      console.error('Failed to paste:', err);
    }
  };

  const handleClear = () => {
    setAddress('');
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 animate-fade-in-up">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-pink-50 rounded-full text-pink-500 font-black text-[10px] uppercase tracking-widest mb-4 shadow-sm">
          <Zap size={12} fill="currentColor" />
          AI-Powered Security v2.0
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">AI Security Scanner</h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
          The only AI-powered plain-English security tool. Scan any smart contract across 6+ networks in seconds.
        </p>
      </div>

      <div className={`bg-white rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 md:p-12 mb-12 transition-all duration-500 ${isError ? 'animate-shake border-red-200' : ''}`}>
        {/* Address Input Section */}
        <div className="mb-10 group">
          <div className="flex items-center justify-between mb-4">
            <label className="block text-[13px] font-black text-slate-400 uppercase tracking-[0.2em]">Contract Address</label>
            <div className="relative">
              <button 
                onMouseEnter={() => setShowTooltip(true)} 
                onMouseLeave={() => setShowTooltip(false)}
                className="text-slate-300 hover:text-slate-500 transition"
              >
                <Info size={16} />
              </button>
              {showTooltip && (
                <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-slate-900 text-white text-[10px] rounded-xl shadow-xl z-20 animate-fade-in-up">
                  Enter any 0x wallet or contract address to begin analysis.
                </div>
              )}
            </div>
          </div>
          <div className="relative flex items-center">
            <Search className={`absolute left-6 transition-colors duration-300 ${address ? 'text-pink-500' : 'text-slate-300'}`} size={24} />
            <input 
              type="text" 
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              maxLength={42}
              placeholder="Paste 0x contract address..." 
              className="w-full pl-16 pr-32 py-6 bg-slate-50 border border-slate-100 rounded-3xl text-slate-900 focus:bg-white focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 outline-none transition-all duration-300 font-mono text-lg"
            />
            <div className="absolute right-4 flex gap-2">
              <button onClick={handlePaste} className="p-3 text-slate-400 hover:text-pink-500 transition-all hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100 active:scale-90">
                <Clipboard size={20} />
              </button>
              <button onClick={handleClear} className="p-3 text-slate-400 hover:text-slate-600 transition-all hover:bg-white rounded-xl shadow-sm border border-transparent hover:border-slate-100 active:scale-90">
                <Eraser size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Visual Chain Selector (Grid: 3 Desktop, 2 Mobile) */}
        <div className="mb-12">
          <label className="block text-[13px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 text-center">Select Network</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {NETWORKS.map(nw => (
              <button
                key={nw.id}
                onClick={() => setNetwork(nw.id)}
                className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-3 transition-all duration-300 group hover:translate-y-[-2px] ${
                  network === nw.id 
                    ? 'border-pink-500 bg-pink-50/30 text-pink-600 ring-4 ring-pink-500/10 scale-[1.02]' 
                    : 'border-slate-50 bg-white hover:border-slate-200 text-slate-500'
                }`}
              >
                <span className={`text-3xl transition-transform duration-300 group-hover:scale-110 ${network === nw.id ? 'filter saturate-[1.2]' : 'filter saturate-[0.8]'}`}>
                  {nw.icon}
                </span>
                <span className="font-bold text-sm tracking-tight">{nw.name}</span>
                <span className="text-[10px] font-black opacity-40 uppercase tracking-widest">{nw.nativeCurrency}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleAnalyze}
          disabled={loading || !address}
          className="w-full py-8 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white font-black rounded-3xl shadow-2xl shadow-slate-300 flex flex-col items-center justify-center gap-2 transition-all transform active:scale-[0.98] text-xl uppercase tracking-widest relative overflow-hidden group"
        >
          {loading ? (
            <>
              <div className="flex items-center gap-3">
                <Loader2 className="animate-spin" size={28} />
                Scanning...
              </div>
              <span className="text-xs font-bold text-slate-400 animate-pulse">{statusMessage}</span>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 group-hover:scale-105 transition-transform duration-300">
                <Cpu size={28} className={address ? 'animate-pulse text-pink-400' : ''} />
                Analyze Contract
              </div>
              {!address && <span className="text-[10px] text-white/40 mt-1">Enter address to start</span>}
            </>
          )}
          {loading && <div className="absolute bottom-0 left-0 h-1 bg-pink-500 transition-all duration-1000" style={{ width: '100%' }}></div>}
        </button>
      </div>

      {/* Example Contracts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
        <div className="animate-fade-in-up stagger-1">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <Zap size={24} className="text-pink-500" />
            Educational Examples
          </h3>
          <div className="space-y-4">
            {EXAMPLES.map((ex, i) => (
              <button 
                key={i}
                onClick={() => { setAddress(ex.address); setNetwork(ex.network); }}
                className="w-full p-6 bg-white border border-slate-100 rounded-[2rem] text-left hover:shadow-xl hover:translate-x-1 transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="font-bold text-slate-900 group-hover:text-pink-500 transition">{ex.name}</div>
                  <div className="text-xs font-mono text-slate-400 truncate w-48">{ex.address}</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-pink-50 transition-colors">
                  <Clipboard size={16} className="text-slate-300 group-hover:text-pink-400" />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="animate-fade-in-up stagger-2">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <History size={24} className="text-pink-500" />
            Recent Scans
          </h3>
          <div className="bg-slate-50/50 border border-slate-100 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center h-[260px] group transition-all hover:bg-white hover:shadow-inner">
            <Database size={40} className="text-slate-200 mb-4 group-hover:scale-110 group-hover:text-slate-300 transition-all duration-500" />
            <p className="text-slate-400 text-sm font-medium">Your audit history will appear here. No wallet needed.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scanner;
