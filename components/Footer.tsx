
import React from 'react';
import { Zap } from 'lucide-react';

interface FooterProps {
  setView: (view: 'home' | 'privacy' | 'terms' | 'registry' | 'mvp' | 'pitch' | 'login' | 'app' | 'resources' | 'workbench') => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-20 relative overflow-hidden" role="contentinfo">
      <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
          <div className="max-w-md">
            <div 
              className="flex items-center gap-3 text-2xl font-bold font-industrial mb-6 cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
              onClick={() => setView('home')}
              onKeyDown={(e) => e.key === 'Enter' && setView('home')}
              role="button"
              tabIndex={0}
              aria-label="Go to Home"
            >
              <Zap className="text-orange-500 group-hover:scale-110 transition-transform" size={28} aria-hidden="true" />
              NIMBUS iQ <span className="text-blue-500 italic tracking-widest font-light">AI</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed font-light mb-8">
              The first sovereign roofing intelligence platform. Proprietary AI infrastructure for the insurance sector. 100% cloud-native SaaS built on Google Vertex AI for technical compliance and revenue realization.
            </p>
            <div className="flex gap-4 mb-8">
               <div className="px-3 py-1 rounded bg-orange-500/10 border border-orange-500/20 text-[9px] font-black text-orange-400 uppercase tracking-widest">McKinney Hub</div>
               <div className="px-3 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-[9px] font-black text-blue-400 uppercase tracking-widest">GCP Startup Partner</div>
            </div>
            <p className="text-[10px] text-slate-700 font-light leading-relaxed">
              Google Cloud and Vertex AI are trademarks of Google LLC. Nimbus IQ is an independent software platform built on Google Cloud infrastructure.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-20">
             <nav className="space-y-6" aria-label="Platform Links">
               <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Platform</h4>
               <ul className="text-[11px] text-slate-500 space-y-4 font-bold uppercase tracking-widest">
                 <li><button type="button" onClick={() => setView('workbench')} className="hover:text-orange-400 transition-colors">Sovereign Workbench</button></li>
                 <li><button type="button" onClick={() => setView('resources')} className="hover:text-orange-400 transition-colors">Reviewer Kit</button></li>
                 <li><button type="button" onClick={() => window.alert('Documentation coming Q4')} className="hover:text-orange-400 transition-colors">Model Specs</button></li>
                 <li><button type="button" onClick={() => setView('login')} className="hover:text-orange-400 transition-colors">Enterprise Login</button></li>
               </ul>
             </nav>
             <nav className="space-y-6" aria-label="Compliance Links">
               <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Compliance</h4>
               <ul className="text-[11px] text-slate-500 space-y-4 font-bold uppercase tracking-widest">
                 <li><button type="button" onClick={() => setView('privacy')} className="hover:text-orange-400 transition-colors">Privacy Policy</button></li>
                 <li><button type="button" onClick={() => setView('terms')} className="hover:text-orange-400 transition-colors">Terms of Service</button></li>
                 <li><button type="button" className="hover:text-orange-400 transition-colors">GCP Security</button></li>
                 <li><button type="button" className="hover:text-orange-400 transition-colors">Data Residency</button></li>
               </ul>
             </nav>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-600 font-mono tracking-tighter">
           <div className="flex items-center gap-4">
              <span>© 2026 NIMBUS iQ AI, LLC.</span>
              <span className="w-1 h-1 rounded-full bg-slate-800" aria-hidden="true" />
              <span>Built on Vertex AI in McKinney, TX.</span>
           </div>
           <div className="flex items-center gap-6">
              <span className="hover:text-white transition-colors">contact@nimbusiq.ai</span>
              <span className="hover:text-white transition-colors">(214) 612-6696</span>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
