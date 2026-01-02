
import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, ChevronRight, Zap, TrendingUp, 
  ShieldAlert, Layers, Globe, Target, Rocket, 
  BarChart4, Database, Lock, ArrowRight, Play
} from 'lucide-react';

const slides = [
  {
    id: 'cover',
    title: 'Nimbus iQ AI',
    subtitle: 'Sovereign Roofing Intelligence',
    description: 'The first AI-native infrastructure layer designed to reclaim $10B in annual insurance settlement leakage.',
    icon: Rocket,
    color: 'from-orange-500 to-amber-500',
    tags: ['Google Cloud Partner', 'Vertex AI Native']
  },
  {
    id: 'problem',
    title: 'The Manual $10B Leak',
    subtitle: 'Inefficiency in the Field',
    description: 'Roofing conglomerates lose 22% of claim revenue due to manual auditing errors and failure to cite regional building code deltas.',
    icon: ShieldAlert,
    color: 'from-red-600 to-orange-600',
    tags: ['Manual Bottlenecks', 'Compliance Failure']
  },
  {
    id: 'solution',
    title: 'Sovereign Infrastructure',
    subtitle: 'The AI-Audit Kernel',
    description: 'Deterministic processing of field photos and Xactimate XML against sovereign IRC-compliant building code vector databases.',
    icon: Zap,
    color: 'from-blue-500 to-indigo-600',
    tags: ['Multimodal RAG', 'Gemini 2.5 Pro']
  },
  {
    id: 'flywheel',
    title: 'The Data Moat',
    subtitle: 'Self-Reinforcing Intelligence',
    description: 'Every successful settlement reinforces our proprietary code-mapping datasets, creating an insurmountable competitive moat.',
    icon: Database,
    color: 'from-emerald-600 to-cyan-600',
    tags: ['Feedback Loops', 'Proprietary IP']
  },
  {
    id: 'market',
    title: 'Market Opportunity',
    subtitle: '$45B Serviceable Market',
    description: 'Targeting top-tier roofing enterprises with 1,000+ monthly claims. SaaS infrastructure with per-claim metered billing.',
    icon: Globe,
    color: 'from-indigo-600 to-purple-600',
    tags: ['Enterprise SaaS', 'McKinney Hub']
  },
  {
    id: 'economics',
    title: 'Unit Economics',
    subtitle: '10x ROI for Operators',
    description: 'Average recovery uplift of $14,200 per claim. Software cost: <$100. Instant scalability across US jurisdictions.',
    icon: TrendingUp,
    color: 'from-orange-400 to-orange-600',
    tags: ['Revenue Realization', 'High Margin']
  }
];

export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const next = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 pt-24 font-sans">
      <div className="w-full max-w-6xl aspect-[16/9] bg-slate-900 rounded-[4rem] border border-white/5 relative overflow-hidden flex shadow-3xl shadow-black/50">
        
        {/* Progress HUD */}
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
          <div 
            className="h-full bg-orange-500 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(249,115,22,0.6)]" 
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} 
          />
        </div>

        {/* Decorative background pulse */}
        <div className="absolute -bottom-48 -left-48 w-1/2 h-full bg-orange-500/5 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute -top-48 -right-48 w-1/2 h-full bg-blue-600/5 blur-[150px] rounded-full pointer-events-none" />

        <div className="flex-grow p-24 flex flex-col justify-center relative z-10">
          <div className="flex items-center gap-10 mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className={`w-28 h-28 rounded-[2rem] bg-gradient-to-br ${slide.color} flex items-center justify-center shadow-3xl`}>
              <slide.icon size={48} className="text-white" />
            </div>
            <div>
              <div className="flex gap-3 mb-4">
                {slide.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-7xl font-bold font-industrial uppercase tracking-tight text-white mb-2 leading-none">
                {slide.title}
              </h2>
              <div className="text-2xl text-orange-500 font-bold italic tracking-wide">
                {slide.subtitle}
              </div>
            </div>
          </div>
          
          <p className="text-4xl text-slate-400 max-w-4xl leading-tight font-light animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {slide.description}
          </p>

          <div className="mt-20 flex gap-12 items-center text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">
             <div className="flex items-center gap-3">
               <Lock size={14} className="text-orange-500" />
               Sovereign Node v5.1
             </div>
             <div className="flex items-center gap-3">
               <Database size={14} className="text-blue-500" />
               Vertex Training Ready
             </div>
          </div>
        </div>

        {/* Floating Page Nav */}
        <div className="absolute bottom-16 right-16 flex gap-6">
          <button 
            onClick={prev}
            className="w-20 h-20 rounded-full bg-slate-800 hover:bg-slate-700 transition-all flex items-center justify-center text-white border border-white/10 hover:border-white/20 shadow-2xl"
          >
            <ChevronLeft size={32} />
          </button>
          <button 
            onClick={next}
            className="w-20 h-20 rounded-full bg-orange-500 hover:bg-orange-600 transition-all flex items-center justify-center text-white shadow-2xl shadow-orange-500/30"
          >
            <ChevronRight size={32} />
          </button>
        </div>

        <div className="absolute top-16 right-16 text-[11px] font-black text-slate-500 uppercase tracking-widest">
           Slide <span className="text-white">{String(currentSlide + 1).padStart(2, '0')}</span> / {slides.length}
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center gap-6">
        <div className="flex gap-3">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${i === currentSlide ? 'bg-orange-500 w-12' : 'bg-slate-800 w-6'}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-4 text-[10px] text-slate-600 uppercase font-black tracking-widest">
          <div className="flex items-center gap-2">
            <kbd className="px-2 py-1 bg-slate-900 border border-white/10 rounded">Space</kbd>
            <span>Next Slide</span>
          </div>
          <div className="w-1 h-1 bg-slate-800 rounded-full" />
          <span>Use Arrow Keys to Navigate</span>
        </div>
      </div>
    </div>
  );
}
