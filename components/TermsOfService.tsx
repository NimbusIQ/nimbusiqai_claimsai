
import React from 'react';
import { FileText, Scale, Zap, AlertCircle, ShieldCheck, Database, Lock } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <div className="mb-12 border-b border-white/10 pb-8">
        <h1 className="text-4xl font-bold font-industrial uppercase tracking-tight mb-4">Terms of Service</h1>
        <p className="text-slate-500 text-sm">Effective Date: October 2025 | Version 2.0 (Enterprise AI Compliance)</p>
      </div>

      <div className="space-y-12 text-slate-400 font-light leading-relaxed">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">1. Acceptance of Services</h2>
          </div>
          <p>
            By accessing or using the Nimbus IQ platform ("Platform"), you agree to be bound by these Terms of Service. This Platform is an AI-native infrastructure layer designed for commercial roofing and insurance professionals. It is provided on a Software-as-a-Service (SaaS) basis by Nimbus iQ AI, LLC.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <Database className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">2. AI Data Usage & Google Cloud Compliance</h2>
          </div>
          <p className="mb-4">
            Our infrastructure is built exclusively on <strong>Google Cloud Platform (GCP)</strong> and utilizes <strong>Vertex AI</strong> for model orchestration. We strictly adhere to the Google Cloud AI Trust Principles:
          </p>
          <ul className="list-disc pl-6 space-y-3 mb-4">
            <li><strong>Non-Training Policy:</strong> Your Customer Data is <u>never</u> used by Nimbus iQ or Google to train the foundational Gemini or Gemma models. All fine-tuning and Retrieval-Augmented Generation (RAG) occurs within a private, isolated tenant.</li>
            <li><strong>Data Siloing:</strong> Your proprietary estimates, claim histories, and imagery are logically separated from other customers' data within the GCP environment.</li>
            <li><strong>Regional Processing:</strong> To maintain compliance with state and federal insurance regulations, data is processed within designated Google Cloud regions (us-central1 or us-south1).</li>
          </ul>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <Lock className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">3. PII Masking & Data Sanitization</h2>
          </div>
          <p className="mb-4">
            Nimbus IQ employs an automated <strong>PII Masking Layer</strong> as a gateway to our AI kernels. 
          </p>
          <p>
            Before data is sent to LLM inference endpoints, our system identifies and redacts Personally Identifiable Information (PII) including but not limited to SSNs, DOBs, and personal financial identifiers, unless such data is strictly necessary for the generation of a specific insurance supplement. Users are responsible for ensuring that uploaded documents comply with their own internal privacy policies.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">4. AI Reliability & User-in-the-Loop</h2>
          </div>
          <p className="mb-4">
            Nimbus IQ provides deterministic suggestions based on state-specific building codes and historic settlement data. However, AI-generated outputs (including Xactimate line-item corrections) may occasionally contain "hallucinations" or errors.
          </p>
          <div className="bg-amber-500/5 p-4 rounded-xl border border-amber-500/20 flex gap-4 items-start">
            <AlertCircle className="text-amber-500 shrink-0" size={20} />
            <p className="text-xs text-amber-200/70 italic leading-normal">
              <strong>MANDATORY REVIEW:</strong> You acknowledge that the Platform is a decision-support tool. A "User-in-the-Loop" (a qualified human professional) <u>must</u> review and approve all AI-generated supplements before they are submitted to an insurance carrier.
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <Scale className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">5. Intellectual Property & Data Moats</h2>
          </div>
          <p>
            The RAG architecture, custom-tuned model weights, and building code vector databases remain the exclusive property of Nimbus iQ AI, LLC. While you retain ownership of your raw customer data, Nimbus iQ reserves the right to use anonymized, aggregated metadata (e.g., successful settlement rates per municipality) to enhance our <strong>Self-Reinforcing Data Flywheel</strong>.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">6. Compliance with Texas Insurance Code</h2>
          </div>
          <p>
            The Platform is designed to assist with remediation according to the <strong>Texas Department of Insurance (TDI)</strong> and <strong>International Residential Code (IRC)</strong> standards. Use of the Platform does not constitute the practice of law or the unauthorized practice of public adjusting.
          </p>
        </section>

        <div className="pt-8 border-t border-white/5 flex justify-between items-center text-[10px] uppercase font-black tracking-widest text-slate-600">
          <span>GCP-Vertex-Cert-v4</span>
          <span>Security Audit: PASSED</span>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
