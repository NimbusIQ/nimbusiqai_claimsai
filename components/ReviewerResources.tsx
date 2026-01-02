
import React, { useState } from 'react';
import { Copy, CheckCircle2, MessageSquare, Video, ExternalLink, ShieldCheck } from 'lucide-react';

const ReviewerResources: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const loomScript = `Hi, I’m Dustin Moore, Founder of Nimbus IQ AI.

Today I’m demonstrating our Sovereign Audit infrastructure deployed on Google Cloud Run and Vertex AI.

Roofing enterprises lose 20%+ of claim value due to manual auditing errors. Nimbus IQ replaces manual consultants with multimodal Gemini agents.

1. First, we ingest raw Xactimate XML and field imagery via our Sovereign Terminal.
2. Our agent performs a real-time audit against the 2024 International Residential Code (IRC) using our McKinney vector dataset.
3. As you see here, the agent identifies missing code-required line items and generates a supplemental justification packet.

This isn’t just a chatbot—it’s a deterministic "Life System" for insurance compliance. Our architecture ensures PII isolation and sovereign data sovereignty on GCP.

Thank you for reviewing the Nimbus IQ platform.`;

  const emailDraft = `Subject: Nimbus IQ | Vertex AI Infrastructure Partner Build v5.2

Hello Google Vertex AI Review Team,

I am submitting Nimbus IQ (Build v5.2) for architectural review. Nimbus IQ is an AI-native infrastructure platform for the roofing insurance sector, built exclusively on Google Cloud Run and Vertex AI.

Project Architecture Proof Points:
1. Intelligence: Gemini 2.5 Pro (Multimodal) for document/imagery analysis.
2. Grounding: Proprietary RAG kernels (McKinney IRC Building Codes).
3. Security: Sovereign PII Masking and Data Isolation protocols.
4. Scale: Serverless Cloud Run orchestration for horizontal agent fleets.

Walkthrough Video: [LINK_TO_LOOM_DEMO]
Live Platform: https://nimbusiq.ai

Dustin Moore
Founder & Full Stack AI Architect
Nimbus IQ AI, LLC`;

  return (
    <div className="pt-32 pb-24 px-6 max-w-5xl mx-auto font-sans">
      <div className="mb-12 border-b border-white/10 pb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold font-industrial uppercase tracking-tight mb-2 text-white">Reviewer Resources</h1>
          <p className="text-slate-500 text-sm">Strategic assets for Google Cloud & Investor Approvals.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[10px] font-black text-emerald-400 uppercase tracking-widest">
          <ShieldCheck size={14} />
          Architecture Lock: V5.2
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Loom Script */}
        <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3 uppercase font-industrial tracking-tight">
              <Video className="text-orange-500" size={24} /> Loom Demo Script
            </h3>
            <button 
              onClick={() => copyToClipboard(loomScript, 'loom')}
              className="text-slate-500 hover:text-orange-400 transition-colors"
            >
              {copied === 'loom' ? <CheckCircle2 className="text-emerald-500" size={20} /> : <Copy size={20} />}
            </button>
          </div>
          <div className="bg-black/40 rounded-3xl p-8 border border-white/5 font-light text-slate-400 text-sm leading-relaxed flex-grow whitespace-pre-wrap italic">
            {loomScript}
          </div>
        </div>

        {/* Email Draft */}
        <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-3 uppercase font-industrial tracking-tight">
              <MessageSquare className="text-blue-500" size={24} /> Reviewer Email
            </h3>
            <button 
              onClick={() => copyToClipboard(emailDraft, 'email')}
              className="text-slate-500 hover:text-blue-400 transition-colors"
            >
              {copied === 'email' ? <CheckCircle2 className="text-emerald-500" size={20} /> : <Copy size={20} />}
            </button>
          </div>
          <div className="bg-black/40 rounded-3xl p-8 border border-white/5 font-mono text-xs text-blue-400/80 leading-relaxed flex-grow whitespace-pre-wrap">
            {emailDraft}
          </div>
        </div>
      </div>

      <div className="mt-12 bg-indigo-950/20 border border-indigo-500/20 rounded-[2.5rem] p-10">
        <h3 className="text-xl font-bold text-white mb-4 uppercase font-industrial tracking-tight">Presentation Checklist</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Demonstrate Xactimate XML Ingest",
            "Show Live Tool Call Reasoning",
            "Reference McKinney IRC Vector DB",
            "Explain Cloud Run Scaling",
            "Highlight PII Masking Gateway",
            "Confirm Non-Training Data Policy"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-slate-400 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewerResources;
