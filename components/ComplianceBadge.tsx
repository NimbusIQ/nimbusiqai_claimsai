
import React from 'react';

const ComplianceBadge: React.FC = () => {
  return (
    <div className="inline-flex items-center gap-4 bg-slate-900/80 border border-white/5 px-6 py-3 rounded-2xl shadow-2xl backdrop-blur-md hover:border-blue-500/30 transition-all group">
      {/* Google Cloud Dots */}
      <div className="flex gap-1" aria-hidden="true">
        <div className="w-2.5 h-2.5 rounded-full bg-[#4285F4]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#EA4335]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#FBBC05]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#34A853]" />
      </div>
      <div className="h-6 w-px bg-white/10" aria-hidden="true" />
      <div className="flex flex-col text-left">
        <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest leading-none mb-1">Built on Google Cloud</span>
        <span className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter">Startup Platform · Vertex AI · Cloud Run</span>
      </div>
    </div>
  );
};

export default ComplianceBadge;
