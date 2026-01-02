
import React from 'react';
import { Database, Cpu, Share2, Server, RefreshCw, Layers, Zap, Target, ArrowRight, Shield } from 'lucide-react';

const Architecture: React.FC = () => {
  return (
    <section id="tech" className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold tracking-widest uppercase mb-4">
            Technical Blueprint v4
          </div>
          <h2 className="text-5xl font-bold font-industrial mb-6 uppercase tracking-tight">AI Ecosystem Architecture</h2>
          <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
            Our sovereign infrastructure bridges legacy insurance data silos with autonomous Gemini kernels via a high-fidelity Model Context Protocol.
          </p>
        </div>

        {/* High-Fidelity SVG Diagram */}
        <div className="relative mb-32 hidden lg:block">
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
             <div className="w-[800px] h-[400px] border border-white/5 rounded-full rotate-12 scale-110" />
             <div className="w-[800px] h-[400px] border border-white/5 rounded-full -rotate-12 scale-90" />
          </div>

          <div className="grid grid-cols-3 items-center gap-4 relative">
            {/* Left Node: Flywheel */}
            <div className="flex flex-col items-center gap-4 group">
              <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-indigo-500/30 flex items-center justify-center shadow-2xl shadow-indigo-500/10 group-hover:border-indigo-500 transition-all relative">
                <RefreshCw size={32} className="text-indigo-400 animate-spin-slow" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-500 rounded-full animate-ping" />
              </div>
              <div className="text-center">
                <div className="text-xs font-black text-white uppercase tracking-widest mb-1">Data Flywheel</div>
                <div className="text-[10px] text-slate-500 font-mono">PROPRIETARY_INGEST</div>
              </div>
            </div>

            {/* Center Hub: Vertex AI */}
            <div className="flex flex-col items-center gap-6 relative">
              <div className="relative">
                <div className="absolute -inset-8 bg-indigo-500/20 blur-3xl rounded-full animate-pulse-soft" />
                <div className="w-40 h-40 rounded-[2.5rem] bg-indigo-600 flex flex-col items-center justify-center shadow-3xl shadow-indigo-600/40 border border-white/20 relative z-10 overflow-hidden">
                   <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_3s_infinite_linear]" />
                   <Cpu size={48} className="text-white mb-2" />
                   <div className="text-[10px] font-black text-white tracking-[0.2em] uppercase">GEMINI_CORE</div>
                </div>
              </div>

              {/* Connecting Lines (SVG) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" style={{ zIndex: 0 }}>
                {/* Line to Flywheel (Left) */}
                <path d="M 0,200 Q 200,200 320,200" fill="none" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="8 4" className="animate-[dash_20s_linear_infinite]" />
                {/* Line to MCP (Right) */}
                <path d="M 680,200 Q 800,200 1000,200" fill="none" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="8 4" className="animate-[dash_20s_linear_infinite_reverse]" />
                {/* Line to Studio (Bottom) */}
                <path d="M 500,280 L 500,400" fill="none" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="8 4" className="animate-[dash_10s_linear_infinite]" />

                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(99, 102, 241, 0)" />
                    <stop offset="50%" stopColor="rgba(99, 102, 241, 0.5)" />
                    <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Right Node: MCP Server */}
            <div className="flex flex-col items-center gap-4 group">
              <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-cyan-500/30 flex items-center justify-center shadow-2xl shadow-cyan-500/10 group-hover:border-cyan-500 transition-all">
                <Share2 size={32} className="text-cyan-400" />
              </div>
              <div className="text-center">
                <div className="text-xs font-black text-white uppercase tracking-widest mb-1">MCP Gateway</div>
                <div className="text-[10px] text-slate-500 font-mono">MODEL_CONTEXT_V2</div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* FLYWHEEL SECTION */}
          <div className="p-10 rounded-[2.5rem] bg-slate-900/50 border border-white/5 backdrop-blur-sm relative overflow-hidden group hover:border-indigo-500/30 transition-all">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                <RefreshCw className="text-indigo-400" size={20} />
              </div>
              <h3 className="text-xl font-bold font-industrial uppercase tracking-tight">Data Flywheel</h3>
            </div>
            <div className="space-y-6">
              {[
                { title: "Proprietary Ingest", desc: "Unique AR scan data and ESX imagery feed private datasets." },
                { title: "Vertex Tuning", desc: "Automated RLHF loops refine insurance-specific model weights." },
                { title: "Market Authority", desc: "Authoritative code mapping establishes legal-grade moats." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-1 h-12 bg-indigo-500/20 rounded-full shrink-0 group-hover:bg-indigo-500/40 transition-colors" />
                  <div>
                    <h4 className="text-xs font-black text-slate-200 uppercase tracking-wide">{item.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* STUDIO SECTION */}
          <div className="p-10 rounded-[2.5rem] bg-slate-900/50 border border-white/5 backdrop-blur-sm group hover:border-blue-500/30 transition-all">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <Layers className="text-blue-400" size={20} />
              </div>
              <h3 className="text-xl font-bold font-industrial uppercase tracking-tight">AI Studio Core</h3>
            </div>
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-950/50 border border-white/5 hover:bg-slate-950 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Zap size={14} className="text-blue-400" />
                  <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">Autonomous TTS</span>
                </div>
                <p className="text-[11px] text-slate-500 font-light">Human-like follow-up calls to carriers for status updates.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950/50 border border-white/5 hover:bg-slate-950 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Target size={14} className="text-blue-400" />
                  <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">Logic Auditing</span>
                </div>
                <p className="text-[11px] text-slate-500 font-light">Cross-platform validation of A/B claim settlement strategies.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950/50 border border-white/5 hover:bg-slate-950 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <Shield size={14} className="text-blue-400" />
                  <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">Safety Filters</span>
                </div>
                <p className="text-[11px] text-slate-500 font-light">PII Redaction and regulatory compliance guardrails.</p>
              </div>
            </div>
          </div>

          {/* MCP SECTION */}
          <div className="p-10 rounded-[2.5rem] bg-slate-900/50 border border-white/5 backdrop-blur-sm group hover:border-cyan-500/30 transition-all">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                <Share2 className="text-cyan-400" size={20} />
              </div>
              <h3 className="text-xl font-bold font-industrial uppercase tracking-tight">MCP Server</h3>
            </div>
            <p className="text-xs text-slate-500 mb-8 leading-relaxed font-light italic">Universal Model Context Protocol integration for sovereign agent connectivity.</p>
            <div className="space-y-3">
              {[
                { label: "Resources", val: "REAL_TIME_CRM", color: "text-cyan-400" },
                { label: "Prompts", val: "LEGAL_GRADIENT", color: "text-blue-400" },
                { label: "Tools", val: "XACTIMATE_API", color: "text-indigo-400" }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-slate-950/50 border border-white/5 rounded-xl font-mono">
                  <span className="text-[10px] font-black text-slate-500 uppercase">{item.label}</span>
                  <span className={`text-[9px] font-bold ${item.color}`}>{item.val}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 text-[11px] text-slate-500 font-light leading-relaxed">
              Standardized interaction logic allows Nimbus agents to inhabit legacy insurance software environments.
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
    </section>
  );
};

export default Architecture;
