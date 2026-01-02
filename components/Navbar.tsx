
import React from 'react';
import { ShieldCheck, User, LayoutGrid, Zap, Monitor, Presentation, FileCode } from 'lucide-react';

interface NavbarProps {
  setView: (view: 'home' | 'privacy' | 'terms' | 'registry' | 'mvp' | 'pitch' | 'login' | 'app' | 'resources') => void;
  activeView: string;
}

const Navbar: React.FC<NavbarProps> = ({ setView, activeView }) => {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-blue-600 bg-slate-950/90 backdrop-blur-md shadow-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        <div 
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => setView('home')}
        >
          <div className="relative">
            <Zap className="text-orange-500 relative z-10" size={32} />
            <div className="absolute inset-0 bg-orange-500/20 blur-md rounded-full group-hover:bg-orange-500/40 transition-all" />
          </div>
          <span className="text-2xl font-bold tracking-tight font-industrial uppercase">
            NIMBUS iQ <span className="text-blue-500 font-light italic tracking-widest">AI</span>
          </span>
        </div>

        <div className="hidden lg:flex gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
          <button 
            onClick={() => setView('home')} 
            className={`hover:text-orange-400 transition-colors ${activeView === 'home' ? 'text-orange-500' : ''}`}
          >
            Product
          </button>
          <button 
            onClick={() => setView('mvp')} 
            className={`hover:text-orange-400 transition-colors flex items-center gap-2 ${activeView === 'mvp' ? 'text-orange-500' : ''}`}
          >
            <Monitor size={12} />
            MVP Demo
          </button>
          <button 
            onClick={() => setView('pitch')} 
            className={`hover:text-orange-400 transition-colors flex items-center gap-2 ${activeView === 'pitch' ? 'text-orange-500' : ''}`}
          >
            <Presentation size={12} />
            Pitch Deck
          </button>
          <button 
            onClick={() => setView('resources')} 
            className={`hover:text-orange-400 transition-colors flex items-center gap-2 ${activeView === 'resources' ? 'text-orange-500' : ''}`}
          >
            <FileCode size={12} />
            Reviewer Kit
          </button>
        </div>

        <div className="flex items-center gap-5">
          <button 
            className={`flex items-center gap-3 rounded-full ${activeView === 'login' ? 'bg-orange-600' : 'bg-orange-500'} px-6 py-3 text-[11px] font-black uppercase tracking-widest text-white hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20`}
            onClick={() => setView('login')}
          >
            <User size={16} />
            Login
          </button>
          <button 
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:bg-slate-800 transition-all"
            onClick={() => setView('app')}
          >
            Launch App
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
