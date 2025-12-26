
import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, RefreshCcw, Terminal, AlertTriangle, ArrowUpCircle } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const ValidationConsole: React.FC = () => {
  const [isValidating, setIsValidating] = useState(false);
  const [results, setResults] = useState<any>(null);
  const gemini = new GeminiService();

  const handleValidate = async () => {
    setIsValidating(true);
    // Simulate Xactimate XML payload
    const mockXml = `<Xactimate>
      <Project zip="75070" city="McKinney">
        <LineItem code="RFG COMP" desc="Laminated Shingles" qty="28.5" unit="SQ" />
        <LineItem code="RFG UND" desc="Synthetic Underlayment" qty="25.0" unit="SQ" />
      </Project>
    </Xactimate>`;
    
    const data = await gemini.validateXactimate(mockXml, "75070");
    setResults(data);
    setIsValidating(false);
  };

  return (
    <div className="bg-slate-900 rounded-[2.5rem] border border-white/10 overflow-hidden shadow-3xl max-w-5xl mx-auto my-12">
      <div className="p-6 border-b border-white/5 bg-slate-950/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal size={18} className="text-indigo-500" />
          <h3 className="text-sm font-bold font-industrial uppercase tracking-widest text-slate-300">Compliance Kernel v4.2</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-[10px] text-slate-500 font-mono">
            PAYLOAD_STATUS: <span className="text-emerald-500">READY</span>
          </div>
          <button 
            onClick={handleValidate}
            disabled={isValidating}
            className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50 shadow-lg shadow-indigo-600/20"
          >
            {isValidating ? <RefreshCcw className="animate-spin" size={14} /> : <ShieldCheck size={14} />}
            Audit Xactimate XML
          </button>
        </div>
      </div>

      <div className="p-10 min-h-[400px]">
        {!results && !isValidating && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 italic py-20 text-center">
            <div className="relative mb-6">
              <ShieldCheck size={64} className="opacity-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Terminal size={24} className="opacity-20 animate-pulse" />
              </div>
            </div>
            <p className="text-sm max-w-xs leading-relaxed">Awaiting raw Xactimate XML or ESX data stream from McKinney Hub...</p>
          </div>
        )}

        {isValidating && (
          <div className="space-y-6">
            <div className="flex gap-4 items-center">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
              <span className="text-xs font-mono text-slate-400">Parsing Xactimate Line Items...</span>
            </div>
            <div className="space-y-4">
              <div className="h-4 bg-white/5 rounded-full w-3/4 animate-pulse" />
              <div className="h-4 bg-white/5 rounded-full w-1/2 animate-pulse" />
              <div className="h-20 bg-white/5 rounded-2xl w-full animate-pulse" />
            </div>
          </div>
        )}

        {results && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col lg:flex-row gap-8 mb-10">
              <div className="flex-grow p-6 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="text-emerald-500" size={24} />
                </div>
                <div>
                  <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">Audit Status: Complete</div>
                  <h4 className="text-lg font-bold text-white mb-1">Compliance Score: {results.complianceScore}%</h4>
                  <p className="text-xs text-slate-400">{results.summary}</p>
                </div>
              </div>
              <div className="lg:w-64 p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl flex flex-col justify-center text-center">
                <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Revenue Recovery</span>
                <span className="text-2xl font-bold text-white font-industrial">
                  ${results.discrepancies?.reduce((acc: number, d: any) => acc + (d.estimatedImpact || 0), 0).toLocaleString()}
                </span>
              </div>
            </div>

            <div className="grid gap-4">
              {results.discrepancies?.map((d: any, i: number) => (
                <div key={i} className="group p-6 bg-slate-950 border border-white/5 rounded-2xl hover:border-indigo-500/30 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-black tracking-widest uppercase ${
                        d.severity === 'CRITICAL' ? 'bg-red-500/20 text-red-500' : 
                        d.severity === 'WARNING' ? 'bg-amber-500/20 text-amber-500' : 'bg-blue-500/20 text-blue-500'
                      }`}>
                        {d.severity}
                      </span>
                      <span className="text-[10px] font-mono text-slate-600 bg-slate-900 px-2 py-0.5 rounded">{d.codeRef}</span>
                    </div>
                    {d.estimatedImpact > 0 && (
                      <div className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                        +${d.estimatedImpact.toLocaleString()} Value
                      </div>
                    )}
                  </div>
                  <div className="flex gap-4">
                    <div className="shrink-0 mt-1">
                      {d.severity === 'CRITICAL' ? <AlertTriangle className="text-red-500" size={18} /> : <ArrowUpCircle className="text-indigo-400" size={18} />}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-200 mb-2">{d.issue}</h4>
                      <p className="text-xs text-slate-500 mb-6 font-light leading-relaxed">{d.suggestion}</p>
                      <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-lg text-[10px] font-bold text-indigo-400 hover:text-white transition-all">
                        GENERATE SUPPLEMENT CODE <CheckCircle2 size={12} />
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
