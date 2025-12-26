
import React, { useState, useEffect } from 'react';
import { PlayCircle, Activity, Terminal as TerminalIcon, Cpu, Globe, X } from 'lucide-react';

interface HeroProps {
  onStartTour: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartTour }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [showDemoModal, setShowDemoModal] = useState(false);

  useEffect(() => {
    const sequence = [
      "SYSTEM: Booting Compliance Kernel v4.2...",
      "DATA: Ingesting claim_1882_Xactimate.pdf",
      "MCP: Mapping Resources to CRM Schema...",
      "RAG: Querying IRC 2024 Vector Database...",
      "AUDIT: Flagged missing drip edge (Code R905.2.8.5)",
      "EDIT: Re-calculating waste factor (Delta +4.2%)",
      "FLYWEEL: Updating propriety dataset with new scan data...",
      "FIX: Supplement generated. Awaiting dispatch."
    ];
    let i = 0;
    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-4), sequence[i]]);
      i = (i + 1) % sequence.length;
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-40 pb-24 overflow-hidden">
      {/* Abstract Tech Overlays */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-600/5 to-transparent pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold tracking-widest uppercase mb-6">
            <Cpu size={12} className="animate-pulse" />
            Vertex AI Orchestration Active
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold leading-[1.1] mb-8 font-industrial">
            <span className="text-white">THE OPERATING SYSTEM FOR</span> <br />
            <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent italic underline decoration-indigo-500/30 text-8xl">INSURANCE COMPLIANCE</span>
          </h1>

          <p className="text-xl text-slate-400 max-w-xl mb-12 leading-relaxed font-light">
            Nimbus IQ is an autonomous infrastructure layer that audits, edits, and corrects insurance claims through deterministic AI logic and a self-reinforcing data flywheel.
          </p>

          <div className="flex flex-wrap gap-5">
            <button 
              onClick={() => setShowDemoModal(true)}
              className="flex items-center gap-3 rounded-xl bg-white text-slate-950 px-8 py-4 text-sm font-black uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-2xl shadow-indigo-500/20"
            >
              <PlayCircle size={18} />
              Watch Loom Demo
            </button>
            <button 
              onClick={onStartTour}
              className="rounded-xl border border-white/10 bg-slate-900/50 px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-slate-800 transition-all text-slate-300"
            >
              Platform Tour
            </button>
          </div>

          <div className="mt-16 flex items-center gap-12 text-slate-500 border-t border-white/5 pt-8">
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-widest uppercase mb-1">Architecture</span>
              <span className="text-xs text-slate-300">Model-Agnostic / MCP</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-widest uppercase mb-1">Compliance</span>
              <span className="text-xs text-slate-300">TX DOI / IRC 2024</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-widest uppercase mb-1">Region</span>
              <span className="text-xs text-slate-300 flex items-center gap-1"><Globe size={10}/> McKinney, TX</span>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/50 to-cyan-500/50 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          <div className="relative bg-slate-900 border border-white/10 rounded-2xl p-8 shadow-3xl">
            <div className="flex items-center justify-between mb-8">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />
              </div>
              <div className="px-3 py-1 rounded bg-emerald-500/10 text-[10px] font-black text-emerald-500 tracking-tighter">
                STATUS: NOMINAL
              </div>
            </div>

            <div className="space-y-4 font-mono min-h-[240px]">
              {logs.map((log, idx) => (
                <div key={idx} className={`text-sm flex gap-4 transition-all duration-500 ${idx === logs.length - 1 ? 'opacity-100 translate-x-1' : 'opacity-40'}`}>
                  <span className="text-indigo-500 shrink-0 select-none">[{idx}]</span>
                  <span className={log.includes('AUDIT') ? 'text-amber-400' : log.includes('FIX') || log.includes('FLYWEEL') ? 'text-cyan-400' : 'text-slate-300'}>
                    {log}
                  </span>
                </div>
              ))}
              <div className="animate-pulse-soft flex gap-2">
                <span className="w-1.5 h-5 bg-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.5)]" />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5">
                <div className="text-[9px] text-slate-500 uppercase font-black mb-1">Audit Confidence</div>
                <div className="text-lg font-bold text-indigo-400 font-industrial">99.82%</div>
              </div>
              <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5">
                <div className="text-[9px] text-slate-500 uppercase font-black mb-1">Flywheel Efficiency</div>
                <div className="text-lg font-bold text-cyan-400 font-industrial">14x Lift</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDemoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-4">
          <div className="relative w-full max-w-5xl aspect-video bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-3xl">
            <button 
              onClick={() => setShowDemoModal(false)}
              className="absolute top-6 right-6 z-10 bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors text-white"
            >
              <X size={24} />
            </button>
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 font-mono uppercase tracking-widest gap-4">
              <PlayCircle size={48} className="text-indigo-500 animate-pulse" />
              <p className="text-sm">Connecting to Loom Player...</p>
              <p className="text-[10px] opacity-40">McKinney Hub Terminal v2.1</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
