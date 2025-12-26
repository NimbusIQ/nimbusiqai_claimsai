
import React from 'react';

const ComplianceBadge: React.FC = () => {
  return (
    <div className="fixed bottom-8 left-8 z-[60] animate-bounce-slow">
      <div className="group relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-red-500 to-green-500 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
        <div className="relative bg-slate-950 border border-white/10 rounded-lg px-4 py-3 flex items-center gap-3 shadow-2xl">
          <div className="flex gap-0.5">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <div className="w-2 h-2 rounded-full bg-green-500" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Vertex AI Partner</span>
            <span className="text-xs font-bold text-white">Google Cloud <span className="text-slate-400">| Startups</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplianceBadge;
