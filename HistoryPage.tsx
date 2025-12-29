
import React from 'react';
import { History, CheckCircle2, AlertTriangle, XCircle, Search, Filter, ArrowUpRight } from 'lucide-react';

const MOCK_HISTORY = [
  { id: 1, address: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D', network: 'Ethereum', score: 94, date: '2 hours ago', status: 'SAFE' },
  { id: 2, address: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2', network: 'Ethereum', score: 88, date: '1 day ago', status: 'SAFE' },
  { id: 3, address: '0x123...abc', network: 'Polygon', score: 42, date: '3 days ago', status: 'DANGEROUS' },
  { id: 4, address: '0x999...def', network: 'Base', score: 65, date: '1 week ago', status: 'CAUTION' },
];

const HistoryPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-8 animate-fade-in-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Audit History</h1>
          <p className="text-slate-500 font-medium">A chronicle of your smart contract security explorations.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-3 px-6 py-4 bg-white border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-slate-100/50 hover:shadow-2xl transition-all active:scale-95">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-3 px-6 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-slate-300 hover:bg-slate-800 transition-all active:scale-95">
            Export History
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {MOCK_HISTORY.map((item, idx) => (
          <HistoryCard key={item.id} item={item} delay={`stagger-${(idx % 4) + 1}`} />
        ))}
      </div>

      {MOCK_HISTORY.length === 0 && (
        <div className="py-32 text-center bg-white rounded-[48px] border border-slate-100 animate-fade-in-up">
          <History size={64} className="mx-auto text-slate-200 mb-6" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">No past audits</h3>
          <p className="text-slate-500 max-w-xs mx-auto">Your security scan history will appear here once you begin analyzing contracts.</p>
        </div>
      )}
    </div>
  );
};

const HistoryCard: React.FC<{ item: any; delay: string }> = ({ item, delay }) => {
  const isDangerous = item.status === 'DANGEROUS';
  const isSafe = item.status === 'SAFE';

  return (
    <div className={`bg-white p-8 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-100/50 hover:shadow-2xl hover:translate-y-[-4px] transition-all group relative overflow-hidden animate-fade-in-up ${delay}`}>
       <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-1000 ${isSafe ? 'bg-emerald-500' : isDangerous ? 'bg-red-500' : 'bg-amber-500'}`}></div>
       
       <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
             <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-12 ${
               isSafe ? 'bg-emerald-50 text-emerald-600' : 
               isDangerous ? 'bg-red-50 text-red-600' : 
               'bg-amber-50 text-amber-600'
             }`}>
                {isSafe ? <CheckCircle2 size={24} /> : isDangerous ? <XCircle size={24} /> : <AlertTriangle size={24} />}
             </div>
             <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item.network}</div>
                <div className="font-bold text-slate-900">{item.status}</div>
             </div>
          </div>
          <div className="text-right">
             <div className="text-3xl font-black text-slate-900">{item.score}</div>
             <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Risk Score</div>
          </div>
       </div>

       <div className="mb-8">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Address</div>
          <div className="font-mono text-[10px] text-blue-600 bg-blue-50/50 p-4 rounded-2xl border border-blue-100/30 truncate group-hover:bg-blue-100 transition-colors">{item.address}</div>
       </div>

       <div className="flex items-center justify-between pt-6 border-t border-slate-50">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.date}</span>
          <button className="flex items-center gap-2 text-[10px] font-black text-slate-900 uppercase tracking-widest hover:text-pink-600 transition-colors group/btn">
             Open Report
             <ArrowUpRight size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>
       </div>
    </div>
  );
};

export default HistoryPage;
