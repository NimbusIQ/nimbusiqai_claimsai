
import React from 'react';
import { Linkedin, Mail, ExternalLink, ShieldCheck } from 'lucide-react';

const Team: React.FC = () => {
  return (
    <section id="team" className="py-32 relative">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-20">
          <div>
            <h2 className="text-4xl font-bold font-industrial mb-4">SYSTEM ARCHITECTS</h2>
            <p className="text-slate-400 max-w-md">The engineers and operators behind the insurance data moat.</p>
          </div>
          <div className="hidden md:block">
            <div className="px-4 py-2 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <ShieldCheck size={14} />
              McKinney, TX Operational HQ
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Founder Card */}
          <div className="group relative rounded-[2.5rem] bg-slate-900/50 border border-white/10 p-10 hover:border-indigo-500/30 transition-all flex flex-col lg:flex-row gap-10">
            <div className="w-40 h-40 rounded-3xl bg-slate-800 overflow-hidden shrink-0 border border-white/5 shadow-2xl relative">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop" alt="Dustin Moore" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-indigo-500/10 mix-blend-overlay" />
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1 uppercase font-industrial tracking-tight">Dustin Moore</h3>
                  <p className="text-indigo-400 text-xs font-black uppercase tracking-widest">Founder & Lead Architect</p>
                </div>
                <div className="flex gap-2">
                  <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-8 font-light italic">
                "We aren't building a tool for roofers; we are building a compliance standard. After managing $7.6M+ in insurance contracts, I realized the bottleneck was data fidelity. Nimbus IQ is the solve."
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 rounded bg-slate-950 text-[9px] font-bold text-slate-500 uppercase border border-white/5">9+ Years Field Ops</span>
                <span className="px-2 py-1 rounded bg-slate-950 text-[9px] font-bold text-slate-500 uppercase border border-white/5">Proprietary RAG Training</span>
              </div>
            </div>
          </div>

          {/* CTO / Engineering Card */}
          <div className="group relative rounded-[2.5rem] bg-slate-900/50 border border-white/10 p-10 hover:border-indigo-500/30 transition-all flex flex-col lg:flex-row gap-10">
            <div className="w-40 h-40 rounded-3xl bg-slate-800 overflow-hidden shrink-0 border border-white/5 shadow-2xl relative">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&h=256&auto=format&fit=crop" alt="Engineering Lead" className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay" />
            </div>
            <div className="flex-grow">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1 uppercase font-industrial tracking-tight">Technical Lead</h3>
                  <p className="text-indigo-400 text-xs font-black uppercase tracking-widest">Head of Machine Learning</p>
                </div>
                <div className="flex gap-2">
                  <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-8 font-light">
                Leveraging decade-long expertise in Vertex AI orchestration and model fine-tuning. Focused on scaling the MCP server architecture to bridge legacy CRM data silos with modern LLM capabilities.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 rounded bg-slate-950 text-[9px] font-bold text-slate-500 uppercase border border-white/5">Google Cloud Expert</span>
                <span className="px-2 py-1 rounded bg-slate-950 text-[9px] font-bold text-slate-500 uppercase border border-white/5">MCP Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
