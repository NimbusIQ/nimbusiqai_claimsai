
import React from 'react';

interface FooterProps {
  setView: (view: 'home' | 'privacy' | 'terms') => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-12">
          <div>
            <div 
              className="text-xl font-bold font-industrial mb-4 cursor-pointer"
              onClick={() => setView('home')}
            >
              NIMBUS IQ
            </div>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed font-light">
              Proprietary AI infrastructure for the insurance sector. 100% cloud-native SaaS built for technical compliance and revenue realization.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-12">
             <div className="space-y-4">
               <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Platform</h4>
               <ul className="text-sm text-slate-500 space-y-2">
                 <li><button onClick={() => setView('home')} className="hover:text-white transition-colors">Systems</button></li>
                 <li><button onClick={() => window.alert('Documentation coming Q4')} className="hover:text-white transition-colors">Documentation</button></li>
                 <li><button onClick={() => window.alert('API beta access restricted')} className="hover:text-white transition-colors">API Reference</button></li>
               </ul>
             </div>
             <div className="space-y-4">
               <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Compliance</h4>
               <ul className="text-sm text-slate-500 space-y-2">
                 <li><button onClick={() => setView('privacy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
                 <li><button onClick={() => setView('terms')} className="hover:text-white transition-colors">Terms of Service</button></li>
                 <li><button className="hover:text-white transition-colors">Sub-processors</button></li>
               </ul>
             </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
           <div>© 2025 Nimbus iQ AI, LLC. All rights reserved. Built on Vertex AI in McKinney, TX.</div>
           <div>contact@nimbusiq.ai | (214) 612-6696</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
