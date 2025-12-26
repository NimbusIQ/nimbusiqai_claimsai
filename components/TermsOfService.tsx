
import React from 'react';
import { FileText, Scale, Zap, AlertCircle } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <div className="mb-12 border-b border-white/10 pb-8">
        <h1 className="text-4xl font-bold font-industrial uppercase tracking-tight mb-4">Terms of Service</h1>
        <p className="text-slate-500 text-sm">Last Updated: October 2025 | SaaS Infrastructure Agreement</p>
      </div>

      <div className="space-y-12 text-slate-400 font-light leading-relaxed">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">1. Acceptance of SaaS Terms</h2>
          </div>
          <p>
            By accessing Nimbus IQ, you are entering into a legally binding agreement as a commercial entity. This platform is a <strong>Software-as-a-Service (SaaS)</strong> infrastructure tool designed for insurance professionals. It is not a legal or public adjusting service.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">2. AI Output & Verification</h2>
          </div>
          <p className="mb-4">
            Nimbus IQ utilizes Retrieval-Augmented Generation (RAG) to cross-reference estimates with building codes. While our system maintains 99% accuracy, the <strong>"User-in-the-Loop"</strong> requirement mandates that all generated supplements must be reviewed by a qualified human operator before submission to insurance carriers.
          </p>
          <div className="bg-amber-500/5 p-4 rounded-xl border border-amber-500/20 flex gap-4 items-start">
            <AlertCircle className="text-amber-500 shrink-0" size={20} />
            <p className="text-xs text-amber-200/70 italic leading-normal">
              Nimbus IQ provides deterministic suggestions based on local codes, but cannot guarantee insurance carrier acceptance. All final submissions are at the risk of the user.
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <Scale className="text-indigo-500" size={24} />
            <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide">3. Intellectual Property</h2>
          </div>
          <p>
            The underlying AI models, RAG architectures, and custom-tuned weights are the exclusive property of <strong>Nimbus iQ AI, LLC</strong>. Users retain ownership of their uploaded data; however, anonymized structural metadata (e.g., localized code discrepancy rates) may be used to strengthen our <strong>Self-Reinforcing Data Flywheel</strong>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white uppercase font-industrial tracking-wide mb-4">4. Prohibited Usage</h2>
          <p>
            Users are strictly prohibited from:
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Reverse-engineering the Nimbus MCP (Model Context Protocol) server.</li>
              <li>Automating massive scrapers against our building code vector database.</li>
              <li>Using generated outputs to mislead or commit insurance fraud.</li>
            </ul>
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;
