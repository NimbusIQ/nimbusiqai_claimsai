
import React, { useState, useEffect } from 'react';
import { PlayCircle, Activity, Terminal as TerminalIcon, Cpu, Globe, X, Zap } from 'lucide-react';

interface HeroProps {
  onStartTour: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartTour }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [showDemoModal, setShowDemoModal] = useState(false);

  useEffect(() => {
    const sequence = [
      "SYSTEM: Booting Sovereign Kernel v5.0...",
      "DATA: Syncing CompanyCam Project Assets...",
      "MCP: Generating Voice AR Overlay Mesh...",
      "GEMINI: Identifying 12 line-item deficiencies...",
      "AUDIT: Xactimate supplement prepared (+$14,200)",
      "VEO: Generating damage visualization video...",
      "FLYWEEL: Ingesting storm-track data for McKinney...",
      "FIX: Dispatching automated settlement proposal."
    ];
    let i = 0;
    const interval = setInterval(() => {
      setLogs(prev => [...prev.slice(-4), sequence[i]]);
      i = (i + 1) % sequence.length;
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-48 pb-32 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-500/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-bold tracking-widest uppercase mb-8 glow-orange">
            <Zap size={12} className="animate-pulse" />
            Google Cloud Startup Partner • Vertex AI
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold leading-[1.05] mb-8 font-industrial">
            <span className="text-white">NIMBUS iQ AI</span> <br />
            <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-500 bg-clip-text text-transparent italic tracking-tighter">SOVEREIGN ROOFING INTELLIGENCE</span>
          </h1>

          <p className="text-2xl text-slate-400 max-w-xl mb-12 leading-relaxed font-light">
            Multimodal Gemini on Vertex AI • Voice AR Overlays • Automated Supplements
          </p>

          <div className="flex flex-wrap gap-5">
            <button 
              onClick={() => setShowDemoModal(true)}
              className="flex items-center gap-3 rounded-full bg-orange-500 text-white px-10 py-5 text-sm font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-2xl shadow-orange-500/30"
            >
              <PlayCircle size={20} />
              Try Live Agent
            </button>
            <button 
              onClick={onStartTour}
              className="rounded-full border border-white/10 bg-slate-900/50 px-10 py-5 text-sm font-bold uppercase tracking-widest hover:bg-slate-800 transition-all text-slate-300"
            >
              See Tech Stack
            </button>
          </div>

          <div className="mt-20 flex items-center gap-12 text-slate-500 border-t border-white/5 pt-10">
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-widest uppercase mb-2 text-orange-500/60">Multimodal</span>
              <span className="text-xs text-slate-300 font-mono">Gemini 2.5 Pro</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-widest uppercase mb-2 text-blue-500/60">Infrastructure</span>
              <span className="text-xs text-slate-300 font-mono">Google Cloud Run</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-widest uppercase mb-2 text-emerald-500/60">Presence</span>
              <span className="text-xs text-slate-300 flex items-center gap-1 font-mono"><Globe size={10}/> McKinney Hub</span>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/30 to-blue-500/30 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 shadow-3xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-blue-600 to-orange-500 animate-[shimmer_3s_infinite_linear]" />
            
            <div className="flex items-center justify-between mb-10">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="px-4 py-1.5 rounded-full bg-blue-500/10 text-[10px] font-black text-blue-400 tracking-widest border border-blue-500/20">
                SYSTEM: SOVEREIGN_MODE_ON
              </div>
            </div>

            <div className="space-y-6 font-mono min-h-[300px]">
              {logs.map((log, idx) => (
                <div key={idx} className={`text-sm flex gap-4 transition-all duration-500 ${idx === logs.length - 1 ? 'opacity-100 translate-x-1' : 'opacity-30'}`}>
                  <span className="text-orange-500 shrink-0 select-none">[{idx}]</span>
                  <span className={log.includes('AUDIT') ? 'text-blue-400' : log.includes('FIX') || log.includes('GEMINI') ? 'text-orange-400' : 'text-slate-300'}>
                    {log}
                  </span>
                </div>
              ))}
              <div className="animate-pulse-soft flex gap-2">
                <span className="w-2 h-6 bg-orange-500 glow-orange" />
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-white/5">
                <div className="text-[10px] text-slate-600 uppercase font-black mb-2">Claim Uplift</div>
                <div className="text-2xl font-bold text-orange-400 font-industrial">$14.2K+ AVG</div>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-white/5">
                <div className="text-[10px] text-slate-600 uppercase font-black mb-2">Audit Fidelity</div>
                <div className="text-2xl font-bold text-blue-400 font-industrial">99.8%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDemoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/98 backdrop-blur-2xl p-4">
          <div className="relative w-full max-w-6xl aspect-video bg-slate-900 rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl">
            <button 
              onClick={() => setShowDemoModal(false)}
              className="absolute top-8 right-8 z-10 bg-white/10 hover:bg-orange-500 p-3 rounded-full transition-all text-white"
            >
              <X size={28} />
            </button>
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 font-mono uppercase tracking-widest gap-6">
              <div className="relative">
                <PlayCircle size={80} className="text-orange-500 animate-pulse relative z-10" />
                <div className="absolute inset-0 bg-orange-500/20 blur-2xl rounded-full" />
              </div>
              <p className="text-lg font-bold text-white">Streaming Live Intelligence...</p>
              <p className="text-[10px] opacity-40">Connecting to Nimbus Sovereign Node v5.1</p>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
