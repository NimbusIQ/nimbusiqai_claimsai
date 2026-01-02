
import React from 'react';
import { LayoutDashboard, FileText, Database, ShieldCheck, Zap, Activity, Globe, Loader2, ArrowRight } from 'lucide-react';

const AppPortal: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] flex pt-24 font-sans">
      {/* Sidebar HUD */}
      <div className="w-64 border-r border-white/5 bg-slate-900/40 hidden lg:flex flex-col p-6">
        <div className="space-y-2 mb-10">
          <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-2 mb-4">Operations Hub</div>
          {[
            { icon: LayoutDashboard, label: 'Control Center', active: true },
            { icon: FileText, label: 'Active Audits' },
            { icon: Database, label: 'Code Library' },
            { icon: ShieldCheck, label: 'Compliance' },
            { icon: Zap, label: 'Agent Fleet' }
          ].map((item, i) => (
            <button key={i} className={`w-full flex items-center gap-3 p-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all ${item.active ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 'text-slate-500 hover:bg-white/5'}`}>
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
        <div className="mt-auto pt-6 border-t border-white/5">
          <div className="p-4 bg-slate-950 rounded-2xl border border-white/5">
            <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-2">System Orbit</div>
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[10px] font-mono text-slate-300">MCKINNEY_NODE_LIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 p-12 overflow-y-auto">
        <div className="max-w-6xl">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h1 className="text-4xl font-bold font-industrial uppercase tracking-tight mb-2 text-white">Production Gateway</h1>
              <p className="text-slate-500 font-light">Welcome, <span className="text-orange-500 font-bold">Moore_D</span>. All kernels operational.</p>
            </div>
            <div className="flex gap-4">
              <div className="bg-slate-900/50 px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-4">
                <div className="text-right">
                  <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Global Reach</div>
                  <div className="text-xs font-bold text-white">42 Active Nodes</div>
                </div>
                <Globe size={20} className="text-blue-500" />
              </div>
            </div>
          </div>

          {/* Coming Soon / Reviewer Message */}
          <div className="bg-slate-900 rounded-[3rem] border border-white/10 p-20 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-600" />
             <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />
             
             <div className="max-w-2xl mx-auto space-y-10">
                <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mx-auto border border-white/10">
                  <Loader2 className="animate-spin text-orange-500" size={48} />
                </div>
                <div>
                  <h2 className="text-5xl font-bold font-industrial uppercase tracking-tight mb-6">Autonomous Orchestration</h2>
                  <p className="text-xl text-slate-400 font-light leading-relaxed">
                    The authenticated enterprise portal is currently undergoing **Sovereign Security Hardening (SOC2 Audit Path)**.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-8 bg-black/40 rounded-[2rem] border border-white/5">
                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Claim Capacity</div>
                    <div className="text-2xl font-bold text-white font-industrial">UNLIMITED_NODES</div>
                  </div>
                  <div className="p-8 bg-black/40 rounded-[2rem] border border-white/5">
                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">Sync Status</div>
                    <div className="text-2xl font-bold text-emerald-500 font-industrial">PARITY_LOCK</div>
                  </div>
                </div>
                <button 
                   disabled
                   className="px-10 py-5 bg-slate-800 text-slate-500 font-black rounded-2xl flex items-center justify-center gap-3 text-xs uppercase tracking-widest mx-auto border border-white/5"
                >
                  Enter Command Interface
                  <ArrowRight size={18} />
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppPortal;
