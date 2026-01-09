
import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Zap, Globe, Cpu, PhoneCall, MessageSquare, 
  Terminal, BarChart3, CloudRain, Wind, Activity, 
  Layers, Database, ArrowRight, Loader2
} from 'lucide-react';

export default function SovereignWorkbench() {
  const [activeNode, setActiveNode] = useState<'ENVIRONMENT' | 'INSURANCE' | 'LIFE_OPS'>('ENVIRONMENT');
  const [isSyncing, setIsSyncing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 10)]);
  };

  const syncNodes = () => {
    setIsSyncing(true);
    addLog("INITIATING MULTIVERSAL SYNC...");
    addLog("CONNECTING WEATHERAI SENSORS TO NIMBUS AUDIT NODES...");
    setTimeout(() => {
      setIsSyncing(false);
      addLog("SYNC COMPLETE. SOVEREIGN PARITY REACHED.");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col font-sans" role="main">
      <header className="pt-24 px-8 pb-4 flex flex-wrap justify-between items-center bg-slate-900/40 border-b border-white/5 backdrop-blur-md" aria-label="Workbench Node Switcher">
        <div className="flex gap-8" role="tablist" aria-label="Sovereign Nodes">
          {[
            { id: 'ENVIRONMENT', label: 'Environmental Defense', icon: CloudRain, activeColor: 'text-orange-500', barColor: 'bg-orange-500' },
            { id: 'INSURANCE', label: 'Claim Sovereignty', icon: ShieldAlert, activeColor: 'text-blue-400', barColor: 'bg-blue-400' },
            { id: 'LIFE_OPS', label: 'Life System Ops', icon: Cpu, activeColor: 'text-emerald-500', barColor: 'bg-emerald-500' },
          ].map((node) => (
            <button 
              key={node.id}
              type="button"
              role="tab"
              aria-selected={activeNode === node.id}
              onClick={() => setActiveNode(node.id as any)}
              className={`flex items-center gap-3 pb-4 transition-all relative outline-none focus-visible:ring-2 focus-visible:ring-white rounded-t-lg ${activeNode === node.id ? node.activeColor : 'text-slate-500'}`}
            >
              <node.icon size={20} aria-hidden="true" />
              <span className="text-[11px] font-black uppercase tracking-widest">{node.label}</span>
              {activeNode === node.id && <div className={`absolute bottom-0 left-0 w-full h-1 ${node.barColor} rounded-full`} aria-hidden="true" />}
            </button>
          ))}
        </div>
        <button 
          type="button"
          onClick={syncNodes}
          className="px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all focus-visible:ring-2 focus-visible:ring-white outline-none"
          aria-label="Synchronize multiversal nodes"
        >
          {isSyncing ? <Loader2 className="animate-spin" size={14} aria-hidden="true" /> : <Activity size={14} className="text-emerald-500" aria-hidden="true" />}
          Sync Sovereignty
        </button>
      </header>

      <div className="flex-grow flex overflow-hidden">
        <nav className="w-64 border-r border-white/5 bg-slate-900/40 p-6 flex flex-col gap-8" aria-label="Workbench Tools">
           <div>
             <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-4 px-2">Communication Hub</div>
             <div className="space-y-1">
               <button type="button" className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 text-[10px] font-bold text-white uppercase tracking-tight border border-white/5 hover:border-orange-500/50 outline-none focus-visible:ring-1 focus-visible:ring-orange-500">
                 <div className="flex items-center gap-3">
                   <PhoneCall size={16} className="text-orange-500" aria-hidden="true" /> AI2Phones
                 </div>
                 <span className="text-[8px] bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded" role="status">ACTIVE</span>
               </button>
               <button type="button" className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 text-[10px] font-bold text-slate-500 uppercase tracking-tight transition-all outline-none focus-visible:ring-1 focus-visible:ring-blue-500">
                 <MessageSquare size={16} className="text-blue-500" aria-hidden="true" /> AI2Comm
               </button>
             </div>
           </div>
           <div className="mt-auto">
             <div className="p-4 bg-indigo-950/40 rounded-2xl border border-indigo-500/20 text-center">
               <div className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-2">Systems Architect</div>
               <div className="text-xs font-bold text-white uppercase font-industrial tracking-tight">Dustin Moore</div>
               <div className="mt-2 text-[8px] text-slate-500 font-mono">Node ID: 0x8250_LOCKED</div>
             </div>
           </div>
        </nav>

        <section className="flex-grow p-10 overflow-y-auto" aria-labelledby="node-heading">
          <h2 id="node-heading" className="sr-only">{activeNode} Node Interface</h2>
          {activeNode === 'ENVIRONMENT' && (
            <div className="animate-in fade-in slide-in-from-right-8 duration-700 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="p-8 bg-slate-900 rounded-[2.5rem] border border-white/10 group hover:border-orange-500/30 transition-all">
                    <Wind className="text-orange-500 mb-6" size={32} aria-hidden="true" />
                    <h3 className="text-xl font-bold font-industrial uppercase tracking-tight mb-2 text-white">Storm Track Alpha</h3>
                    <p className="text-xs text-slate-500 font-light leading-relaxed mb-6">Real-time mesocyclone identification for the McKinney-Frisco corridor.</p>
                    <div className="h-40 bg-black/40 rounded-3xl border border-white/5 flex items-center justify-center relative overflow-hidden" role="img" aria-label="Storm tracking visualization">
                       <div className="absolute inset-0 bg-orange-500/5 animate-pulse" />
                       <BarChart3 className="text-orange-500 opacity-20" size={64} aria-hidden="true" />
                       <span className="text-[10px] font-mono text-orange-400 relative z-10">TRACKING_VORTEX_22</span>
                    </div>
                 </div>
                 <div className="lg:col-span-2 p-8 bg-slate-900 rounded-[2.5rem] border border-white/10 flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-8">
                       <div>
                         <h3 className="text-3xl font-bold font-industrial uppercase tracking-tight text-white">Digital Twin System</h3>
                         <p className="text-sm text-slate-500 mt-1">Holistic & Adaptive Intelligence Framework</p>
                       </div>
                       <Globe size={32} className="text-blue-500" aria-hidden="true" />
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       {[
                         { label: 'Edge Layer', val: '99.2%', icon: Cpu },
                         { label: 'Cloud Pipe', val: '4.2k/s', icon: Database },
                         { label: 'Inference', val: '12ms', icon: Zap },
                         { label: 'Risk Score', val: 'LOW', icon: ShieldAlert }
                       ].map((stat, i) => (
                         <div key={i} className="bg-black/40 p-4 rounded-2xl border border-white/5 text-center">
                            <stat.icon className="mx-auto mb-2 text-slate-600" size={14} aria-hidden="true" />
                            <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</div>
                            <div className="text-xs font-bold text-white mt-1">{stat.val}</div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeNode === 'INSURANCE' && (
             <div className="animate-in fade-in slide-in-from-right-8 duration-700">
               <div className="bg-slate-900 border border-white/10 rounded-[3rem] p-20 text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-blue-500" aria-hidden="true" />
                  <h3 className="text-5xl font-bold font-industrial uppercase tracking-tight mb-6 text-white">Nimbus Claim Kernel</h3>
                  <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto mb-12">
                    Injecting Sovereign Logic into legacy settlement streams. Cross-referencing IRC 2024 via Agentic RAG.
                  </p>
                  <button type="button" className="px-10 py-5 bg-blue-500 hover:bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-500/30 flex items-center justify-center gap-3 text-xs uppercase tracking-widest mx-auto transition-all outline-none focus-visible:ring-4 focus-visible:ring-blue-300">
                     Initialize Audit Terminal
                     <ArrowRight size={18} aria-hidden="true" />
                  </button>
               </div>
             </div>
          )}

          {activeNode === 'LIFE_OPS' && (
             <div className="animate-in fade-in slide-in-from-right-8 duration-700">
                <div className="max-w-4xl mx-auto space-y-12">
                  <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-indigo-950/20 border border-indigo-500/20 rounded-[2.5rem]">
                    <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                      <Layers size={40} className="text-indigo-400" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white uppercase font-industrial tracking-tight">The "Life System" Architecture</h3>
                      <p className="text-slate-500 font-light mt-1">Engineering cohesive systems that integrate reasoning, memory, and tooling.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <article className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/10">
                        <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4">Cognitive Layer</h4>
                        <div className="bg-black/40 rounded-2xl p-6 font-mono text-[10px] text-indigo-400/80 italic leading-relaxed">
                          // LlmAgent (The Brain)<br />
                          // Operating on ReAct loop (Reason, Act, Observe)<br />
                          // Stress-testing non-deterministic tasks...
                        </div>
                     </article>
                     <article className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/10">
                        <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-4">Connectivity Layer</h4>
                        <div className="bg-black/40 rounded-2xl p-6 font-mono text-[10px] text-blue-400/80 italic leading-relaxed">
                          // Model Context Protocol (MCP) universal adapters<br />
                          // Agent2Agent (A2A) orchestration...<br />
                          // Zero-leak plumbing...
                        </div>
                     </article>
                  </div>
                </div>
             </div>
          )}
        </section>

        <aside className="absolute bottom-8 right-8 w-80 bg-slate-950 border border-white/10 rounded-3xl p-6 shadow-3xl" aria-label="Reasoning System Status">
           <div className="flex items-center gap-3 mb-4">
             <Terminal size={14} className="text-orange-500" aria-hidden="true" />
             <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Reasoning Feed</span>
           </div>
           <div className="space-y-2 font-mono text-[9px]" aria-live="polite" aria-atomic="false">
             {logs.length === 0 ? <p className="text-slate-800 italic">Workbench Idle...</p> : logs.map((log, i) => (
               <p key={i} className="text-slate-500">{log}</p>
             ))}
           </div>
        </aside>
      </div>
    </div>
  );
}
