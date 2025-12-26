
import React from 'react';
import { Database, Cpu, Share2, Server, RefreshCw, Layers, Zap, Target } from 'lucide-react';

const Architecture: React.FC = () => {
  return (
    <section id="tech" className="py-32 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold tracking-widest uppercase mb-4">
            Technical Architecture & Build Plan
          </div>
          <h2 className="text-5xl font-bold font-industrial mb-6">THE LOGIC CORE</h2>
          <p className="text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
            Nimbus Roofing's AI-native ecosystem is defined by a self-reinforcing flywheel and standardized MCP interactions, orchestrated via Vertex AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* FLYWHEEL SECTION */}
          <div className="p-10 rounded-[2.5rem] bg-slate-900 border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <RefreshCw size={80} className="animate-spin-slow" />
            </div>
            <div className="flex items-center gap-3 mb-8">
              <RefreshCw className="text-indigo-500" size={24} />
              <h3 className="text-xl font-bold font-industrial uppercase tracking-tight">Data Flywheel</h3>
            </div>
            <div className="space-y-8 relative z-10">
              {[
                { title: "Proprietary Data Gen", desc: "AR Roof Scans (99.7% acc) and Paperwork Scanners generate unique inputs." },
                { title: "Intelligent Automation", desc: "Data feeds Gemini/Gemma for authoritative, hyper-specific content." },
                { title: "Market Authority", desc: "SEO dominance via Zero-Click AI Answer Engines weaponized with intelligence." },
                { title: "Exponential Growth", desc: "Engagement loops continuously strengthen future AI outputs and moats." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full border border-indigo-500/30 flex items-center justify-center text-[10px] font-bold text-indigo-400">
                      {i + 1}
                    </div>
                    {i < 3 && <div className="w-px h-full bg-indigo-500/20 my-1" />}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wide">{item.title}</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI STUDIO SECTION */}
          <div className="p-10 rounded-[2.5rem] bg-slate-900 border border-white/5 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <Layers className="text-blue-500" size={24} />
              <h3 className="text-xl font-bold font-industrial uppercase tracking-tight">AI Studio Core</h3>
            </div>
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-slate-950/50 border border-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Zap size={16} className="text-blue-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase">TTS Follow-ups</span>
                </div>
                <p className="text-[11px] text-slate-500">Gemini-powered AI phone calls and automated compliance reminders.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950/50 border border-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Target size={16} className="text-blue-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase">A/B Testing</span>
                </div>
                <p className="text-[11px] text-slate-500">Continuous content optimization via iterative performance testing.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950/50 border border-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Cpu size={16} className="text-blue-400" />
                  <span className="text-xs font-bold text-slate-200 uppercase">Smart Tuning</span>
                </div>
                <p className="text-[11px] text-slate-500">Agent parameter optimization for deterministic insurance logic.</p>
              </div>
            </div>
          </div>

          {/* MCP SECTION */}
          <div className="p-10 rounded-[2.5rem] bg-slate-900 border border-white/5 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <Share2 className="text-cyan-500" size={24} />
              <h3 className="text-xl font-bold font-industrial uppercase tracking-tight">MCP Protocol</h3>
            </div>
            <p className="text-xs text-slate-500 mb-8 leading-relaxed italic">Standardized interaction via the Model Context Protocol exposes three primary components:</p>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 border-b border-white/5">
                <span className="text-xs font-bold text-slate-400 uppercase">Data</span>
                <span className="text-[10px] font-mono bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded">RESOURCES</span>
              </div>
              <div className="flex justify-between items-center p-4 border-b border-white/5">
                <span className="text-xs font-bold text-slate-400 uppercase">Templates</span>
                <span className="text-[10px] font-mono bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded">PROMPTS</span>
              </div>
              <div className="flex justify-between items-center p-4">
                <span className="text-xs font-bold text-slate-400 uppercase">Functions</span>
                <span className="text-[10px] font-mono bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded">TOOLS</span>
              </div>
            </div>
            <div className="mt-12 p-4 bg-slate-950 rounded-xl border border-white/5">
              <p className="text-[10px] text-slate-500 leading-relaxed uppercase font-black tracking-widest text-center">
                Mandated Execution Layer
              </p>
            </div>
          </div>
        </div>

        {/* Technical Roadmap for Startup Approval */}
        <div className="bg-slate-900/50 border border-white/10 rounded-[3rem] p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px]" />
          <h3 className="text-2xl font-bold font-industrial uppercase tracking-tight mb-10">Product Roadmap</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            <div className="space-y-4">
              <div className="text-xs font-black text-indigo-500 uppercase tracking-widest">Q4 2025</div>
              <h4 className="text-lg font-bold">Beta Launch</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Deploying the Vertex AI wrapper for select McKinney partners, establishing initial flywheel momentum.</p>
            </div>
            <div className="space-y-4 border-l border-white/5 pl-8">
              <div className="text-xs font-black text-indigo-500 uppercase tracking-widest">Q1 2026</div>
              <h4 className="text-lg font-bold">Auto-Claims V1</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Full integration with major insurance API portals for 1-click filing via MCP Tool protocols.</p>
            </div>
            <div className="space-y-4 border-l border-white/5 pl-8">
              <div className="text-xs font-black text-indigo-500 uppercase tracking-widest">Q2 2026</div>
              <h4 className="text-lg font-bold">Edge Deployment</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Mobile app launch featuring real-time on-device Gemini Nano image processing for AR scans.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
