
import React from 'react';
import { FileSearch, BrainCircuit, ShieldCheck, Database, Zap, ArrowUpRight, Share2, Terminal } from 'lucide-react';

const AIAgents: React.FC = () => {
  return (
    <section id="agents" className="py-32 bg-slate-950 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-5xl font-bold mb-8 font-industrial leading-tight tracking-tight uppercase">THE COMPLIANCE <br />CORE ENGINE</h2>
            <p className="text-slate-400 mb-10 text-lg font-light leading-relaxed">
              Our flagship Insurance Agent is a proprietary LLM fine-tuned on $7.6M+ of real-world settlement data. It relies on MCP standard protocols to execute mandated functions.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: ShieldCheck, title: "Deterministic Guardrails", desc: "Hard-coded regulatory limits to prevent hallucinations." },
                { icon: Share2, title: "MCP Mandated Execution", desc: "Standardized tool access to Data, Templates, and Functions." },
                { icon: Zap, title: "Real-time Code Lookup", desc: "Instant mapping to 2024 local building codes via RAG." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-2xl bg-white/5 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20">
                    <item.icon className="text-indigo-400" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white uppercase font-industrial tracking-wide">{item.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-slate-900 border border-white/10 hover:border-indigo-500/30 transition-all shadow-xl flex flex-col group">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-8 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <FileSearch className="text-indigo-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-industrial italic uppercase tracking-tight">Technical Audit</h3>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed flex-grow">
                Utilizes MCP 'Resources' to scan line items for omitted codes with pixel-level verification of site imagery.
              </p>
              <div className="flex items-center justify-between">
                <div className="h-1.5 w-32 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[92%] animate-pulse" />
                </div>
                <span className="text-[10px] font-mono text-indigo-400">RAG_LINKED</span>
              </div>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-slate-900 border border-white/10 hover:border-cyan-500/30 transition-all shadow-xl flex flex-col group">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-8 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                <BrainCircuit className="text-cyan-500" size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-industrial italic uppercase tracking-tight">Drafting Engine</h3>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed flex-grow">
                Uses MCP 'Templates' to force settlement via legal-grade syntax and specific building code citations.
              </p>
              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-cyan-400 hover:text-white transition-colors group">
                VIEW LOGIC CORE <ArrowUpRight size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAgents;
