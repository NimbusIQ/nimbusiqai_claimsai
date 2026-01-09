
import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, ChevronRight, Zap, TrendingUp, 
  ShieldAlert, Layers, Globe, Target, Rocket, 
  BarChart4, Database, Lock, ArrowRight, Play,
  Cpu, Activity, ShieldCheck
} from 'lucide-react';

const slides = [
  {
    id: 'cover',
    title: 'Nimbus iQ AI',
    subtitle: 'The Sovereign Intelligence Layer',
    description: 'B2B SaaS infrastructure reclaiming $10B in annual insurance leakage. Built exclusively on Google Vertex AI for the next generation of enterprise automation.',
    icon: Rocket,
    color: 'from-blue-600 to-indigo-700',
    tags: ['Google Cloud Startup Partner', 'Vertex AI Native']
  },
  {
    id: 'problem',
    title: 'The $10B Friction Gap',
    subtitle: 'Legacy Systems vs. Modern Codes',
    description: 'Insurance carriers deny 22% of roofing line items because field operators lack real-time, code-verifiable evidence. Manual auditing is unscalable.',
    icon: ShieldAlert,
    color: 'from-red-600 to-orange-600',
    tags: ['Market Inefficiency', 'Fiscal Leakage']
  },
  {
    id: 'solution',
    title: 'Deterministic Reasoning',
    subtitle: 'Multimodal Gemini Kernels',
    description: 'Our proprietary "Audit Kernel" uses Gemini 3 Pro to ingest Xactimate XML and CompanyCam imagery, cross-referencing McKinney 2024 IRC Building Codes with 99.8% fidelity.',
    icon: Zap,
    color: 'from-orange-500 to-amber-500',
    tags: ['Multimodal RAG', 'Gemini 3 Pro']
  },
  {
    id: 'moat',
    title: 'The Sovereign Moat',
    subtitle: 'The Self-Reinforcing Flywheel',
    description: 'Every settlement processed trains our private LoRA adapters on Google Vertex AI, creating an insurmountable proprietary dataset of successful insurance justifications.',
    icon: Database,
    color: 'from-emerald-600 to-cyan-600',
    tags: ['Proprietary IP', 'MLOps Maturity']
  },
  {
    id: 'gcp_stack',
    title: 'GCP Scalability',
    subtitle: 'Enterprise-Grade Architecture',
    description: 'Cloud Run serverless execution + BigQuery analytics ledger + Vertex AI Agent Engine. We are engineered to scale from 1 to 1M claims without infrastructure overhead.',
    icon: Cpu,
    color: 'from-indigo-600 to-blue-500',
    tags: ['100% Cloud Native', 'Serverless Focus']
  },
  {
    id: 'economics',
    title: 'Unit Economics',
    subtitle: '10x Value Realization',
    description: 'Avg. Recovery: $14,200/claim. API Cost: <$1. Nimbus Fee: $99. We provide a deterministic ROI for roofing enterprises on day one.',
    icon: TrendingUp,
    color: 'from-indigo-500 to-purple-600',
    tags: ['SaaS High-Margin', 'Enterprise Scale']
  },
  {
    id: 'funding',
    title: 'Funding For Scale',
    subtitle: 'The Google Labs Roadmap',
    description: 'Seeking partnership to accelerate our "AI2Phones" Vertex TTS module and expand our McKinney-based Sovereign Data Center operations.',
    icon: Activity,
    color: 'from-orange-400 to-orange-600',
    tags: ['Expansion Phase', 'Series A Ready']
  }
];

export default function PitchDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        next();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  useEffect(() => {
    slideRef.current?.focus();
  }, [currentSlide]);

  const next = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prev = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  return (
    <main className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 pt-24 font-sans" aria-label="Google Labs Startup Pitch Deck">
      {/* Background Partner Signal */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none flex items-center gap-4 border border-white/5 px-6 py-2 rounded-full bg-slate-900/50">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-[#4285F4]" />
          <div className="w-2 h-2 rounded-full bg-[#EA4335]" />
          <div className="w-2 h-2 rounded-full bg-[#FBBC05]" />
          <div className="w-2 h-2 rounded-full bg-[#34A853]" />
        </div>
        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">Google Cloud Startup Partner Review</span>
      </div>

      <div 
        ref={slideRef}
        tabIndex={0}
        className="w-full max-w-6xl aspect-[16/9] bg-slate-900 rounded-[4rem] border border-white/5 relative overflow-hidden flex shadow-3xl shadow-black/50 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 group"
        aria-roledescription="slide"
        aria-label={`Slide ${currentSlide + 1} of ${slides.length}: ${slide.title}`}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5" aria-hidden="true">
          <div 
            className="h-full bg-orange-500 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(249,115,22,0.5)]" 
            style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }} 
          />
        </div>

        <div className="flex-grow p-24 flex flex-col justify-center relative z-10">
          <div className="flex items-center gap-10 mb-12 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className={`w-28 h-28 rounded-[2.5rem] bg-gradient-to-br ${slide.color} flex items-center justify-center shadow-3xl group-hover:scale-110 transition-transform duration-700`} aria-hidden="true">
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
              <div className="text-2xl text-orange-500 font-bold italic tracking-wide" aria-hidden="true">
                {slide.subtitle}
              </div>
            </div>
          </div>
          
          <p className="text-4xl text-slate-400 max-w-4xl leading-tight font-light animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {slide.description}
          </p>

          <div className="mt-16 flex items-center gap-4 animate-in fade-in duration-1000 delay-500">
            <ShieldCheck size={18} className="text-emerald-500" />
            <span className="text-[11px] font-mono text-slate-600 uppercase tracking-widest">Architecture Authenticated: nimbus_v5.2_lock</span>
          </div>
        </div>

        {/* Navigation HUD */}
        <div className="absolute bottom-16 right-16 flex gap-6">
          <button 
            type="button"
            onClick={prev}
            className="w-20 h-20 rounded-full bg-slate-800 hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-white outline-none transition-all flex items-center justify-center text-white border border-white/10 shadow-2xl"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={32} aria-hidden="true" />
          </button>
          <button 
            type="button"
            onClick={next}
            className="w-20 h-20 rounded-full bg-orange-500 hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-white outline-none transition-all flex items-center justify-center text-white shadow-2xl shadow-orange-500/30"
            aria-label="Next Slide"
          >
            <ChevronRight size={32} aria-hidden="true" />
          </button>
        </div>

        {/* Progress HUD */}
        <div className="absolute top-16 right-16 text-[11px] font-black text-slate-500 uppercase tracking-widest" aria-hidden="true">
           Slide <span className="text-white font-mono">{String(currentSlide + 1).padStart(2, '0')}</span> / {slides.length}
        </div>
      </div>

      <div className="mt-16 flex flex-col items-center gap-6">
        <div className="flex gap-3" role="tablist" aria-label="Slide Selection">
          {slides.map((_, i) => (
            <button 
              key={i} 
              type="button"
              role="tab"
              aria-selected={i === currentSlide}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${i === currentSlide ? 'bg-orange-500 w-12 shadow-[0_0_8px_rgba(249,115,22,0.6)]' : 'bg-slate-800 w-6'}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-4 text-[10px] text-slate-600 uppercase font-black tracking-widest" aria-hidden="true">
          <span>Navigate using Space or Arrow Keys</span>
          <span className="w-1 h-1 bg-slate-800 rounded-full" />
          <span>Prepared for Google Startup Program Review</span>
        </div>
      </div>
    </main>
  );
}
