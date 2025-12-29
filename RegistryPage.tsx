
import React from 'react';
import { Globe, ShieldCheck, ExternalLink, Search, Info, Verified, ArrowUpRight } from 'lucide-react';

const VERIFIED_AUDITS = [
  { name: 'Uniswap V3 Factory', address: '0x1F98431c8aD98523631AE4a59f267346ea31F984', network: 'Ethereum', score: 98, date: 'Verified 2024' },
  { name: 'Aave Pool V3', address: '0x87870B27F51f6b03397129acb0213078dB7D5E8d', network: 'Ethereum', score: 96, date: 'Verified 2024' },
  { name: 'USDC Token', address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eb48', network: 'Ethereum', score: 100, date: 'Verified 2023' },
  { name: 'Polygon Bridge', address: '0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf', network: 'Ethereum', score: 92, date: 'Verified 2023' },
  { name: 'Lido Staked ETH', address: '0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84', network: 'Ethereum', score: 95, date: 'Verified 2024' },
  { name: 'MakerDAO Psm', address: '0x89B78CfA322F6C573f8d5dA96509506059d330CC', network: 'Ethereum', score: 97, date: 'Verified 2024' },
];

const RegistryPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-8 animate-fade-in-up">
      <div className="relative mb-20 overflow-hidden rounded-[48px] bg-slate-900 p-16 text-white shadow-2xl group">
         {/* Background Decoration */}
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px] animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-pink-600/10 blur-[100px] animate-pulse"></div>

        <div className="relative z-10">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl glass transition-transform group-hover:rotate-12">
              <ShieldCheck className="text-pink-500" size={28} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-400">Global Verification</span>
          </div>
          <h1 className="mb-6 max-w-2xl text-5xl font-black leading-tight tracking-tight md:text-6xl">
            The source of <br /><span className="text-pink-500">Web3 truth.</span>
          </h1>
          <p className="max-w-xl text-lg text-slate-400 font-medium leading-relaxed">
            Immutable, timestamped audit results stored on the ChainGuard Registry. Search 1.2M+ pre-audited contracts.
          </p>
        </div>
      </div>

      <div className="mb-16 animate-fade-in-up stagger-1">
        <div className="relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-pink-500 transition-colors" size={24} />
          <input 
            type="text" 
            placeholder="Search verified audits by name or address..." 
            className="w-full rounded-[32px] border border-slate-100 bg-white py-6 pl-16 pr-8 text-lg font-medium shadow-xl shadow-slate-200/50 outline-none focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {VERIFIED_AUDITS.map((audit, idx) => (
          <div key={idx} className={`group relative rounded-[40px] border border-slate-100 bg-white p-8 shadow-xl shadow-slate-100/30 transition-all hover:-translate-y-2 hover:shadow-2xl animate-fade-in-up stagger-${(idx % 4) + 1}`}>
            <div className="mb-8 flex items-start justify-between">
              <div>
                <div className="mb-1 flex items-center gap-2">
                   <h3 className="text-xl font-bold text-slate-900 group-hover:text-pink-500 transition-colors">{audit.name}</h3>
                   <Verified size={18} className="text-blue-500 animate-pulse" />
                </div>
                <div className="font-mono text-[10px] text-slate-400 truncate max-w-[150px]">{audit.address}</div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl font-black text-emerald-600 shadow-inner group-hover:scale-110 transition-transform">
                {audit.score}
              </div>
            </div>
            
            <div className="mb-8 flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span className="flex items-center gap-1.5"><Globe size={14} className="text-blue-400" />{audit.network}</span>
              <span className="opacity-20">•</span>
              <span>{audit.date}</span>
            </div>

            <button className="flex w-full items-center justify-center gap-2 rounded-[2rem] bg-slate-50 py-4 text-[10px] font-black uppercase tracking-widest text-slate-900 transition-all hover:bg-slate-900 hover:text-white active:scale-95">
              Access Full Report
              <ArrowUpRight size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-24 flex items-center gap-8 rounded-[3rem] border border-pink-100 bg-pink-50/30 p-10 animate-fade-in-up stagger-4">
        <div className="shrink-0 p-4 bg-white rounded-3xl shadow-lg text-pink-500"><Info size={32} /></div>
        <p className="text-sm font-semibold leading-relaxed text-pink-900/70 italic">
          Audits in this registry are verified by decentralized AI nodes and cross-referenced with 150+ known vulnerability signatures. ChainGuard democratizes security for 420M+ users worldwide.
        </p>
      </div>
    </div>
  );
};

export default RegistryPage;
