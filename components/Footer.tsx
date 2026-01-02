
import React from 'react';
import { Zap } from 'lucide-react';

interface FooterProps {
  setView: (view: 'home' | 'privacy' | 'terms' | 'registry') => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="border-t border-white/10 bg-slate-950 py-20 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-1/4 h-1/2 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-16 mb-20">
          <div className="max-w-md">
            <div 
              className="flex items-center gap-3 text-2xl font-bold font-industrial mb-6 cursor-pointer group"
              onClick={() => setView('home')}
            >
              <Zap className="text-orange-500 group-hover:scale-110 transition-transform" size={28} />
              NIMBUS iQ <span className="text-blue-500 italic tracking-widest font-light">AI</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed font-light mb-8">
              The first sovereign roofing intelligence platform. Proprietary AI infrastructure for the insurance sector. 100% cloud-native SaaS built on Google Vertex AI for technical compliance and revenue realization.
            </p>
            <div className="flex gap-4">
               <div className="px-3 py-1 rounded bg-orange-500/10 border border-orange-500/20 text-[9px] font-black text-orange-400 uppercase tracking-widest">McKinney Hub</div>
               <div className="px-3 py-1 rounded bg-blue-500/10 border border-blue-500/20 text-[9px] font-black text-blue-400 uppercase tracking-widest">GCP Certified</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-20">
             <div className="space-y-6">
               <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Platform</h4>
               <ul className="text-[11px] text-slate-500 space-y-4 font-bold uppercase tracking-widest">
                 <li><button onClick={() => setView('registry')} className="hover:text-orange-400 transition-colors">Sovereign Console</button></li>
                 <li><button onClick={() => window.alert('Documentation coming Q4')} className="hover:text-orange-400 transition-colors">Model Documentation</button></li>
                 <li><button onClick={() => window.alert('API beta access restricted')} className="hover:text-orange-400 transition-colors">API Reference</button></li>
                 <li><button onClick={() => window.alert('Login portal v5.1')} className="hover:text-orange-400 transition-colors">Enterprise Login</button></li>
               </ul>
             </div>
             <div className="space-y-6">
               <h4 className="text-xs font-bold text-white uppercase tracking-[0.2em]">Compliance</h4>
               <ul className="text-[11px] text-slate-500 space-y-4 font-bold uppercase tracking-widest">
                 <li><button onClick={() => setView('privacy')} className="hover:text-orange-400 transition-colors">Privacy Policy</button></li>
                 <li><button onClick={() => setView('terms')} className="hover:text-orange-400 transition-colors">Terms of Service</button></li>
                 <li><button className="hover:text-orange-400 transition-colors">GCP Security Whitepaper</button></li>
                 <li><button className="hover:text-orange-400 transition-colors">Sub-processors</button></li>
               </ul>
             </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-600 font-mono tracking-tighter">
           <div className="flex items-center gap-4">
              <span>© 2026 NIMBUS iQ AI, LLC.</span>
              <span className="w-1 h-1 rounded-full bg-slate-800" />
              <span>Built on Vertex AI in McKinney, TX.</span>
           </div>
           <div className="flex items-center gap-6">
              <span className="hover:text-white transition-colors">contact@nimbusiq.ai</span>
              <span className="hover:text-white transition-colors">(214) 612-6696</span>
              <div className="flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-orange-500/50" />
                 <div className="w-2 h-2 rounded-full bg-blue-500/50" />
              </div>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
