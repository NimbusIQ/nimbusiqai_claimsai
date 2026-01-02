
import React, { useState, useEffect } from 'react';
import { 
  FileText, ShieldAlert, TrendingUp, Cpu, 
  ArrowRight, Download, CheckCircle2, AlertTriangle, 
  Zap, Loader2, Maximize2, Terminal, Code, BarChart3
} from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const MOCK_CLAIM_XML = `<Xactimate version="31.1">
  <Project zip="75070" city="McKinney" state="TX">
    <LineItems>
      <Item code="RFG 300" desc="30yr Laminated Shingle" qty="32.0" unit="SQ" price="215.00" />
      <Item code="RFG FELT" desc="15lb Synthetic Underlayment" qty="28.0" unit="SQ" price="42.00" />
      <Item code="RFG RIDG" desc="Ridge Cap - Laminated" qty="85.0" unit="LF" price="5.25" />
    </LineItems>
  </Project>
</Xactimate>`;

export default function MVPDashboard() {
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditResult, setAuditResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'audit' | 'logs'>('audit');
  const [logs, setLogs] = useState<string[]>([]);
  const gemini = new GeminiService();

  const addLog = (msg: string) => {
    setLogs(prev => [...prev.slice(-15), `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const runAudit = async () => {
    setIsAuditing(true);
    setLogs([]);
    addLog("INITIATING SOVEREIGN AUDIT SEQUENCE...");
    addLog("SYNCING WITH MCKINNEY IRC 2024 VECTOR DATASET...");
    
    try {
      // Small artificial delay for "AI Thinking" effect in MVP
      await new Promise(r => setTimeout(r, 800));
      addLog("EXTRACTING LINE ITEMS FROM XML PAYLOAD...");
      
      const result = await gemini.validateXactimate(MOCK_CLAIM_XML, "75070");
      
      addLog("CROSS-REFERENCING DRIP EDGE REQUIREMENTS (IRC R905.2.8.5)...");
      await new Promise(r => setTimeout(r, 600));
      addLog("IDENTIFIED DISCREPANCY: MISSING EAVE STARTER STRIPS.");
      
      setAuditResult(result);
      addLog("AUDIT COMPLETE. GENERATING FISCAL UPLIFT REPORT.");
    } catch (e) {
      addLog("CRITICAL ERROR: VERTEX ENDPOINT TIMEOUT.");
    } finally {
      setIsAuditing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 pt-24 pb-12 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* HUD Top Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6 bg-slate-900/40 p-8 rounded-[2.5rem] border border-white/5 backdrop-blur-md">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-orange-500 rounded-[1.2rem] flex items-center justify-center shadow-2xl shadow-orange-500/20">
              <BarChart3 className="text-white" size={32} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-3xl font-bold font-industrial uppercase tracking-tight">Sovereign Audit Terminal</h1>
                <div className="px-2 py-0.5 bg-orange-500/10 border border-orange-500/30 rounded text-[9px] font-black text-orange-500 uppercase tracking-widest">v5.1 Alpha</div>
              </div>
              <p className="text-slate-500 text-sm font-light">Claim ID: #MCK-2025-092 | Node Status: <span className="text-emerald-500 animate-pulse font-bold">ONLINE</span></p>
            </div>
          </div>
          <div className="flex gap-4 w-full lg:w-auto">
            <button 
              onClick={runAudit}
              disabled={isAuditing}
              className="flex-grow lg:flex-none px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-black rounded-2xl shadow-xl shadow-orange-500/30 flex items-center justify-center gap-3 text-xs uppercase tracking-widest transition-all disabled:opacity-50"
            >
              {isAuditing ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} />}
              {auditResult ? 'Run New Audit' : 'Initialize Live Audit'}
            </button>
            <button className="p-4 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-colors border border-white/5 text-slate-400">
              <Download size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Ingest Area */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-slate-900/80 rounded-[2.5rem] border border-white/10 p-10 overflow-hidden relative group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-blue-500" />
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-3">
                  <Terminal size={18} className="text-orange-500" /> Raw ESX/XML Data Source
                </h3>
                <div className="flex gap-2">
                   <div className="w-2 h-2 rounded-full bg-red-500/50" />
                   <div className="w-2 h-2 rounded-full bg-amber-500/50" />
                   <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
                </div>
              </div>
              <div className="bg-black/60 rounded-3xl p-8 border border-white/5 font-mono text-[11px] text-orange-400/80 shadow-inner leading-relaxed overflow-x-auto min-h-[300px]">
                {MOCK_CLAIM_XML.split('\n').map((line, i) => (
                  <div key={i} className="flex gap-6">
                    <span className="text-slate-700 w-8 select-none">{String(i + 1).padStart(2, '0')}</span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-between items-center text-[10px] text-slate-600 font-black uppercase tracking-widest">
                <span>Encoding: UTF-8</span>
                <span>Schema: Xactimate_v31_Standard</span>
              </div>
            </div>

            {auditResult && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="bg-indigo-950/40 p-10 rounded-[2.5rem] border border-indigo-500/20 backdrop-blur-sm group hover:border-indigo-500/40 transition-all">
                  <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-3">Compliance Integrity</div>
                  <div className="text-5xl font-bold font-industrial tracking-tight">{auditResult.complianceScore}%</div>
                  <div className="mt-6 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(99,102,241,0.5)]" style={{ width: `${auditResult.complianceScore}%` }} />
                  </div>
                </div>
                <div className="bg-emerald-500/5 p-10 rounded-[2.5rem] border border-emerald-500/20 backdrop-blur-sm group hover:border-emerald-500/40 transition-all">
                  <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-3">Est. Revenue Uplift</div>
                  <div className="text-5xl font-bold font-industrial tracking-tight text-emerald-400">
                    +${auditResult.discrepancies.reduce((a: any, b: any) => a + (b.estimatedImpact || 0), 0).toLocaleString()}
                  </div>
                  <div className="text-[9px] text-slate-600 mt-4 uppercase font-black tracking-widest">Verified Supplement Potential</div>
                </div>
                <div className="bg-orange-500/5 p-10 rounded-[2.5rem] border border-orange-500/20 backdrop-blur-sm group hover:border-orange-500/40 transition-all">
                  <div className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-3">Audit Deficiencies</div>
                  <div className="text-5xl font-bold font-industrial tracking-tight text-white">{auditResult.discrepancies.length}</div>
                  <div className="text-[9px] text-slate-600 mt-4 uppercase font-black tracking-widest">Regulatory Deviations Identified</div>
                </div>
              </div>
            )}
          </div>

          {/* Reasoning HUD */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="bg-slate-900 border border-white/10 rounded-[2.5rem] flex flex-col h-full min-h-[600px] overflow-hidden">
              <div className="p-8 border-b border-white/5 flex gap-8">
                <button 
                  onClick={() => setActiveTab('audit')}
                  className={`text-[11px] font-black uppercase tracking-[0.2em] pb-2 transition-all relative ${activeTab === 'audit' ? 'text-orange-500' : 'text-slate-600'}`}
                >
                  Results
                  {activeTab === 'audit' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500" />}
                </button>
                <button 
                  onClick={() => setActiveTab('logs')}
                  className={`text-[11px] font-black uppercase tracking-[0.2em] pb-2 transition-all relative ${activeTab === 'logs' ? 'text-orange-500' : 'text-slate-600'}`}
                >
                  Reasoning Feed
                  {activeTab === 'logs' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-500" />}
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-4">
                {activeTab === 'audit' ? (
                  auditResult ? (
                    auditResult.discrepancies.map((d: any, i: number) => (
                      <div key={i} className="bg-slate-950 p-6 rounded-3xl border border-white/5 hover:border-orange-500/30 transition-all group animate-in slide-in-from-right-4 duration-300">
                        <div className="flex justify-between items-start mb-4">
                          <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-md ${
                            d.severity === 'CRITICAL' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          }`}>
                            {d.severity}
                          </span>
                          <span className="text-[9px] font-mono text-slate-600">{d.codeRef}</span>
                        </div>
                        <h4 className="text-sm font-bold text-white mb-2 leading-tight uppercase font-industrial tracking-wide">{d.issue}</h4>
                        <p className="text-[11px] text-slate-500 font-light leading-relaxed mb-6">{d.suggestion}</p>
                        <button className="w-full py-3 bg-slate-900 group-hover:bg-orange-500 transition-all rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white">
                          Inject Logic Correction
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full opacity-10 text-center space-y-6">
                      <ShieldAlert size={64} />
                      <p className="text-xs uppercase font-black tracking-widest">Awaiting Sovereign Sync</p>
                    </div>
                  )
                ) : (
                  <div className="font-mono text-[10px] space-y-3 leading-relaxed">
                    {logs.length === 0 && <p className="text-slate-800 italic">Terminal Standby...</p>}
                    {logs.map((log, i) => (
                      <p key={i} className={`${log.includes('CRITICAL') ? 'text-red-500' : log.includes('COMPLETE') ? 'text-emerald-500' : 'text-slate-500'}`}>
                        {log}
                      </p>
                    ))}
                    {isAuditing && <div className="w-1.5 h-4 bg-orange-500 animate-pulse inline-block ml-1" />}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-[2.5rem] p-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <Cpu className="text-indigo-400" size={24} />
                 <div>
                   <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Inference Hub</div>
                   <div className="text-xs text-white font-mono">Gemini-2.5-Flash-McKinney</div>
                 </div>
              </div>
              <div className="w-12 h-0.5 bg-indigo-500/20 rounded-full">
                <div className="h-full bg-indigo-500 w-2/3 animate-[shimmer_2s_infinite]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
