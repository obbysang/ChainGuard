
import React from 'react';
import { SecurityReport, RiskLevel, NETWORKS } from '../types';
import { 
  ArrowLeft, 
  Share2, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ExternalLink,
  Shield,
  FileText,
  User,
  Zap,
  Lock,
  Calendar,
  Layers,
  ChevronDown,
  ChevronUp,
  Activity,
  Code,
  Download
} from 'lucide-react';

interface ReportProps {
  report: SecurityReport;
  onBack: () => void;
}

const Report: React.FC<ReportProps> = ({ report, onBack }) => {
  const [expandedFindings, setExpandedFindings] = React.useState<number[]>([]);
  const network = NETWORKS.find(n => n.id === report.network);

  const toggleFinding = (id: number) => {
    setExpandedFindings(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const getRiskStyles = (score: number) => {
    if (score <= 30) return { 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50', 
      border: 'border-emerald-100', 
      accent: 'bg-emerald-600',
      shadow: 'shadow-emerald-200/50',
      label: 'SAFE',
      icon: <CheckCircle2 size={32} /> 
    };
    if (score <= 65) return { 
      color: 'text-amber-600', 
      bg: 'bg-amber-50', 
      border: 'border-amber-100', 
      accent: 'bg-amber-500',
      shadow: 'shadow-amber-200/50',
      label: 'CAUTION',
      icon: <AlertTriangle size={32} /> 
    };
    return { 
      color: 'text-red-600', 
      bg: 'bg-red-50', 
      border: 'border-red-100', 
      accent: 'bg-red-600',
      shadow: 'shadow-red-200/50',
      label: 'DANGEROUS',
      icon: <XCircle size={32} /> 
    };
  };

  const styles = getRiskStyles(report.riskScore);

  return (
    <div className="min-h-full py-12 px-6 pb-32 bg-slate-50 animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-3 text-slate-400 hover:text-slate-900 font-black uppercase tracking-[0.2em] text-xs transition-all duration-300 group"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            Back to Scanner
          </button>
          <div className="flex items-center gap-4">
            <button className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black uppercase tracking-widest hover:shadow-lg transition-all active:scale-95">
              <Share2 size={16} className="inline mr-2" />
              Share
            </button>
            <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:shadow-2xl transition-all active:scale-95 flex items-center gap-2">
              <Download size={16} /> Export PDF
            </button>
          </div>
        </div>

        {/* Risk Score Banner */}
        <div className={`rounded-[3rem] p-12 mb-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 transition-all duration-700 ${styles.accent} ${styles.shadow}`}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48 blur-[80px] animate-pulse"></div>
          <div className="relative z-10 flex-1">
             <div className="flex items-center gap-3 mb-6">
                <span className="px-4 py-1 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest glass">Risk Level</span>
                <div className="text-3xl font-black tracking-tight">{styles.label}</div>
             </div>
             <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight tracking-tight">
               {report.summary}
             </h1>
             {report.riskScore <= 30 && (
               <div className="flex items-center gap-2 text-emerald-100 text-sm font-bold animate-pulse">
                 <CheckCircle2 size={18} /> Verified safe for interaction.
               </div>
             )}
          </div>
          <div className="relative z-10 shrink-0">
             <div className="w-48 h-48 rounded-full border-[12px] border-white/20 flex flex-col items-center justify-center glass shadow-2xl transition-transform hover:scale-105 duration-500">
                <span className="text-7xl font-black">{report.riskScore}</span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Risk Score</span>
             </div>
          </div>
        </div>

        {/* Contract Information Panel - Staggered Entry */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
           <InfoItem icon={<Activity size={18} />} label="Type" value={report.contractType} delay="stagger-1" />
           <InfoItem icon={<Shield size={18} />} label="Verification" value={report.verificationStatus} delay="stagger-2" />
           <InfoItem icon={<Calendar size={18} />} label="Deployed" value={report.deploymentDate} delay="stagger-3" />
           <InfoItem icon={<Layers size={18} />} label="Transactions" value={report.transactionCount.toLocaleString()} delay="stagger-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            
            {/* Key Findings Section */}
            <section className="animate-fade-in-up stagger-2">
               <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 uppercase tracking-tighter">
                  <FileText size={24} className="text-pink-500" />
                  Key Findings
               </h3>
               <div className="space-y-4">
                  {report.findings.map((f, idx) => (
                    <div key={idx} className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-100/30 overflow-hidden transition-all duration-300 hover:shadow-2xl">
                       <button 
                         onClick={() => toggleFinding(f.id)}
                         className="w-full p-8 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                       >
                          <div className="flex items-center gap-6">
                             <div className="text-2xl font-black text-slate-100 group-hover:text-slate-200">0{idx + 1}</div>
                             <div>
                                <h4 className="font-bold text-slate-900 text-lg mb-1">{f.title}</h4>
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                  f.severity === 'Critical' ? 'bg-red-600 text-white' :
                                  f.severity === 'High' ? 'bg-red-50 text-red-600' :
                                  f.severity === 'Medium' ? 'bg-amber-50 text-amber-600' :
                                  'bg-blue-50 text-blue-600'
                                }`}>
                                  {f.severity}
                                </span>
                             </div>
                          </div>
                          <div className="transition-transform duration-300" style={{ transform: expandedFindings.includes(f.id) ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                            <ChevronDown className="text-slate-300" />
                          </div>
                       </button>
                       {expandedFindings.includes(f.id) && (
                         <div className="p-8 border-t border-slate-50 bg-slate-50/30 space-y-6 animate-fade-in-up">
                            <div>
                               <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Technical Insight</div>
                               <p className="text-slate-600 leading-relaxed text-sm">{f.description}</p>
                            </div>
                            <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                               <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-pink-500 mb-2">
                                  <AlertTriangle size={14} />
                                  What This Means
                               </div>
                               <p className="text-sm text-slate-700 leading-relaxed font-semibold">{f.impact}</p>
                            </div>
                            <div className="flex items-start gap-3">
                               <div className="shrink-0 p-1.5 bg-emerald-100 rounded-lg text-emerald-600"><Zap size={14} fill="currentColor" /></div>
                               <div>
                                  <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mb-1">Recommendation</div>
                                  <p className="text-sm text-slate-600 font-medium">{f.recommendation}</p>
                               </div>
                            </div>
                         </div>
                       )}
                    </div>
                  ))}
               </div>
            </section>

            {/* Tokenomics & Patterns - Staggered Entry */}
            {report.tokenomics && (
              <section className="bg-slate-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden animate-fade-in-up stagger-3">
                 <div className="absolute top-0 right-0 p-8 text-white/5"><Code size={120} /></div>
                 <h3 className="text-2xl font-black mb-10 flex items-center gap-3 uppercase tracking-tighter relative z-10">
                    <Zap size={24} className="text-pink-500" />
                    Economics & Patterns
                 </h3>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-8 relative z-10">
                    <PatternStat label="Buy Fee" value={report.tokenomics.buyFee} />
                    <PatternStat label="Sell Fee" value={report.tokenomics.sellFee} />
                    <PatternStat label="Tax" value={report.tokenomics.transferTax} />
                    <PatternStat label="Max Tx" value={report.tokenomics.maxTransaction} />
                    <PatternStat label="Liquidity" value={report.tokenomics.liquidityStatus} />
                    <PatternStat label="Pattern" value={report.contractType} />
                 </div>
              </section>
            )}
          </div>

          <div className="space-y-8 animate-fade-in-up stagger-4">
            {/* Ownership Side Panel */}
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-100/50 hover:shadow-2xl transition-shadow duration-500">
               <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 flex items-center gap-2">
                  <Lock size={16} />
                  Ownership Audit
               </h4>
               <div className="space-y-8">
                  <MetadataItem label="Controller" value={report.ownership.type} icon={<User size={18} />} />
                  <MetadataItem label="Renounced" value={report.ownership.isRenounced ? 'Yes' : 'No'} icon={<Shield size={18} />} />
                  <MetadataItem label="Multisig" value={report.ownership.hasMultisig ? 'Active' : 'None'} icon={<Layers size={18} />} />
                  <MetadataItem label="Timelock" value={report.ownership.hasTimelock ? 'Enabled' : 'Disabled'} icon={<Calendar size={18} />} />
               </div>
            </div>

            {/* Actionable Recommendations Panel */}
            <div className={`p-10 rounded-[3rem] shadow-xl transition-all duration-500 hover:scale-[1.02] ${styles.bg} border ${styles.border}`}>
               <div className="flex gap-4 mb-6">
                  <div className={`${styles.color} animate-pulse`}>{styles.icon}</div>
                  <h4 className={`text-xl font-black uppercase tracking-tighter ${styles.color}`}>Action Plan</h4>
               </div>
               <ul className="space-y-4 mb-8">
                  {report.findings.slice(0, 3).map((f, i) => (
                    <li key={i} className="flex gap-3 text-sm font-semibold text-slate-700">
                       <span className="text-pink-500 font-bold">•</span>
                       {f.recommendation}
                    </li>
                  ))}
               </ul>
               <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95 shadow-lg">
                  Next Steps For You
               </button>
            </div>

            {/* Explorer Integration */}
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl">
               <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Contract Address</div>
               <div className="font-mono text-[10px] text-blue-600 bg-blue-50/50 p-4 rounded-2xl border border-blue-100/30 truncate mb-6 select-all cursor-pointer hover:bg-blue-100 transition-colors">
                 {report.contractAddress}
               </div>
               <a 
                 href={`${network?.explorer}/address/${report.contractAddress}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex items-center justify-center gap-2 w-full py-4 bg-slate-50 text-slate-700 font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-slate-100 transition-all border border-slate-100"
               >
                  View Source Code <ExternalLink size={14} />
               </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoItem: React.FC<{ icon: React.ReactNode; label: string; value: string; delay: string }> = ({ icon, label, value, delay }) => (
  <div className={`bg-white p-6 rounded-[2rem] border border-slate-100 shadow-lg shadow-slate-200/40 flex items-center gap-4 transition-all duration-500 hover:scale-[1.05] animate-fade-in-up ${delay}`}>
     <div className="p-3 bg-pink-50 rounded-xl text-pink-500">{icon}</div>
     <div>
        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</div>
        <div className="font-bold text-slate-900 truncate max-w-[120px]">{value}</div>
     </div>
  </div>
);

const MetadataItem: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-start gap-4 group cursor-default">
    <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:bg-pink-50 group-hover:text-pink-500 transition-all duration-300">{icon}</div>
    <div>
      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</div>
      <div className="font-bold text-slate-900">{value}</div>
    </div>
  </div>
);

const PatternStat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="border-l border-white/10 pl-4 hover:border-pink-500 transition-colors duration-300">
     <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{label}</div>
     <div className="text-xl font-bold tracking-tight">{value}</div>
  </div>
);

export default Report;
