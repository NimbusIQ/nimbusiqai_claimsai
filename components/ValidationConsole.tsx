
import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, RefreshCcw, Terminal, AlertTriangle, ArrowUpCircle, Code, Zap } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const ValidationConsole: React.FC = () => {
  const [isValidating, setIsValidating] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [xmlInput, setXmlInput] = useState('');
  const [showInput, setShowInput] = useState(false);
  const gemini = new GeminiService();

  const handleValidate = async () => {
    setIsValidating(true);
    // Use user input if available, else use a simplified mock payload for demonstration
    const payload = xmlInput || `<Xactimate>
      <Project zip="75070" city="McKinney">
        <LineItem code="RFG COMP" desc="Laminated Shingles" qty="28.5" unit="SQ" />
        <LineItem code="RFG UND" desc="Synthetic Underlayment" qty="25.0" unit="SQ" />
      </Project>
    </Xactimate>`;
    
    const data = await gemini.validateXactimate(payload, "75070");
    setResults(data);
    setIsValidating(false);
  };

  return (
    <div className="bg-slate-900 rounded-[3rem] border border-white/10 overflow-hidden shadow-3xl max-w-5xl mx-auto my-12 relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-blue-600 to-orange-500" />
      
      <div className="p-8 border-b border-white/5 bg-slate-950/50 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
            <Terminal size={20} className="text-orange-500" />
          </div>
          <div>
            <h3 className="text-xs font-black font-industrial uppercase tracking-widest text-slate-300">Sovereign Compliance Kernel</h3>
            <div className="flex items-center gap-2 mt-1">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[9px] font-mono text-slate-500 uppercase">McKinney_Node_Active</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowInput(!showInput)}
            className="text-[10px] font-black text-slate-500 hover:text-orange-400 uppercase flex items-center gap-2 transition-colors tracking-widest"
          >
            <Code size={14} /> {showInput ? 'Hide Logic' : 'Edit XML Source'}
          </button>
          <button 
            onClick={handleValidate}
            disabled={isValidating}
            className="flex items-center gap-3 px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all disabled:opacity-50 shadow-xl shadow-orange-500/20"
          >
            {isValidating ? <RefreshCcw className="animate-spin" size={16} /> : <ShieldCheck size={16} />}
            Audit Claim Logic
          </button>
        </div>
      </div>

      <div className="p-12 min-h-[450px] bg-slate-900/40">
        {showInput && (
          <div className="mb-10 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="text-[10px] text-slate-600 uppercase font-black tracking-widest">Raw Source Ingest</span>
              <span className="text-[9px] font-mono text-indigo-400">XML_ESX_SCHEMA_V5</span>
            </div>
            <textarea 
              value={xmlInput}
              onChange={(e) => setXmlInput(e.target.value)}
              placeholder="Paste Xactimate XML here..."
              className="w-full h-48 bg-black border border-white/10 rounded-2xl p-6 text-[11px] font-mono text-orange-400 focus:outline-none focus:border-orange-500/50 shadow-inner"
            />
          </div>
        )}

        {!results && !isValidating && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 italic py-24 text-center">
            <div className="relative mb-8">
              <ShieldCheck size={80} className="opacity-5 text-white" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap size={32} className="opacity-20 animate-pulse text-orange-500" />
              </div>
            </div>
            <p className="text-sm max-w-xs leading-relaxed font-light uppercase tracking-widest">Awaiting raw Xactimate XML or ESX data stream from Sovereign Hub...</p>
            <button 
              onClick={handleValidate}
              className="mt-8 text-[10px] font-black text-orange-500 underline hover:text-orange-400 tracking-[0.2em] uppercase"
            >
              Initialize Demo Audit
            </button>
          </div>
        )}

        {isValidating && (
          <div className="space-y-10 py-10">
            <div className="flex gap-4 items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-orange-500 animate-ping shadow-[0_0_15px_rgba(249,115,22,0.5)]" />
              <span className="text-xs font-mono text-orange-400 tracking-widest uppercase">Invoking Gemini Inference Kernels...</span>
            </div>
            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="h-2 bg-white/5 rounded-full w-full animate-pulse" />
              <div className="h-2 bg-white/5 rounded-full w-5/6 animate-pulse" />
              <div className="h-32 bg-white/5 rounded-3xl w-full animate-pulse border border-white/5" />
            </div>
          </div>
        )}

        {results && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex flex-col lg:flex-row gap-8 mb-12">
              <div className="flex-grow p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-[2rem] flex items-center gap-8 backdrop-blur-sm">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20">
                  <CheckCircle2 className="text-emerald-500" size={32} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] mb-2">Audit Complete • PARITY_SECURED</div>
                  <h4 className="text-3xl font-bold text-white mb-2 font-industrial">Score: {results.complianceScore}%</h4>
                  <p className="text-sm text-slate-400 font-light max-w-xl">{results.summary}</p>
                </div>
              </div>
              <div className="lg:w-72 p-8 bg-orange-500/5 border border-orange-500/20 rounded-[2rem] flex flex-col justify-center text-center backdrop-blur-sm">
                <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-2">Revenue Recovery</span>
                <span className="text-4xl font-bold text-white font-industrial tracking-tight">
                  ${results.discrepancies?.reduce((acc: number, d: any) => acc + (d.estimatedImpact || 0), 0).toLocaleString()}
                </span>
                <div className="mt-4 text-[9px] text-slate-600 font-mono">ESTIMATED_UPLIFT_V4</div>
              </div>
            </div>

            <div className="grid gap-6">
              {results.discrepancies?.map((d: any, i: number) => (
                <div key={i} className="group p-8 bg-slate-950/60 border border-white/5 rounded-[2rem] hover:border-orange-500/40 transition-all hover:bg-slate-950 duration-500">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                        d.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 
                        d.severity === 'WARNING' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                      }`}>
                        {d.severity}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 bg-black/40 px-3 py-1 rounded-full border border-white/5">{d.codeRef}</span>
                    </div>
                    {(d.estimatedImpact || 0) > 0 && (
                      <div className="text-xs font-bold text-emerald-400 flex items-center gap-2 font-mono">
                        <Zap size={14} className="text-orange-500" />
                        +${d.estimatedImpact.toLocaleString()} Value
                      </div>
                    )}
                  </div>
                  <div className="flex gap-6">
                    <div className="shrink-0 mt-1">
                      {d.severity === 'CRITICAL' ? <AlertTriangle className="text-red-500" size={24} /> : <ArrowUpCircle className="text-orange-500" size={24} />}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-200 mb-3 font-industrial uppercase tracking-tight">{d.issue}</h4>
                      <p className="text-sm text-slate-500 mb-8 font-light leading-relaxed">{d.suggestion}</p>
                      <button className="flex items-center gap-3 px-6 py-3 bg-slate-900 hover:bg-orange-500 text-slate-400 hover:text-white border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all group">
                        Apply Sovereign Fix
                        <CheckCircle2 size={14} className="group-hover:scale-125 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ValidationConsole;
