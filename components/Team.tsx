
import React from 'react';
import { Linkedin, Mail, ShieldCheck, Cpu, Code2 } from 'lucide-react';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-32 relative bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-24">
          <h2 className="text-6xl font-bold font-industrial uppercase tracking-tight mb-4">Founder & Systems Architect</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light italic">From physical construction to digital "Life Systems."</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="group relative rounded-[4rem] bg-indigo-950 border border-blue-500/20 p-12 hover:border-orange-500/30 transition-all shadow-3xl flex flex-col md:flex-row gap-16 items-center">
            <div className="w-64 h-64 rounded-[2.5rem] bg-slate-800 overflow-hidden shrink-0 border-4 border-white/5 shadow-2xl relative group-hover:scale-105 transition-all duration-500">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=400&auto=format&fit=crop" alt="Dustin Moore" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay" />
            </div>
            <div className="flex-grow text-center md:text-left">
              <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-8 gap-4">
                <div>
                  <h3 className="text-5xl font-bold text-white mb-2 uppercase font-industrial tracking-tight">Dustin Moore</h3>
                  <p className="text-orange-500 text-sm font-black uppercase tracking-widest flex items-center justify-center md:justify-start gap-2">
                    Founder & Full Stack AI Architect
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                    Systems Engineer
                  </p>
                </div>
                <div className="flex gap-3">
                  <a href="#" className="p-4 rounded-full bg-white/5 hover:bg-orange-500 text-slate-400 hover:text-white transition-all">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="p-4 rounded-full bg-white/5 hover:bg-orange-500 text-slate-400 hover:text-white transition-all">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
              <p className="text-lg text-slate-300 leading-relaxed mb-8 font-light">
                A technical visionary with 20+ years of domain expertise in construction operations. Dustin transitioned from physical roofing to engineering cohesive AI "Life Systems" on Google Vertex AI. He specializes in **Sovereign Architecture**, integrating reasoning (Gemini), long-term memory (RAG), and deterministic tooling (MCP) into production-grade infrastructure.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <Cpu size={14} className="text-orange-500" /> Vertex AI Engine
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <Code2 size={14} className="text-blue-500" /> Full Stack Dev
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-emerald-500" /> Policy Logic
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
