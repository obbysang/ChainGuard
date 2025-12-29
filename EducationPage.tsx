
import React from 'react';
import { BookOpen, ShieldCheck, AlertTriangle, Lock, Zap, MousePointer2, ArrowRight } from 'lucide-react';

const EducationPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-8 pb-32 animate-fade-in-up">
      <div className="mb-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-pink-50 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-pink-500 shadow-sm">
          <Zap size={14} fill="currentColor" className="animate-pulse" />
          Master Web3 Safety
        </div>
        <h1 className="mb-8 text-6xl md:text-7xl font-black tracking-tighter text-slate-900 leading-none">
          Security <span className="text-slate-300">for everyone.</span>
        </h1>
        <p className="mx-auto max-w-2xl text-xl font-medium leading-relaxed text-slate-500">
          Don't be part of the $4.3B lost to scams. Learn the critical patterns our AI agents look for when auditing smart contracts.
        </p>
      </div>

      <div className="mb-24 grid grid-cols-1 gap-10 md:grid-cols-2">
        <SecurityCard 
          icon={<AlertTriangle size={32} className="text-amber-500" />} 
          title="Proxy Patterns & Upgradability"
          desc="Proxies allow owners to swap contract logic instantly. If a contract is 'Upgradable', always verify who holds the multisig keys to the implementation."
          tag="High Risk"
          delay="stagger-1"
        />
        <SecurityCard 
          icon={<Lock size={32} className="text-indigo-500" />} 
          title="Infinite Token Approvals"
          desc="Standard ERC-20 interactions often request infinite spend permissions. Our AI highlights when a contract asks for more than it needs."
          tag="Critical"
          delay="stagger-2"
        />
        <SecurityCard 
          icon={<Zap size={32} className="text-pink-500" />} 
          title="Hidden Mint Functions"
          desc="Scammers often hide minting logic in innocuous functions, allowing them to dilute your holdings or drain liquidity pools silently."
          tag="Extreme"
          delay="stagger-3"
        />
        <SecurityCard 
          icon={<MousePointer2 size={32} className="text-blue-500" />} 
          title="Malicious Signatures"
          desc="Phishing attacks now use EIP-712 signatures to drain wallets. Never sign a message unless you understand exactly what permission you're granting."
          tag="Growing Risk"
          delay="stagger-4"
        />
      </div>

      <div className="relative overflow-hidden rounded-[56px] bg-slate-900 p-16 text-white shadow-2xl group animate-fade-in-up stagger-3">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-pink-500/10 blur-[100px] animate-pulse"></div>
        
        <div className="relative z-10 flex flex-col items-center gap-16 md:flex-row">
           <div className="flex-1">
              <h2 className="mb-6 text-5xl font-black leading-tight tracking-tight">ChainGuard Academy</h2>
              <p className="mb-12 text-lg leading-relaxed text-slate-400 font-medium">
                Go beyond the basics. Our Academy covers Solidity bytecode analysis, reentrancy protection, and advanced DeFi risk management.
              </p>
              <button className="inline-flex items-center gap-3 rounded-[2rem] bg-pink-500 px-10 py-5 text-[11px] font-black uppercase tracking-widest text-white transition-all hover:bg-pink-600 shadow-xl active:scale-95">
                Explore Courses
                <ArrowRight size={18} />
              </button>
           </div>
           <div className="flex h-72 w-72 items-center justify-center rounded-[56px] bg-white/5 backdrop-blur-xl border border-white/10 group-hover:rotate-6 transition-transform duration-700">
              <BookOpen size={120} className="text-pink-400 opacity-20" />
           </div>
        </div>
      </div>

      <div className="mt-32 grid grid-cols-1 gap-12 sm:grid-cols-3 animate-fade-in-up stagger-4">
        <StatItem value="$2.3B" label="Lost to Rugpulls" color="text-red-500" />
        <StatItem value="45%" label=" avoidable Scams" color="text-pink-500" />
        <StatItem value="12k" label="new tokens daily" color="text-amber-500" />
      </div>
    </div>
  );
};

const SecurityCard: React.FC<{ icon: React.ReactNode; title: string; desc: string; tag: string; delay: string }> = ({ icon, title, desc, tag, delay }) => (
  <div className={`group rounded-[48px] border border-slate-100 bg-white p-12 shadow-xl shadow-slate-100/50 transition-all hover:shadow-2xl hover:translate-y-[-8px] animate-fade-in-up ${delay}`}>
    <div className="mb-10 flex items-center justify-between">
      <div className="rounded-3xl bg-slate-50 p-6 group-hover:bg-pink-50 group-hover:rotate-12 transition-all duration-500">{icon}</div>
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 bg-slate-50 px-4 py-1.5 rounded-full">{tag}</span>
    </div>
    <h3 className="mb-6 text-2xl font-black text-slate-900 group-hover:text-pink-500 transition-colors">{title}</h3>
    <p className="text-lg leading-relaxed text-slate-500 font-medium">{desc}</p>
  </div>
);

const StatItem: React.FC<{ value: string; label: string; color: string }> = ({ value, label, color }) => (
  <div className="text-center group">
    <div className={`mb-3 text-6xl font-black tracking-tighter group-hover:scale-110 transition-transform duration-500 ${color}`}>{value}</div>
    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{label}</div>
  </div>
);

export default EducationPage;
