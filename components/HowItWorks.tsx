
import React from 'react';
import { Database, Search, Edit3, ShieldCheck, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: "Ingestion Layer",
    desc: "Our Vertex-integrated parser extracts metadata from Xactimate PDFs and raw ESX imagery with 100% field parity."
  },
  {
    icon: Search,
    title: "Compliance Audit",
    desc: "Recursive cross-referencing against our 38k sample vector database and real-time TX DOI building codes."
  },
  {
    icon: Edit3,
    title: "Automated Correcting",
    desc: "AI identifies fiscal leakage and automatically inserts omitted line items, adjusting waste factors to code."
  },
  {
    icon: ShieldCheck,
    title: "Final Settlement",
    desc: "Deterministic generation of supplemental packets ready for insurer review, minimizing negotiation loops."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="solution" className="py-32 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold font-industrial mb-6 uppercase tracking-tight">THE COMPLIANCE PIPELINE</h2>
            <p className="text-slate-400 text-lg font-light leading-relaxed">
              We have eliminated the manual auditing bottleneck by building a deterministic processing pipeline that guarantees regulatory alignment.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest pb-2">
            System Logic <ArrowRight size={12} /> Settlement
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-b from-indigo-500/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-slate-900/50 border border-white/5 rounded-2xl p-10 h-full flex flex-col transition-all group-hover:bg-slate-900 group-hover:translate-y-[-4px]">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-8 border border-indigo-500/20">
                  <step.icon className="text-indigo-400" size={24} />
                </div>
                <div className="text-xs font-black text-indigo-500/30 font-mono mb-4">STEP_0{idx + 1}</div>
                <h3 className="text-xl font-bold mb-4 text-white font-industrial uppercase">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-grow">
                  {step.desc}
                </p>
                <div className="pt-4 border-t border-white/5 text-[9px] font-mono text-slate-600 uppercase tracking-tighter">
                  Status: Optimized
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
