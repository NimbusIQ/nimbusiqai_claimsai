
import React, { useState } from 'react';
import { Copy, CheckCircle2, Video, Zap, Terminal, Cpu } from 'lucide-react';

const ReviewerResources: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const loomScript = `[SCENE: OPEN ON SOVEREIGN WORKBENCH]
"Hi, I’m Dustin Moore, Founder & AI Architect at Nimbus IQ. 

Today I’m demonstrating our Sovereign Audit Infrastructure deployed on Google Cloud Run. Nimbus IQ is built to solve the $10B insurance leakage gap through deterministic agentic reasoning.

[ACTION: SWITCH TO MVP DASHBOARD]
What you’re seeing here isn't a simple wrapper; it's a production-grade orchestration layer. Notice the 'Reasoning Feed' on the right. 

1. **The Ingest**: We process raw Xactimate XML and CompanyCam imagery via our GCP-hosted API layer.
2. **The Abstraction**: Our architecture is model-agnostic. While we primarily leverage Gemini 3 Pro on Vertex AI for multimodal reasoning, our API handles the conversion of insurance logic into standardized JSON outputs.
3. **The Negotiation Agent**: As the audit runs, the agent cross-references McKinney 2024 Building Codes. It identifies deficiencies—like missing eave starters—and generates a supplemental justification packet citing IRC R905.2.8.5.

[ACTION: SHOW SIDEBAR HUD - AI2PHONES]
Finally, our 'Life System' handles the operational loop. Our AI2Phones module is being designed to automate carrier status checks using Vertex TTS, closing the loop from audit to settlement.

We are ready to scale within the Google for Startups ecosystem. Thank you for your review."`;

  return (
    <main className="pt-32 pb-24 px-6 max-w-5xl mx-auto font-sans" role="main" aria-labelledby="reviewer-title">
      <div className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-orange-500" size={24} aria-hidden="true" />
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em]">Reviewer Hub</span>
          </div>
          <h1 id="reviewer-title" className="text-4xl font-bold font-industrial uppercase tracking-tight text-white">Strategic Artifacts</h1>
          <p className="text-slate-500 text-sm mt-2">Prepared assets for Google Cloud for Startups & Partner Review.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <section className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 flex flex-col relative overflow-hidden group">
          <div className="flex items-center justify-between mb-8 relative z-10">
            <h3 className="text-xl font-bold text-white flex items-center gap-3 uppercase font-industrial tracking-tight">
              <Video className="text-orange-500" size={24} aria-hidden="true" /> Loom Demo Script
            </h3>
            <button 
              type="button"
              onClick={() => copyToClipboard(loomScript, 'loom')}
              className="p-3 rounded-xl bg-white/5 hover:bg-orange-500 text-slate-400 hover:text-white transition-all outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-label="Copy Loom script"
            >
              {copied === 'loom' ? <CheckCircle2 className="text-emerald-500" size={20} /> : <Copy size={20} />}
            </button>
          </div>
          <div className="bg-black/40 rounded-3xl p-8 border border-white/5 font-light text-slate-400 text-sm leading-relaxed whitespace-pre-wrap italic flex-grow relative z-10">
            {loomScript}
          </div>
        </section>

        <section className="space-y-8">
          <div className="bg-slate-900/60 border border-white/5 rounded-[2.5rem] p-10">
            <h3 className="text-xl font-bold text-white mb-6 uppercase font-industrial tracking-tight flex items-center gap-3">
              <Cpu className="text-blue-500" size={24} aria-hidden="true" /> Architecture Pillars
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-1 h-12 bg-orange-500 rounded-full shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-widest mb-1">Vertex AI Orchestration</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-light">Custom agentic flow built on Gemini 3 Pro with multimodal image/XML grounding.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1 h-12 bg-blue-500 rounded-full shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-widest mb-1">API-First Logic</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-light">Model-agnostic backend designed for enterprise insurance software interoperability.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1 h-12 bg-emerald-500 rounded-full shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-widest mb-1">Sovereign Data</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-light">Private multi-tenant architecture with automated PII masking on GCP.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-[2.5rem] p-8">
             <div className="flex items-center gap-3 mb-4">
               <Terminal className="text-indigo-400" size={20} aria-hidden="true" />
               <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Reviewer Pro-Tip</span>
             </div>
             <p className="text-xs text-slate-400 font-light leading-relaxed">
               Highlight the <strong>'Reasoning Feed'</strong> in your Loom as a differentiator from standard chatbot wrappers. It proves the reality of the agentic process.
             </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ReviewerResources;
