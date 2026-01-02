
import React from 'react';
import { Database, Search, Edit3, ShieldCheck, ArrowRight, Zap, Target, Cpu } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: "Sovereign Ingest",
    desc: "Our Vertex-integrated parser extracts high-fidelity metadata from Xactimate PDFs and raw CompanyCam imagery with 100% field parity."
  },
  {
    icon: Search,
    title: "Compliance Audit",
    desc: "Recursive cross-referencing against our vector database and real-time McKinney building codes (IRC 2024) via Gemini kernels."
  },
  {
    icon: Target,
    title: "Logic Correction",
    desc: "The AI identifies fiscal leakage and automatically inserts omitted line items, adjusting waste factors to code-level requirements."
  },
  {
    icon: ShieldCheck,
    title: "Sovereign Settlement",
    desc: "Deterministic generation of supplemental packets ready for insurer review, minimizing negotiation loops and maximizing revenue."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="solution" className="py-32 relative overflow-hidden bg-slate-950">
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-8 h-px bg-orange-500" />
               <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em]">Operational Pipeline</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold font-industrial mb-6 uppercase tracking-tight">THE NIMBUS <span className="text-orange-500">FLUX</span> LOOP</h2>
            <p className="text-slate-400 text-xl font-light leading-relaxed">
              We have eliminated the manual auditing bottleneck by building a deterministic processing pipeline that guarantees regulatory alignment and financial uplift.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-widest pb-4">
            System Logic <ArrowRight size={12} className="text-orange-500" /> Settlement
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-orange-500/20 to-transparent rounded-[2rem] opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-slate-900/40 border border-white/5 rounded-[2rem] p-10 h-full flex flex-col transition-all group-hover:bg-slate-900 group-hover:translate-y-[-8px] group-hover:border-orange-500/30 backdrop-blur-sm">
                <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-10 border border-orange-500/20 group-hover:bg-orange-500 transition-all">
                  <step.icon className="text-orange-400 group-hover:text-white" size={28} />
                </div>
                <div className="text-[10px] font-black text-orange-500/40 font-mono mb-4 tracking-widest">SOVEREIGN_STEP_0{idx + 1}</div>
                <h3 className="text-2xl font-bold mb-4 text-white font-industrial uppercase tracking-tight">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-10 flex-grow font-light">
                  {step.desc}
                </p>
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[9px] font-mono text-slate-600 uppercase tracking-widest">Status: Ready</span>
                  <Cpu size={14} className="text-slate-700" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
