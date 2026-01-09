
import React from 'react';
import { Linkedin, Mail, ShieldCheck, Cpu, Code2, Layers, GitBranch, Database } from 'lucide-react';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-32 relative bg-slate-900/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-24">
          <h2 className="text-6xl font-bold font-industrial uppercase tracking-tight mb-4 text-white">The AI Architect</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light italic">Engineering production-grade "Life Systems" on Vertex AI.</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="group relative rounded-[4rem] bg-indigo-950 border border-blue-500/20 p-12 hover:border-orange-500/30 transition-all shadow-3xl flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-72 h-72 rounded-[3rem] bg-slate-800 overflow-hidden shrink-0 border-4 border-white/5 shadow-2xl relative group-hover:scale-105 transition-all duration-500">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=400&auto=format&fit=crop" alt="Dustin Moore" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-orange-500/10 mix-blend-overlay" />
            </div>
            
            <div className="flex-grow text-center lg:text-left">
              <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start mb-8 gap-4">
                <div>
                  <h3 className="text-5xl font-bold text-white mb-2 uppercase font-industrial tracking-tight">Dustin Moore</h3>
                  <p className="text-orange-500 text-sm font-black uppercase tracking-widest flex items-center justify-center lg:justify-start gap-3">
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
              
              <div className="space-y-6 text-slate-300 font-light leading-relaxed mb-10">
                <p>
                  Transitioning from the physical world of construction to the digital frontier of AI, Dustin Moore views AI Architecture as the blueprint for **"Life Systems."** With over 8,250 hours logged in technical stress-testing, he engineers cohesive systems that integrate reasoning, memory, and deployment.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <div className="flex gap-4">
                    <Layers size={20} className="text-orange-500 shrink-0" />
                    <div>
                      <strong className="text-white block uppercase text-[10px] tracking-widest mb-1">Cognitive Layer</strong>
                      Deploying LlmAgents with ReAct reasoning loops for non-deterministic roofing audits.
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <GitBranch size={20} className="text-blue-500 shrink-0" />
                    <div>
                      <strong className="text-white block uppercase text-[10px] tracking-widest mb-1">Connectivity Layer</strong>
                      Standardizing agent collaboration via MCP and A2A (Agent2Agent) protocols.
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Database size={20} className="text-emerald-500 shrink-0" />
                    <div>
                      <strong className="text-white block uppercase text-[10px] tracking-widest mb-1">Context Layer</strong>
                      Grounding model outputs using Agentic RAG and Knowledge Graph integration.
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <ShieldCheck size={20} className="text-orange-500 shrink-0" />
                    <div>
                      <strong className="text-white block uppercase text-[10px] tracking-widest mb-1">Operational Layer</strong>
                      Leveraging Cloud Run and Vertex AI Agent Engine for auto-scaling "Life Systems."
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  GCP Vertex Certified
                </span>
                <span className="px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Debt-Free Builder
                </span>
                <span className="px-4 py-2 rounded-xl bg-slate-950 border border-white/5 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  8,250+ Hours Logged
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
