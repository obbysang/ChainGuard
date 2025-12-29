
import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  History, 
  Info, 
  Settings, 
  Search,
  Bell,
  Globe,
  ArrowRight
} from 'lucide-react';

const Layout: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 hidden md:flex flex-col sticky top-0 h-screen z-40">
        <Link to="/" className="p-8 flex items-center gap-3 border-b border-slate-50 hover:bg-slate-50 transition-colors group">
          <div className="bg-slate-900 p-2 rounded-xl group-hover:rotate-6 transition-transform">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tighter">ChainGuard</span>
        </Link>
        
        <nav className="flex-1 p-6 space-y-2 overflow-y-auto">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Security Scanner" 
            to="/app" 
            active={location.pathname === '/app'} 
          />
          <NavItem 
            icon={<History size={20} />} 
            label="Audit History" 
            to="/app/history" 
            active={location.pathname === '/app/history'} 
          />
          <NavItem 
            icon={<Globe size={20} />} 
            label="On-Chain Registry" 
            to="/app/registry" 
            active={location.pathname === '/app/registry'} 
          />
          <NavItem 
            icon={<Info size={20} />} 
            label="Security Academy" 
            to="/app/education" 
            active={location.pathname === '/app/education'} 
          />
        </nav>

        <div className="p-6 border-t border-slate-50">
          <NavItem icon={<Settings size={20} />} label="Settings" to="#" />
          <div className="mt-8 p-6 bg-slate-900 rounded-[2rem] text-white shadow-xl shadow-slate-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform"><ShieldCheck size={48} /></div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Upgrade Pro</h4>
            <p className="text-xs text-slate-300 leading-relaxed font-medium mb-4">Unlimited deep scans and custom API access.</p>
            <button className="w-full bg-pink-500 text-white text-[10px] font-black uppercase tracking-widest py-3 rounded-xl hover:bg-pink-600 transition-all flex items-center justify-center gap-2">
              View Plans <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Sticky Header with Blur */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-6 flex-1">
            <div className="relative w-full max-w-md hidden lg:block group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-pink-500 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search audit database by address..." 
                className="w-full pl-12 pr-4 py-3 bg-slate-100 border border-transparent rounded-2xl text-[13px] font-medium focus:bg-white focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 outline-none transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="p-3 text-slate-400 hover:text-slate-900 transition-all relative hover:bg-slate-50 rounded-2xl group">
              <Bell size={22} className="group-hover:rotate-12 transition-transform" />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-pink-500 rounded-full border-2 border-white animate-pulse"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-100 cursor-pointer group">
               <div className="text-right">
                  <div className="text-[11px] font-black uppercase tracking-widest text-slate-900">John Doe</div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Early Adopter</div>
               </div>
               <div className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-700 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-slate-200 group-hover:scale-105 transition-transform">
                 JD
               </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto scroll-smooth">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; to: string; active?: boolean }> = ({ icon, label, to, active }) => (
  <Link 
    to={to} 
    className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-black uppercase tracking-widest transition-all ${
      active 
        ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-900 hover:translate-x-1'
    }`}
  >
    <span className={active ? 'text-pink-500' : 'text-inherit opacity-40'}>{icon}</span>
    {label}
  </Link>
);

export default Layout;
