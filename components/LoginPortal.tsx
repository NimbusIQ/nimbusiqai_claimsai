
import React, { useState } from 'react';
import { Zap, Lock, Mail, ArrowRight, ShieldCheck, ChevronRight } from 'lucide-react';

interface LoginPortalProps {
  onLogin: () => void;
}

const LoginPortal: React.FC<LoginPortalProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <main className="min-h-screen bg-[#020617] flex items-center justify-center p-6 pt-24" aria-labelledby="login-title">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
      
      <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
        <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 shadow-3xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-orange-500" aria-hidden="true" />
          
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-orange-500/20" aria-hidden="true">
              <Zap className="text-white" size={32} />
            </div>
            <h2 id="login-title" className="text-3xl font-bold font-industrial uppercase tracking-tight mb-2 text-white">Platform Access</h2>
            <p className="text-slate-500 text-sm font-light">Enter your credentials to access the Sovereign Node.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-1 block">
                Institutional Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} aria-hidden="true" />
                <input 
                  id="email"
                  type="email" 
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@nimbusiq.ai"
                  className="w-full bg-black border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-1 block">
                Access Passphrase
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} aria-hidden="true" />
                <input 
                  id="password"
                  type="password" 
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl shadow-xl shadow-orange-500/20 flex items-center justify-center gap-3 text-xs uppercase tracking-widest outline-none focus-visible:ring-4 focus-visible:ring-orange-300 transition-all"
            >
              Initialize Session
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
             <div className="flex items-center gap-2 text-[10px] text-emerald-500 uppercase font-black tracking-widest" role="status">
               <ShieldCheck size={14} aria-hidden="true" />
               Sovereign Node v5.2 Active
             </div>
             <button type="button" className="text-[10px] text-slate-600 hover:text-orange-500 uppercase font-black tracking-widest outline-none focus-visible:underline transition-colors">
               Forgot Passphrase?
             </button>
          </div>
        </div>
        
        <p className="mt-8 text-center text-slate-600 text-[10px] uppercase font-black tracking-[0.2em] px-10">
          This system is restricted to authorized entities. Every interaction is logged for compliance.
        </p>
      </div>
    </main>
  );
};

export default LoginPortal;
