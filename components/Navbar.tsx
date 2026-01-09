
import React from 'react';
import { ShieldCheck, User, LayoutGrid, Zap, Monitor, Presentation, FileCode, Layout } from 'lucide-react';

interface NavbarProps {
  setView: (view: 'home' | 'privacy' | 'terms' | 'registry' | 'mvp' | 'pitch' | 'login' | 'app' | 'resources' | 'workbench') => void;
  activeView: string;
}

const Navbar: React.FC<NavbarProps> = ({ setView, activeView }) => {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-blue-600 bg-slate-950/90 backdrop-blur-md shadow-2xl" aria-label="Main Navigation">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div 
          role="button"
          tabIndex={0}
          className="flex items-center gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg p-1"
          onClick={() => setView('home')}
          onKeyDown={(e) => e.key === 'Enter' && setView('home')}
          aria-label="Nimbus IQ Home"
        >
          <div className="relative" aria-hidden="true">
            <Zap className="text-orange-500 relative z-10" size={32} />
            <div className="absolute inset-0 bg-orange-500/20 blur-md rounded-full group-hover:bg-orange-500/40 transition-all" />
          </div>
          <span className="text-2xl font-bold tracking-tight font-industrial uppercase">
            NIMBUS iQ <span className="text-blue-500 font-light italic tracking-widest">AI</span>
          </span>
        </div>

        <div className="hidden lg:flex gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500" role="menubar">
          <button 
            type="button"
            role="menuitem"
            onClick={() => setView('home')} 
            className={`hover:text-orange-400 focus-visible:text-orange-400 outline-none transition-colors ${activeView === 'home' ? 'text-orange-500' : ''}`}
            aria-current={activeView === 'home' ? 'page' : undefined}
          >
            Product
          </button>
          <button 
            type="button"
            role="menuitem"
            onClick={() => setView('workbench')} 
            className={`hover:text-orange-400 focus-visible:text-orange-400 outline-none flex items-center gap-2 ${activeView === 'workbench' ? 'text-orange-500' : ''}`}
            aria-current={activeView === 'workbench' ? 'page' : undefined}
          >
            <Layout size={12} aria-hidden="true" /> Workbench
          </button>
          <button 
            type="button"
            role="menuitem"
            onClick={() => setView('mvp')} 
            className={`hover:text-orange-400 focus-visible:text-orange-400 outline-none flex items-center gap-2 ${activeView === 'mvp' ? 'text-orange-500' : ''}`}
            aria-current={activeView === 'mvp' ? 'page' : undefined}
          >
            <Monitor size={12} aria-hidden="true" /> MVP Demo
          </button>
          <button 
            type="button"
            role="menuitem"
            onClick={() => setView('pitch')} 
            className={`hover:text-orange-400 focus-visible:text-orange-400 outline-none flex items-center gap-2 ${activeView === 'pitch' ? 'text-orange-500' : ''}`}
            aria-current={activeView === 'pitch' ? 'page' : undefined}
          >
            <Presentation size={12} aria-hidden="true" /> Pitch Deck
          </button>
          <button 
            type="button"
            role="menuitem"
            onClick={() => setView('resources')} 
            className={`hover:text-orange-400 focus-visible:text-orange-400 outline-none flex items-center gap-2 ${activeView === 'resources' ? 'text-orange-500' : ''}`}
            aria-current={activeView === 'resources' ? 'page' : undefined}
          >
            <FileCode size={12} aria-hidden="true" /> Reviewer Kit
          </button>
        </div>

        <div className="flex items-center gap-5">
          <button 
            type="button"
            className={`flex items-center gap-3 rounded-full ${activeView === 'login' ? 'bg-orange-600' : 'bg-orange-500'} px-6 py-3 text-[11px] font-black uppercase tracking-widest text-white hover:bg-orange-600 focus-visible:ring-2 focus-visible:ring-white outline-none transition-all shadow-xl shadow-orange-500/20`}
            onClick={() => setView('login')}
            aria-label="User Login"
          >
            <User size={16} aria-hidden="true" />
            Login
          </button>
          <button 
            type="button"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:bg-slate-800 focus-visible:border-white outline-none transition-all"
            onClick={() => setView('app')}
            aria-label="Launch Enterprise Application"
          >
            Launch App
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
