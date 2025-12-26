
import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';

const steps = [
  {
    title: "Welcome to Nimbus IQ",
    content: "Our platform automates insurance remediation for large-scale roofing enterprises. We replace manual consultants with high-fidelity AI agents.",
    image: "https://picsum.photos/seed/roof1/600/300"
  },
  {
    title: "PDF Audit & Correction",
    content: "Upload an insurance estimate. Our engine instantly flags missing line items based on local building codes and state laws.",
    image: "https://picsum.photos/seed/roof2/600/300"
  },
  {
    title: "Automated Negotiation",
    content: "The system generates ready-to-send supplemental requests, citing specific IRC codes to ensure adjusters have no grounds for denial.",
    image: "https://picsum.photos/seed/roof3/600/300"
  },
  {
    title: "Enterprise Ready",
    content: "Built on Google Vertex AI for security and scale. We handle the data so you can handle the roofs.",
    image: "https://picsum.photos/seed/roof4/600/300"
  }
];

interface GuidedTourProps {
  onClose: () => void;
}

const GuidedTour: React.FC<GuidedTourProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const prev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/90 backdrop-blur-sm">
      <div className="relative max-w-2xl w-full bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        <div className="h-64 bg-slate-800 overflow-hidden relative">
          <img 
            src={steps[currentStep].image} 
            alt={steps[currentStep].title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
        </div>

        <div className="p-8">
          <div className="flex gap-1 mb-6">
            {steps.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 flex-grow rounded-full transition-all duration-300 ${i <= currentStep ? 'bg-indigo-500' : 'bg-slate-800'}`} 
              />
            ))}
          </div>

          <h3 className="text-2xl font-bold mb-4 font-industrial tracking-tight">{steps[currentStep].title}</h3>
          <p className="text-slate-400 mb-8 leading-relaxed">
            {steps[currentStep].content}
          </p>

          <div className="flex justify-between items-center">
            <button 
              onClick={prev}
              disabled={currentStep === 0}
              className={`flex items-center gap-2 text-sm font-bold ${currentStep === 0 ? 'text-slate-700 pointer-events-none' : 'text-slate-400 hover:text-white'}`}
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            <button 
              onClick={next}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20"
            >
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next Step'}
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuidedTour;
