
import React from 'react';
import { ShieldCheck, User, LayoutGrid } from 'lucide-react';

interface NavbarProps {
  setView: (view: 'home' | 'privacy' | 'terms') => void;
}

const Navbar: React.FC<NavbarProps> = ({ setView }) => {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div 
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => setView('home')}
        >
          <div className="relative">
            <ShieldCheck className="text-indigo-500 relative z-10" size={28} />
            <div className="absolute inset-0 bg-indigo-500/20 blur-md rounded-full group-hover:bg-indigo-500/40 transition-all" />
          </div>
          <span className="text-xl font-bold tracking-tight font-industrial uppercase">
            NIMBUS IQ <span className="text-indigo-400/50 font-light">| AI</span>
          </span>
        </div>

        <div className="hidden md:flex gap-10 text-[11px] font-bold uppercase tracking-widest text-slate-500">
          <button onClick={() => setView('home')} className="hover:text-indigo-400 transition-colors">Workflow</button>
          <button onClick={() => setView('home')} className="hover:text-indigo-400 transition-colors">Engine</button>
          <button onClick={() => setView('home')} className="hover:text-indigo-400 transition-colors">Stack</button>
          <button onClick={() => setView('home')} className="hover:text-indigo-400 transition-colors">Leadership</button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="hidden sm:flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-slate-300 hover:bg-white/5 transition-all"
            onClick={() => window.alert('Internal Console: Demo Restricted')}
          >
            <LayoutGrid size={14} />
            Console
          </button>
          <button 
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-white hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20"
            onClick={() => window.alert('Agent Portal Loading...')}
          >
            <User size={14} />
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
