
import React from 'react';
import { Shield, Lock, EyeOff, Server, ShieldCheck, Database } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto font-sans">
      <div className="mb-12 border-b border-white/10 pb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold font-industrial uppercase tracking-tight mb-4 text-white">Privacy Policy</h1>
          <p className="text-slate-500 text-sm">Last Updated: October 2025 | Sovereign Build v5.2</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full text-[10px] font-black text-orange-500 uppercase tracking-widest">
          <ShieldCheck size={14} />
          GCP Verified
        </div>
      </div>

      <div className="space-y-12 text-slate-400 font-light leading-relaxed">
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Server className="text-orange-500" size={24} />
            <h2 className="text-2xl font-bold text-white uppercase font-industrial tracking-wide">1. Data Governance & Vertex AI</h2>
          </div>
          <p className="mb-6">
            Nimbus IQ utilizes the **Google Cloud Vertex AI** platform for all machine learning inference. We strictly adhere to Google Cloud's "Data Governance" standards. Your data—including insurance estimates, roof imagery, and claim metadata—is siloed within a private project environment.
          </p>
          <div className="bg-slate-900 border border-white/5 p-8 rounded-[2rem] text-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
            <p className="italic text-slate-300">
              "Under our enterprise agreement with Google Cloud, customer data is never used to train Google's foundation models (e.g., Gemini) without explicit, separate consent. All inference is sovereign to the Nimbus IQ tenant."
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6">
            <EyeOff className="text-orange-500" size={24} />
            <h2 className="text-2xl font-bold text-white uppercase font-industrial tracking-wide">2. Sovereign PII Masking</h2>
          </div>
          <p className="mb-6">
            Before any document or data stream is processed by our AI kernels, it passes through our proprietary **PII Masking Layer**. This layer automatically identifies and redacts Personally Identifiable Information (PII) such as Social Security numbers, dates of birth, and sensitive financial identifiers.
          </p>
          <p>
            We utilize **Sensitive Data Protection (Cloud DLP)** to ensure that only the non-sensitive "Claim Logic" is exposed to Large Language Models for reasoning.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6">
            <Database className="text-orange-500" size={24} />
            <h2 className="text-2xl font-bold text-white uppercase font-industrial tracking-wide">3. Encryption & Residency</h2>
          </div>
          <p className="mb-4">
            All data is encrypted at rest using **AES-256** and in transit via **TLS 1.3**. 
          </p>
          <p>
            As a McKinney, TX-based infrastructure company, all primary processing occurs within the **us-central1 (Iowa)** or **us-south1 (Texas)** Google Cloud regions to ensure data residency compliance and localized low-latency performance for North American roofing enterprises.
          </p>
        </section>

        <section className="pt-12 border-t border-white/5 flex flex-col items-center gap-6">
           <div className="flex gap-4">
              <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                 <Lock className="text-slate-500" size={24} />
              </div>
              <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                 <Shield className="text-slate-500" size={24} />
              </div>
           </div>
           <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest text-center max-w-sm">
             Nimbus IQ AI, LLC is committed to a "Zero-Trust" data posture. We build on Google Cloud to ensure your enterprise IP remains your enterprise IP.
           </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
