
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  ChevronRight, 
  Check, 
  Globe, 
  Cpu, 
  Search, 
  ShieldAlert, 
  Activity, 
  Lock,
  Zap,
  BarChart3,
  Users,
  Layers,
  Calendar,
  Smartphone,
  Mail
} from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-pink-100 overflow-x-hidden">
      {/* Top Banner Notice */}
      <div className="bg-slate-900 text-white text-[11px] font-bold uppercase tracking-widest py-2.5 text-center relative z-[60] px-4">
        <span className="bg-pink-500 px-2 py-0.5 rounded mr-2 text-[10px]">NEW</span>
        Empower your wallet with AI-driven security analysis and on-chain verification
      </div>

      {/* Sticky Navigation Wrapper */}
      <header className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
        <nav className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-pink-500 p-1.5 rounded-lg shadow-lg shadow-pink-200 transition-transform group-hover:rotate-6 group-hover:scale-110">
              <ShieldCheck className="text-white" size={22} />
            </div>
            <span className="text-2xl font-black tracking-tighter transition-colors group-hover:text-pink-500">ChainGuard</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-10 text-[11px] font-black uppercase tracking-widest text-slate-400">
            <a href="#features" className="hover:text-pink-500 transition-colors">Features</a>
            <a href="#solutions" className="hover:text-pink-500 transition-colors">Solutions</a>
            <a href="#registry" className="hover:text-pink-500 transition-colors">Registry</a>
            <a href="#about" className="hover:text-pink-500 transition-colors">About Us</a>
          </div>

          <div className="flex items-center gap-6">
            <button className="hidden sm:block text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
              Request Demo
            </button>
            <Link 
              to="/app" 
              className="bg-slate-900 text-white px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-pink-600 transition-all shadow-2xl shadow-slate-200 active:scale-95"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-[1400px] mx-auto px-6 pt-20 lg:pt-32 pb-40 flex flex-col lg:flex-row items-center gap-20 relative animate-fade-in-up">
        <div className="flex-1 text-left">
          <h1 className="text-7xl md:text-9xl font-black leading-[0.9] tracking-tighter mb-10 text-slate-900">
            Powering <br />
            <span className="text-slate-300">Decentralized</span><br />
            Security
          </h1>
          <p className="text-xl text-slate-400 mb-12 leading-relaxed max-w-lg font-medium">
            Streamline your audit workflow, scale security analysis effortlessly with our multi-agent AI engine. Built for the modern Web3 user.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link 
              to="/app" 
              className="group flex items-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-pink-600 transition-all shadow-2xl shadow-slate-300 active:scale-95"
            >
              Get Started
              <div className="bg-white/20 rounded-full p-1.5 group-hover:translate-x-1 transition-transform">
                <ChevronRight size={18} />
              </div>
            </Link>
            <button className="px-10 py-5 bg-white border-2 border-slate-100 text-slate-400 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:border-slate-300 transition-all active:scale-95">
              Learn more
            </button>
          </div>
          <div className="mt-12 flex items-center gap-4 animate-fade-in-up stagger-2">
             <div className="flex gap-1 text-pink-500">
                {[...Array(5)].map((_, i) => <Zap key={i} size={16} fill="currentColor" className="animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />)}
             </div>
             <span className="text-[11px] font-black uppercase tracking-widest text-slate-400">4.8 Average Rating from 500+ security experts</span>
          </div>
        </div>

        {/* Hero Mockup (Analytics Panel) */}
        <div className="flex-1 w-full relative group animate-fade-in-up stagger-1">
          <div className="bg-slate-50 rounded-[56px] p-12 border border-slate-100 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] relative overflow-hidden transition-all duration-700 group-hover:scale-[1.02] group-hover:shadow-pink-100/50">
             <div className="flex items-center justify-between mb-12">
                <h3 className="text-sm font-black uppercase tracking-widest text-slate-400">Security Analytics</h3>
                <button className="text-[10px] font-black bg-pink-500 text-white px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-pink-200 hover:scale-105 active:scale-95 transition-transform">Open Panel</button>
             </div>
             
             <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group/card hover:border-pink-200 transition-colors">
                   <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-500 mb-6 group-hover/card:scale-110 transition-transform">
                      <ShieldAlert size={24} />
                   </div>
                   <div className="h-3 w-24 bg-slate-100 rounded-full mb-3"></div>
                   <div className="h-3 w-16 bg-slate-50 rounded-full"></div>
                   <div className="absolute -bottom-1 -right-1 bg-pink-500 text-white px-4 py-2 rounded-tl-2xl text-[10px] font-black uppercase tracking-widest">
                      Risk Level: High
                   </div>
                </div>
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-end group/card hover:border-blue-200 transition-colors">
                   <div className="h-24 w-full bg-slate-50 rounded-2xl flex items-end p-4 gap-2">
                      {[40, 70, 50, 90, 60].map((h, i) => (
                        <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-blue-100 rounded-lg transition-all duration-1000 group-hover/card:bg-blue-300"></div>
                      ))}
                   </div>
                   <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                      Stable
                   </div>
                </div>
             </div>

             <div className="flex items-center gap-6 p-6 bg-white rounded-[32px] border border-slate-100 shadow-inner">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Integrations:</span>
                <div className="flex gap-4">
                   {[Globe, Lock, Search, Cpu].map((Icon, i) => (
                     <div key={i} className="bg-slate-50 p-2 rounded-xl text-slate-400 hover:text-pink-500 hover:bg-pink-50 transition-all cursor-pointer">
                       <Icon size={18} />
                     </div>
                   ))}
                </div>
             </div>
          </div>
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
        </div>
      </section>

      {/* Trust Logos */}
      <section className="bg-slate-900 py-16 px-6 overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <span className="text-white/40 font-black text-xs tracking-[0.3em] uppercase max-w-[200px]">Trusted by leading Web3 protocols</span>
          <div className="flex flex-wrap justify-center gap-16 text-white/20 font-black text-3xl italic tracking-tighter">
             <div className="flex items-center gap-2 hover:text-white/40 transition-colors cursor-default"><ShieldCheck className="opacity-50" /> POLYGON</div>
             <div className="flex items-center gap-2 hover:text-white/40 transition-colors cursor-default"><Activity className="opacity-50" /> ARBITRUM</div>
             <div className="flex items-center gap-2 hover:text-white/40 transition-colors cursor-default"><Globe className="opacity-50" /> ETHEREUM</div>
             <div className="flex items-center gap-2 hover:text-white/40 transition-colors cursor-default"><Layers className="opacity-50" /> BASESCAN</div>
          </div>
        </div>
      </section>

      {/* Revolutionize Section */}
      <section id="features" className="max-w-[1400px] mx-auto px-6 py-40 text-center">
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 text-slate-900">Revolutionize <span className="text-slate-200 italic">Security.</span></h2>
        <p className="text-xl text-slate-400 mb-24 font-medium">The most advanced security analysis engine built for everyone.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
           <div className="bg-slate-900 rounded-[56px] p-12 text-white text-left overflow-hidden relative group h-[420px] flex flex-col justify-between transition-transform hover:scale-[1.02] duration-500">
              <div className="relative z-10">
                <div className="w-48 h-2 rounded-full bg-white/10 mb-10 overflow-hidden">
                   <div className="h-full bg-pink-500 w-2/3 group-hover:w-full transition-all duration-[2000ms]"></div>
                </div>
                <h4 className="text-3xl font-black mb-6 leading-tight">Vulnerability <br /> Detection</h4>
                <p className="text-slate-400 text-lg leading-relaxed">
                   Detect hidden mint functions, honeypots, and rug pull patterns in milliseconds.
                </p>
              </div>
              <div className="bg-white/5 p-4 rounded-3xl w-fit group-hover:bg-pink-500 transition-colors">
                <ShieldAlert size={32} />
              </div>
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-pink-500/10 rounded-full blur-[100px]"></div>
           </div>

           <div className="flex flex-col gap-10">
              <div className="bg-slate-50 rounded-[48px] p-10 text-left border border-slate-100 flex-1 flex flex-col justify-between group hover:border-pink-200 transition-all hover:bg-white hover:shadow-xl hover:translate-y-[-4px]">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-pink-500 mb-8 group-hover:scale-110 transition-transform">
                   <BarChart3 size={28} />
                </div>
                <div>
                   <h4 className="text-2xl font-black mb-4">Risk Scoring</h4>
                   <p className="text-slate-500 font-medium">Visual risk scores from 0 to 100 based on 20+ vulnerability factors.</p>
                </div>
              </div>
              <div className="bg-slate-50 rounded-[48px] p-10 text-left border border-slate-100 flex-1 flex flex-col justify-between group hover:border-blue-200 transition-all hover:bg-white hover:shadow-xl hover:translate-y-[-4px]">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center text-blue-500 mb-8 group-hover:scale-110 transition-transform">
                   <Layers size={28} />
                </div>
                <div>
                   <h4 className="text-2xl font-black mb-4">Multi-Chain</h4>
                   <p className="text-slate-500 font-medium">Native support for 6+ major networks including L2 scaling solutions.</p>
                </div>
              </div>
           </div>

           <div className="bg-pink-50 rounded-[56px] p-12 text-left border-2 border-pink-100 overflow-hidden relative group h-[420px] flex flex-col justify-between transition-transform hover:scale-[1.02] duration-500">
              <div className="relative z-10">
                 <h4 className="text-3xl font-black mb-6 text-pink-600 leading-tight">Community <br /> Verified</h4>
                 <p className="text-pink-900/60 text-lg font-medium leading-relaxed mb-10">
                    Immutable audit results stored on-chain. Join 1.2M users securing their assets.
                 </p>
                 <div className="bg-white p-6 rounded-3xl shadow-xl shadow-pink-100 border border-pink-100 group-hover:scale-105 transition-transform">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-pulse">
                          <Check size={20} strokeWidth={4} />
                       </div>
                       <div className="flex-1">
                          <div className="h-3 w-32 bg-slate-100 rounded-full mb-2"></div>
                          <div className="h-2 w-20 bg-slate-50 rounded-full"></div>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="absolute top-0 right-0 p-8 text-pink-100 group-hover:text-pink-200 transition-colors">
                <Users size={80} strokeWidth={3} />
              </div>
           </div>
        </div>
      </section>

      {/* Grid Features Section */}
      <section className="bg-white py-32 px-6">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
           <div className="grid grid-cols-2 gap-4">
              {['DeFi Pro', 'NFT Group', 'Crypto', 'Blockchain', 'DApps', 'E-Wallets'].map((item, i) => (
                <div key={i} className={`p-10 rounded-[32px] border flex items-center justify-center text-xl font-black uppercase tracking-widest transition-all cursor-pointer ${i === 2 ? 'bg-slate-900 text-white shadow-2xl scale-105 z-10 border-slate-900' : 'bg-white border-slate-100 text-slate-300 hover:text-slate-900 hover:border-slate-300 hover:scale-105'}`}>
                  {item}
                </div>
              ))}
           </div>
           
           <div className="bg-slate-900 rounded-[56px] p-16 text-white relative overflow-hidden flex flex-col justify-center group">
              <div className="absolute top-8 right-8">
                 <div className="bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-500/30 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
                    API Usage: Normal
                 </div>
              </div>
              <h2 className="text-6xl font-black tracking-tighter mb-10 leading-tight">
                Powering <br />
                <span className="text-pink-500">Security</span>
              </h2>
              <p className="text-slate-400 text-lg mb-12 font-medium leading-relaxed group-hover:text-slate-300 transition-colors">
                Engage your community by setting up automated notifications for contract upgrades and potential risk detected.
              </p>
              <Link to="/app" className="group flex items-center gap-3 px-8 py-4 bg-pink-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs w-fit shadow-2xl shadow-pink-200 hover:bg-pink-600 active:scale-95 transition-all">
                Get Started
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
           </div>
        </div>
      </section>

      {/* Streamline Section */}
      <section id="solutions" className="bg-slate-50 py-40 border-y border-slate-100 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-32">
           <div className="flex-1 relative animate-fade-in-up">
              <div className="bg-blue-600 rounded-[56px] p-12 shadow-[0_50px_100px_-20px_rgba(37,99,235,0.4)] text-white overflow-hidden relative group transition-transform hover:scale-[1.02] duration-700">
                 <div className="relative z-10">
                   <h3 className="text-2xl font-black mb-2">Dashboard Overview</h3>
                   <p className="text-blue-100/60 text-xs font-bold uppercase tracking-widest mb-12">Real-time updates</p>
                   
                   <div className="flex flex-col items-center gap-8 py-10">
                      <div className="w-40 h-40 rounded-full border-[12px] border-white/10 flex flex-col items-center justify-center relative group-hover:rotate-12 transition-transform duration-1000">
                         <div className="text-4xl font-black italic tracking-tighter">45 mins</div>
                         <div className="absolute -top-3 -right-3 bg-white text-blue-600 p-2 rounded-full shadow-xl"><Zap size={16} fill="currentColor" /></div>
                      </div>
                      <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-black uppercase tracking-widest text-[10px] shadow-2xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform">
                         <Smartphone size={14} /> Start Now
                      </button>
                   </div>
                 </div>
                 <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 opacity-10">
                    <Smartphone size={400} />
                 </div>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-[80px]"></div>
           </div>
           
           <div className="flex-1 text-left animate-fade-in-up stagger-1">
              <h2 className="text-7xl font-black tracking-tighter mb-10 leading-[0.95] text-slate-900">
                Streamline <br />
                <span className="text-slate-300">Your</span> Security
              </h2>
              <p className="text-xl text-slate-500 mb-16 font-medium leading-relaxed">
                Scale decentralized security analysis effortlessly. Track risk across all your wallets in one beautiful interface.
              </p>
              <div className="space-y-8 mb-16">
                 <div className="flex items-start gap-6 group">
                    <div className="bg-slate-900 text-white p-3 rounded-2xl group-hover:bg-pink-500 transition-colors group-hover:rotate-12">
                       <Check size={20} strokeWidth={4} />
                    </div>
                    <div>
                       <h5 className="text-xl font-bold mb-2 group-hover:text-pink-500 transition-colors">Instant Verification</h5>
                       <p className="text-slate-400 font-medium">Easily verify contract code and multi-sig setups.</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-6 group">
                    <div className="bg-slate-900 text-white p-3 rounded-2xl group-hover:bg-blue-500 transition-colors group-hover:rotate-12">
                       <Check size={20} strokeWidth={4} />
                    </div>
                    <div>
                       <h5 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">Full Accountability</h5>
                       <p className="text-slate-400 font-medium">Track and allocate safety status with full history.</p>
                    </div>
                 </div>
              </div>
              <Link to="/app" className="group flex items-center gap-4 px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl hover:bg-slate-800 transition-all active:scale-95">
                Get Started
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
           </div>
        </div>
      </section>

      {/* Designed for Every User */}
      <section className="bg-white py-40 px-6">
        <div className="max-w-[1400px] mx-auto text-center mb-24 animate-fade-in-up">
           <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 text-slate-900 leading-tight">
             Designed for <br />
             <span className="text-slate-200">Every Wallet.</span>
           </h2>
           <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
             From retail investors to whale groups. Secure your interactions with confidence.
           </p>
        </div>
        
        <div className="max-w-[1200px] mx-auto bg-slate-50 rounded-[56px] border border-slate-100 p-12 shadow-inner overflow-x-auto lg:overflow-visible animate-fade-in-up stagger-1">
           <div className="min-w-[800px]">
              <div className="flex items-center justify-between mb-12">
                 <h4 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Security Audit Management</h4>
                 <div className="flex gap-10">
                    {['09 MON', '10 TUE', '11 WED', '12 THU'].map((d, i) => (
                      <div key={i} className="text-[10px] font-black uppercase tracking-widest text-slate-300">{d}</div>
                    ))}
                 </div>
              </div>
              
              <div className="grid grid-cols-4 gap-6 h-[400px]">
                 <div className="bg-emerald-100 rounded-[32px] p-6 border-2 border-emerald-200 shadow-lg shadow-emerald-50 hover:scale-105 transition-transform cursor-pointer">
                    <div className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-4">Governance Safe</div>
                    <div className="h-1.5 w-12 bg-emerald-300 rounded-full mb-1"></div>
                    <div className="h-1.5 w-8 bg-emerald-200 rounded-full"></div>
                 </div>
                 <div className="flex flex-col gap-6 col-span-2">
                    <div className="bg-pink-100 rounded-[32px] p-6 border-2 border-pink-200 flex-1 relative overflow-hidden group hover:scale-[1.02] transition-transform cursor-pointer">
                       <div className="text-[10px] font-black text-pink-800 uppercase tracking-widest mb-4">Vulnerability Spike</div>
                       <div className="h-1.5 w-32 bg-pink-300 rounded-full mb-1"></div>
                       <div className="h-1.5 w-20 bg-pink-200 rounded-full"></div>
                       <div className="absolute top-4 right-4 animate-pulse"><ShieldAlert className="text-pink-500 opacity-20" size={48} /></div>
                    </div>
                    <div className="bg-blue-100 rounded-[32px] p-6 border-2 border-blue-200 flex-1 flex items-center justify-between hover:scale-[1.02] transition-transform cursor-pointer">
                       <div>
                          <div className="text-[10px] font-black text-blue-800 uppercase tracking-widest mb-4">Code Analysis</div>
                          <div className="h-1.5 w-24 bg-blue-300 rounded-full"></div>
                       </div>
                       <div className="flex -space-x-3">
                          {[1, 2, 3].map(i => <div key={i} className="w-10 h-10 rounded-full border-4 border-blue-100 bg-white shadow-sm hover:z-20 hover:scale-110 transition-transform"></div>)}
                       </div>
                    </div>
                 </div>
                 <div className="bg-slate-900 rounded-[32px] p-6 flex flex-col justify-between group hover:bg-slate-800 transition-colors cursor-pointer">
                    <div className="text-[10px] font-black text-white/40 uppercase tracking-widest">Network Health</div>
                    <div className="text-4xl font-black text-white italic tracking-tighter group-hover:scale-105 transition-transform">99.9%</div>
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                       <div className="h-full bg-pink-500 w-4/5 group-hover:w-full transition-all duration-1000"></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Multi-Chain Showcase */}
      <section className="py-40 bg-slate-900 text-white overflow-hidden">
         <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="text-left animate-fade-in-up">
               <h2 className="text-7xl font-black tracking-tighter leading-none mb-10">
                  Manage <span className="text-white/20 italic">Web3</span> <br />
                  in One Place
               </h2>
               <p className="text-xl text-slate-400 font-medium leading-relaxed mb-12">
                  Everything you need to secure your interactions. Now with multi-chain support for 12+ EVM networks.
               </p>
               <button className="bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-pink-500 hover:text-white transition shadow-2xl active:scale-95">
                  Try It Yourself <Activity size={18} />
               </button>
            </div>
            
            <div className="relative group animate-fade-in-up stagger-1">
               <div className="bg-white text-slate-900 rounded-[56px] p-12 shadow-2xl relative z-10 transition-transform duration-700 group-hover:-translate-y-4">
                  <div className="flex items-center justify-between mb-12">
                     <span className="text-xs font-black uppercase tracking-widest text-slate-400">Security Deploy</span>
                     <button className="text-[10px] font-black bg-slate-900 text-white px-4 py-2 rounded-full uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform">View All</button>
                  </div>
                  
                  <div className="space-y-6">
                     <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[32px] border border-slate-100 group/item hover:bg-pink-50 transition-colors cursor-pointer">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-pink-500 shadow-sm group-hover/item:scale-110 transition-transform"><Zap size={24} /></div>
                        <div className="flex-1">
                           <div className="font-black uppercase tracking-widest text-[10px] text-slate-400 mb-1">Track Transactions</div>
                           <div className="text-lg font-bold">2.3 Gigabytes Analyzed</div>
                        </div>
                     </div>
                     <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[32px] border border-slate-100 group/item hover:bg-blue-50 transition-colors cursor-pointer">
                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-500 shadow-sm group-hover/item:scale-110 transition-transform"><Globe size={24} /></div>
                        <div className="flex-1">
                           <div className="font-black uppercase tracking-widest text-[10px] text-slate-400 mb-1">Network Activity</div>
                           <div className="text-lg font-bold">4.5 Gigabytes Indexed</div>
                        </div>
                     </div>
                  </div>
                  
                  <div className="mt-12 text-center group-hover:scale-110 transition-transform duration-500">
                     <p className="text-2xl font-black tracking-tight leading-tight">
                        Now with <span className="text-blue-600">multi-chain</span> <br />
                        support for Ethereum
                     </p>
                  </div>
               </div>
               {/* Decorative Sidebar Task list */}
               <div className="absolute top-20 -right-20 bg-slate-800 rounded-[32px] p-8 border border-white/5 shadow-2xl w-80 hidden xl:block translate-x-12 opacity-60 transition-opacity group-hover:opacity-90">
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-6">Integrations Tasks</h5>
                  <div className="space-y-6">
                     <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-pink-500/20 text-pink-500 flex items-center justify-center"><Activity size={16} /></div>
                        <div className="text-[10px] font-bold">API usage connected</div>
                     </div>
                     <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-500 flex items-center justify-center animate-pulse"><Check size={16} /></div>
                        <div className="text-[10px] font-bold">Smart contract active</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Final CTA */}
      <section className="py-48 px-6 text-center overflow-hidden relative">
         <div className="max-w-[1400px] mx-auto relative z-10">
            <h2 className="text-8xl md:text-[10rem] font-black tracking-tighter mb-12 leading-[0.8] text-slate-900 animate-fade-in-up">
               Stay <span className="text-slate-200">Ahead</span> <br /> 
               in Security.
            </h2>
            <p className="text-2xl text-slate-400 mb-20 max-w-xl mx-auto font-medium">Analyze your next transaction before you sign it. Join the revolution.</p>
            
            <div className="flex flex-col items-center gap-12 animate-fade-in-up stagger-1">
               <div className="flex flex-col sm:flex-row items-center p-3 bg-slate-50 border-2 border-slate-100 rounded-[3rem] w-full max-w-2xl focus-within:border-pink-500 focus-within:ring-4 ring-pink-500/10 transition-all shadow-xl">
                  <input 
                    type="email" 
                    placeholder="Enter your email to get early access..." 
                    className="flex-1 bg-transparent px-8 py-5 outline-none font-bold text-lg placeholder:text-slate-300"
                  />
                  <button className="group flex items-center gap-4 px-12 py-5 bg-slate-900 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-xs hover:bg-pink-500 transition shadow-2xl active:scale-95 w-full sm:w-auto">
                     Subscribe
                     <Mail size={18} className="group-hover:rotate-12 transition-transform" />
                  </button>
               </div>
               
               {/* Floating Icons */}
               <div className="flex flex-wrap justify-center gap-10 mt-20 opacity-30 group">
                  <div className="w-20 h-20 bg-blue-50 rounded-[2rem] flex items-center justify-center text-blue-400 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500">
                     <Zap size={32} fill="currentColor" />
                  </div>
                  <div className="w-20 h-20 bg-yellow-50 rounded-[2rem] flex items-center justify-center text-yellow-500 group-hover:-rotate-12 group-hover:scale-110 transition-all duration-500">
                     <ShieldCheck size={32} />
                  </div>
                  <div className="w-20 h-20 bg-pink-50 rounded-[2rem] flex items-center justify-center text-pink-500 group-hover:scale-125 transition-all duration-500">
                     <Smartphone size={32} />
                  </div>
                  <div className="w-20 h-20 bg-indigo-50 rounded-[2rem] flex items-center justify-center text-indigo-500 group-hover:-translate-y-4 group-hover:scale-110 transition-all duration-500">
                     <Globe size={32} />
                  </div>
                  <div className="w-20 h-20 bg-slate-900 rounded-[2rem] flex items-center justify-center text-white group-hover:rotate-[30deg] group-hover:scale-110 transition-all duration-500">
                     <Lock size={32} />
                  </div>
               </div>
            </div>
         </div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-slate-50/50 -z-20 blur-3xl"></div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-32 px-6 bg-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-10 group cursor-pointer">
              <div className="bg-pink-500 p-2 rounded-xl group-hover:rotate-6 transition-transform">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter group-hover:text-pink-500 transition-colors">ChainGuard</span>
            </div>
            <p className="text-slate-400 text-lg font-medium max-w-sm mb-12 leading-relaxed">
              Democratizing security for everyone through advanced AI. Making Web3 safer, one contract at a time.
            </p>
            <div className="flex gap-8 text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">
               <a href="#" className="hover:text-pink-500 transition-colors">Twitter</a>
               <a href="#" className="hover:text-pink-500 transition-colors">LinkedIn</a>
               <a href="#" className="hover:text-pink-500 transition-colors">Discord</a>
            </div>
          </div>
          
          <div>
            <h5 className="font-black mb-8 uppercase text-[10px] tracking-[0.3em] text-slate-400">Company</h5>
            <ul className="space-y-6 text-sm font-bold text-slate-600">
               <li><a href="#" className="hover:text-pink-500 transition-colors">About Us</a></li>
               <li><a href="#" className="hover:text-pink-500 transition-colors">Careers</a></li>
               <li><a href="#" className="hover:text-pink-500 transition-colors">Security Audit</a></li>
               <li><a href="#" className="hover:text-pink-500 transition-colors">Registry</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-black mb-8 uppercase text-[10px] tracking-[0.3em] text-slate-400">Support</h5>
            <ul className="space-y-6 text-sm font-bold text-slate-600">
               <li><a href="#" className="hover:text-pink-500 transition-colors">Help Center</a></li>
               <li><a href="#" className="hover:text-pink-500 transition-colors">Privacy Policy</a></li>
               <li><a href="#" className="hover:text-pink-500 transition-colors">Terms of Service</a></li>
               <li><a href="#" className="hover:text-pink-500 transition-colors">Legal</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto mt-32 pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] gap-8">
           <span>© 2024 ChainGuard, Inc. All Rights Reserved.</span>
           <div className="flex gap-12">
              <a href="#" className="hover:text-slate-900 transition-colors">Compliance</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Sitemap</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Cookie Policy</a>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
