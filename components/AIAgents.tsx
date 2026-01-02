
import React from 'react';
import { FileSearch, BrainCircuit, ShieldCheck, Database, Zap, ArrowUpRight, Share2, Terminal, Mic, Eye, Camera } from 'lucide-react';

interface AIAgentsProps {
  onViewRegistry: () => void;
}

const AIAgents: React.FC<AIAgentsProps> = ({ onViewRegistry }) => {
  return (
    <section id="agents" className="py-32 bg-slate-950 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-24">
          <h2 className="text-6xl font-bold mb-6 font-industrial uppercase tracking-tight">Core Product Ecosystem</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl font-light">
            Multimodal intelligence integrated directly into the field operator's workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Voice AR Overlays */}
          <div className="p-10 rounded-[3rem] bg-indigo-950 border border-blue-500/20 shadow-2xl text-center group hover:border-orange-500/50 transition-all flex flex-col">
            <div className="w-16 h-16 bg-orange-500/10 rounded-[1.5rem] flex items-center justify-center mb-10 mx-auto border border-orange-500/20 group-hover:bg-orange-500 transition-all">
              <Eye className="text-orange-400 group-hover:text-white" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-6 font-industrial uppercase tracking-tight">Voice AR Overlays</h3>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed font-light flex-grow">
              Point device at roof → speak "Show damage" → glowing AR overlay with haptic alerts for field adjusters.
            </p>
            <div className="relative h-48 bg-slate-900 rounded-3xl overflow-hidden border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-blue-500/20" />
              <img src="https://picsum.photos/seed/ar-roof/600/400" alt="AR Voice" className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                 <div className="flex gap-1">
                   <Mic size={14} className="text-orange-500" />
                   <span className="text-[10px] font-mono text-white">LISTENING...</span>
                 </div>
                 <div className="w-12 h-0.5 bg-orange-500 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Supplements */}
          <div className="p-10 rounded-[3rem] bg-indigo-950 border border-blue-500/20 shadow-2xl text-center group hover:border-blue-500/50 transition-all flex flex-col">
            <div className="w-16 h-16 bg-blue-500/10 rounded-[1.5rem] flex items-center justify-center mb-10 mx-auto border border-blue-500/20 group-hover:bg-blue-600 transition-all">
              <FileSearch className="text-blue-400 group-hover:text-white" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-6 font-industrial uppercase tracking-tight">Smart Supplements</h3>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed font-light flex-grow">
              Upload Xactimate estimate → AI finds $12k+ missed items (codes, upgrades) → Instant PDF/ESX output.
            </p>
            <div className="relative h-48 bg-slate-900 rounded-3xl overflow-hidden border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-500/20" />
              <div className="p-6 space-y-3">
                <div className="h-2 bg-white/10 rounded w-3/4" />
                <div className="h-2 bg-white/10 rounded w-1/2" />
                <div className="h-8 bg-blue-500/20 border border-blue-500/30 rounded-xl flex items-center px-4 justify-between">
                  <span className="text-[10px] font-mono text-blue-400">ITEM_ADD: DRIP_EDGE</span>
                  <span className="text-[10px] font-mono text-emerald-400">+$840.00</span>
                </div>
                <div className="h-2 bg-white/10 rounded w-2/3" />
              </div>
            </div>
          </div>

          {/* CompanyCam Sync */}
          <div className="p-10 rounded-[3rem] bg-indigo-950 border border-blue-500/20 shadow-2xl text-center group hover:border-emerald-500/50 transition-all flex flex-col">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-[1.5rem] flex items-center justify-center mb-10 mx-auto border border-emerald-500/20 group-hover:bg-emerald-600 transition-all">
              <Camera className="text-emerald-400 group-hover:text-white" size={32} />
            </div>
            <h3 className="text-3xl font-bold mb-6 font-industrial uppercase tracking-tight">CompanyCam Sync</h3>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed font-light flex-grow">
              Real photos → visual verification → auto-analysis → automated supplement evidence generation.
            </p>
            <div className="relative h-48 bg-slate-900 rounded-3xl overflow-hidden border border-white/5">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-500/20" />
              <div className="grid grid-cols-2 gap-2 p-4 h-full">
                <div className="bg-slate-800 rounded-xl overflow-hidden border border-white/5">
                  <img src="https://picsum.photos/seed/roof-1/200/200" className="w-full h-full object-cover opacity-60" alt="Roof 1" />
                </div>
                <div className="bg-slate-800 rounded-xl overflow-hidden border border-white/5 relative">
                  <img src="https://picsum.photos/seed/roof-2/200/200" className="w-full h-full object-cover opacity-60" alt="Roof 2" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldCheck size={24} className="text-emerald-500 drop-shadow-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 text-center">
          <button 
            onClick={onViewRegistry}
            className="inline-flex items-center gap-4 bg-orange-500 hover:bg-orange-600 px-12 py-5 rounded-full text-xl font-black uppercase tracking-widest shadow-2xl shadow-orange-500/20 transition-all group"
          >
            Launch Live Console
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AIAgents;
