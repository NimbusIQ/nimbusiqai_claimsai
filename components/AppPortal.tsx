
import React from 'react';
import { 
  LayoutDashboard, FileText, Database, ShieldCheck, 
  Zap, Activity, Globe, Loader2, ArrowRight, 
  PhoneCall, MessageSquare, Terminal, Settings
} from 'lucide-react';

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
            { icon: PhoneCall, label: 'AI2Phones', tag: 'BETA' },
            { icon: MessageSquare, label: 'AI2Communication' },
            { icon: Database, label: 'Code Library' },
            { icon: ShieldCheck, label: 'Compliance' },
            { icon: Zap, label: 'Agent Fleet' }
          ].map((item, i) => (
            <button key={i} className={`w-full flex items-center justify-between p-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${item.active ? 'bg-orange-500/10 text-orange-500 border border-orange-500/20' : 'text-slate-500 hover:bg-white/5'}`}>
              <div className="flex items-center gap-3">
                <item.icon size={18} />
                {item.label}
              </div>
              {item.tag && <span className="text-[8px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded">{item.tag}</span>}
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
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Terminal size={18} className="text-orange-500" />
                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Workbench v5.2</span>
              </div>
              <h1 className="text-4xl font-bold font-industrial uppercase tracking-tight text-white">Production Gateway</h1>
              <p className="text-slate-500 font-light mt-1">Sovereign Node Access: <span className="text-orange-500 font-bold">Moore_D</span></p>
            </div>
            <div className="flex gap-4">
              <div className="bg-slate-900/50 px-6 py-4 rounded-3xl border border-white/10 flex items-center gap-6">
                <div className="text-right">
                  <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Network Nodes</div>
                  <div className="text-xl font-bold text-white font-industrial">42_ACTIVE</div>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <Globe size={24} className="text-blue-500" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-8 bg-slate-900/60 border border-white/5 rounded-[2.5rem] hover:border-orange-500/20 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-all">
                <PhoneCall className="text-orange-500 group-hover:text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white uppercase font-industrial tracking-tight mb-2">AI2Phones</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">Autonomous status-check agents calling carriers on your behalf using low-latency TTS.</p>
            </div>
            <div className="p-8 bg-slate-900/60 border border-white/5 rounded-[2.5rem] hover:border-blue-500/20 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-all">
                <MessageSquare className="text-blue-500 group-hover:text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white uppercase font-industrial tracking-tight mb-2">AI2Communication</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">Omnichannel messaging orchestrator for adjuster negotiation and homeowner updates.</p>
            </div>
            <div className="p-8 bg-slate-900/60 border border-white/5 rounded-[2.5rem] hover:border-emerald-500/20 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-all">
                <Activity className="text-emerald-500 group-hover:text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white uppercase font-industrial tracking-tight mb-2">System Vitals</h3>
              <p className="text-xs text-slate-500 font-light leading-relaxed">Real-time inference telemetry and RAG grounding health from Vertex AI nodes.</p>
            </div>
          </div>

          {/* Main Dashboard State */}
          <div className="bg-slate-900 rounded-[3rem] border border-white/10 p-20 text-center relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-blue-600 to-orange-500 group-hover:h-2 transition-all" />
             <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />
             
             <div className="max-w-2xl mx-auto space-y-12">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mx-auto border border-white/10 relative z-10">
                    <Loader2 className="animate-spin text-orange-500" size={48} />
                  </div>
                  <div className="absolute inset-0 bg-orange-500/20 blur-2xl rounded-full animate-pulse" />
                </div>

                <div>
                  <h2 className="text-5xl font-bold font-industrial uppercase tracking-tight mb-6 text-white">Workbench Initializing</h2>
                  <p className="text-xl text-slate-400 font-light leading-relaxed">
                    The authenticated **Sovereign Node v5.2** is syncing with your enterprise project data. Final security gates (SOC2 Compliance Path) are operational.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-10 bg-black/40 rounded-[2.5rem] border border-white/5">
                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Claim Capacity</div>
                    <div className="text-3xl font-bold text-white font-industrial">SCALABLE_NODES</div>
                  </div>
                  <div className="p-10 bg-black/40 rounded-[2.5rem] border border-white/5">
                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Grounding Sync</div>
                    <div className="text-3xl font-bold text-emerald-500 font-industrial">CODE_PARITY</div>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-4">
                  <button 
                    disabled
                    className="px-12 py-5 bg-slate-800 text-slate-500 font-black rounded-2xl flex items-center justify-center gap-3 text-xs uppercase tracking-widest border border-white/5 opacity-50 cursor-not-allowed"
                  >
                    Enter Command Interface
                    <ArrowRight size={18} />
                  </button>
                  <p className="text-[10px] text-slate-700 uppercase font-black tracking-widest">Self-Serve Platform • Version Lock 5.2</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppPortal;
