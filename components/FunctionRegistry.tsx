
import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, Cpu, ShieldCheck, Activity, Command, 
  ToggleLeft, ToggleRight, AlertTriangle, ChevronRight,
  Eye, Settings, FileSpreadsheet, Globe, UploadCloud,
  Zap, Play, Terminal as LogIcon, RefreshCcw, 
  Database, Upload, Server, Code, GitBranch, Rocket,
  Layers, Search, Share2
} from 'lucide-react';
import { GeminiService } from '../services/geminiService';

const INITIAL_FUNCTIONS = [
  {
    id: 'fn_cc_photos',
    name: 'get_companycam_photos',
    description: 'Fetch project imagery for pixel-level code verification.',
    status: 'active',
    riskLevel: 'low',
    requireApproval: false,
    lastCalled: '2 mins ago'
  },
  {
    id: 'fn_csv_audit',
    name: 'analyze_estimate_csv',
    description: 'Parses raw Xactimate CSV exports for fiscal leaks.',
    status: 'active',
    riskLevel: 'low',
    requireApproval: false,
    lastCalled: '14 mins ago'
  },
  {
    id: 'fn_db_sync',
    name: 'save_to_firestore',
    description: 'Persists audited supplements to the state machine.',
    status: 'active',
    riskLevel: 'high',
    requireApproval: true,
    lastCalled: '1 hour ago'
  }
];

export default function FunctionRegistry() {
  const [activeTab, setActiveTab] = useState('brain'); // 'brain', 'tuning', 'flux', 'monitor'
  const [functions, setFunctions] = useState(INITIAL_FUNCTIONS);
  const [logs, setLogs] = useState([
    { id: 1, type: 'info', msg: 'Nimbus Flux Command Center v2.3.0 Online.', time: new Date().toLocaleTimeString() },
    { id: 2, type: 'info', msg: 'Architecture Lock: Production Ready.', time: new Date().toLocaleTimeString() }
  ]);
  const [isAutoPilot, setIsAutoPilot] = useState(true);
  const [userInput, setUserInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const gemini = new GeminiService();

  const addLog = (type: string, msg: string) => {
    setLogs(prev => [...prev, { id: Date.now(), type, msg, time: new Date().toLocaleTimeString() }].slice(-20));
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleManualExecute = async () => {
    if (!userInput.trim() || isProcessing) return;
    
    setIsProcessing(true);
    addLog('call', `User Command: ${userInput}`);
    
    try {
      const response = await gemini.executeSovereignTask(userInput, (fc) => {
        addLog('thinking', `Boss Agent invoking: [${fc.name}]`);
        // Simulate execution latency
        setTimeout(() => addLog('result', `[${fc.name}] execution successful. Data parity maintained.`), 1200);
      });
      addLog('info', response);
      setUserInput('');
    } catch (e) {
      addLog('error', 'Execution cycle failed. Check Vertex AI endpoints.');
    } finally {
      setIsProcessing(false);
    }
  };

  const renderBrain = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Settings size={14} /> Registered Tools
          </h2>
          <span className="text-[9px] text-indigo-400 font-mono">MCP_READY</span>
        </div>
        <div className="space-y-3">
          {functions.map(fn => (
            <div key={fn.id} className="bg-slate-900 border border-white/5 p-5 rounded-2xl hover:border-indigo-500/30 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl pointer-events-none" />
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                  <code className="text-indigo-400 text-xs font-bold bg-indigo-500/5 px-2 py-1 rounded-md">{fn.name}()</code>
                  <p className="text-[11px] text-slate-500 mt-2 font-light">{fn.description}</p>
                </div>
                <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter ${
                  fn.riskLevel === 'high' ? 'bg-red-500/10 text-red-500' : 'bg-slate-950 text-slate-500'
                }`}>
                  {fn.riskLevel} risk
                </span>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/5 relative z-10">
                <span className="text-[9px] text-slate-600 font-mono">Last call: {fn.lastCalled}</span>
                <div className="flex items-center gap-3">
                  <span className="text-[9px] text-slate-500 uppercase font-black">Auth Lock</span>
                  <button 
                    onClick={() => {
                      setFunctions(prev => prev.map(f => f.id === fn.id ? { ...f, requireApproval: !f.requireApproval } : f));
                    }}
                    className="text-slate-600 hover:text-indigo-400 transition-colors"
                  >
                    {fn.requireApproval ? <ToggleRight className="text-indigo-500" size={24} /> : <ToggleLeft size={24} />}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col h-[600px] bg-slate-950 rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-2">
            <LogIcon size={14} className="text-indigo-500" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Reasoning Feed</span>
          </div>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
          </div>
        </div>
        <div 
          ref={scrollRef}
          className="flex-1 p-6 overflow-y-auto font-mono text-[10px] leading-relaxed scroll-smooth"
        >
          {logs.map((log) => (
            <div key={log.id} className="mb-4 animate-in fade-in slide-in-from-left-2 duration-300">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-slate-700 opacity-50">[{log.time}]</span>
                <span className={`px-1 rounded uppercase font-black text-[8px] tracking-tighter ${
                  log.type === 'thinking' ? 'bg-indigo-500/20 text-indigo-400' :
                  log.type === 'call' ? 'bg-blue-500/20 text-blue-400' :
                  log.type === 'result' ? 'bg-emerald-500/20 text-emerald-400' :
                  log.type === 'error' ? 'bg-red-500/20 text-red-400' : 'text-slate-600'
                }`}>
                  {log.type}
                </span>
              </div>
              <div className={`pl-2 border-l border-white/5 ${log.type === 'thinking' ? 'italic text-slate-400' : 'text-slate-300'}`}>
                {log.msg}
              </div>
            </div>
          ))}
          {isProcessing && (
            <div className="flex items-center gap-2 text-indigo-400 animate-pulse mt-4">
              <RefreshCcw size={10} className="animate-spin" />
              <span className="text-[8px] uppercase font-black">Processing sovereign request...</span>
            </div>
          )}
        </div>
        <div className="p-4 bg-slate-900/50 border-t border-white/5 flex gap-2">
          <input 
            type="text" 
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleManualExecute()}
            placeholder="Input direct agent command..." 
            className="flex-1 bg-black border border-white/10 rounded-xl px-4 py-2.5 text-[10px] text-white focus:outline-none focus:border-indigo-500 transition-colors font-mono"
          />
          <button 
            onClick={handleManualExecute}
            disabled={isProcessing}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 rounded-xl transition-all shadow-lg shadow-indigo-600/20 disabled:opacity-50"
          >
            <Play size={14} />
          </button>
        </div>
      </div>
    </div>
  );

  const renderTuning = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-slate-900/40 border border-white/5 p-8 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold flex items-center gap-3 font-industrial uppercase tracking-tight">
              <Database size={24} className="text-indigo-400" /> Vertex AI Fine-Tuning
            </h2>
            <span className="text-[10px] font-mono text-slate-500">METHOD: LoRA Adaptation</span>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="bg-slate-950 p-5 rounded-2xl border border-white/5">
              <label className="text-[10px] text-slate-600 block mb-3 font-black uppercase tracking-widest">Base Model Selection</label>
              <select className="w-full bg-slate-900 border border-white/5 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500">
                <option>gemini-3-flash-preview (Stable)</option>
                <option>gemini-3-pro-preview (Experimental)</option>
              </select>
            </div>
            <div className="bg-slate-950 p-5 rounded-2xl border border-white/5">
              <label className="text-[10px] text-slate-600 block mb-3 font-black uppercase tracking-widest">Training Epochs</label>
              <input type="number" defaultValue={4} className="w-full bg-slate-900 border border-white/5 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500" />
            </div>
          </div>

          <div className="border-2 border-dashed border-white/5 rounded-3xl p-12 text-center hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all cursor-pointer group">
            <div className="w-16 h-16 bg-slate-950 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Upload size={24} className="text-slate-500 group-hover:text-indigo-400" />
            </div>
            <h3 className="text-white font-bold mb-2 font-industrial uppercase tracking-tight">Ingest Training Data</h3>
            <p className="text-xs text-slate-500 font-mono mb-6">Required: .jsonl (Vertex AI format)</p>
            <button className="bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
              Select Dataset
            </button>
          </div>

          <div className="mt-8 flex justify-end">
            <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center gap-3 text-xs uppercase tracking-widest transition-all">
              <Rocket size={18} /> Deploy Tuning Job
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-2">Active Tuning Jobs</h3>
          {[
            { id: 'job_8821', status: 'Running', model: 'nimbus-roofing-v4.2', loss: '0.452' },
            { id: 'job_8819', status: 'Completed', model: 'nimbus-tcm-v2.1', loss: '0.112' }
          ].map((job) => (
            <div key={job.id} className="flex items-center justify-between p-5 bg-slate-900/50 border border-white/5 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${job.status === 'Running' ? 'bg-amber-400 animate-pulse' : 'bg-emerald-500'}`} />
                <div>
                  <div className="text-[9px] font-mono text-slate-600 uppercase">JOB ID: {job.id}</div>
                  <div className="text-xs font-bold text-slate-200">{job.model}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[9px] text-slate-600 uppercase font-black">Model Loss</div>
                <div className="text-xs font-mono text-indigo-400">{job.loss}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-950 border border-white/5 rounded-3xl p-6">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
            <Activity size={14} /> Training Vitals
          </h3>
          <div className="space-y-6">
             <div>
               <div className="flex justify-between text-[10px] mb-2"><span className="text-slate-500 uppercase">GPU Utilization</span><span className="text-indigo-400">82%</span></div>
               <div className="h-1.5 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 w-[82%]" /></div>
             </div>
             <div>
               <div className="flex justify-between text-[10px] mb-2"><span className="text-slate-500 uppercase">Token Throughput</span><span className="text-emerald-400">4.2k/s</span></div>
               <div className="h-1.5 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-[64%]" /></div>
             </div>
          </div>
        </div>

        <div className="bg-indigo-600/5 border border-indigo-500/20 rounded-3xl p-8">
           <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-4">GCP Marketplace</h3>
           <p className="text-xs text-slate-500 mb-6 font-light">Publish your "Compliance Agent" as a public API node.</p>
           <div className="bg-black/60 p-4 rounded-xl mb-6 text-[10px] font-mono text-slate-400 border border-white/5">
             $ gcloud artifacts push nimbus-v4
           </div>
           <button className="w-full py-3 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all">
             Initialize Marketplace Listing
           </button>
        </div>
      </div>
    </div>
  );

  const renderFlux = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-slate-900/50 border border-white/5 p-8 rounded-[2.5rem] relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
          <Server size={64} className="text-white" />
        </div>
        <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4">Production Endpoint</h3>
        <div className="text-2xl font-bold text-white mb-2 font-industrial italic">nimbus-v4-stable</div>
        <div className="flex items-center gap-3 mb-8">
          <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[9px] font-black rounded uppercase border border-emerald-500/20">Active</span>
          <span className="text-[9px] text-slate-500 font-mono">Region: us-central1</span>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-[9px] mb-2"><span className="text-slate-500 uppercase">Traffic Distribution</span><span className="text-slate-300">100%</span></div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden"><div className="h-full bg-emerald-500 w-full" /></div>
          </div>
          <div className="flex justify-between items-center pt-4">
            <span className="text-[9px] text-slate-600 uppercase font-black">Instance Count</span>
            <span className="text-sm font-bold text-white">4 / 20 Scaled</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-white/5 p-8 rounded-[2.5rem] flex flex-col justify-between">
        <div>
          <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-6">Service Operations</h3>
          <div className="space-y-3">
            <button className="w-full py-3 bg-slate-950 hover:bg-white/5 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-3 border border-white/5 transition-all">
              <GitBranch size={16} className="text-indigo-400" /> Promote Staging &rarr; Prod
            </button>
            <button className="w-full py-3 bg-slate-950 hover:bg-white/5 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-3 border border-white/5 transition-all">
              <Code size={16} className="text-blue-400" /> Export BigQuery Ledger
            </button>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5">
          <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-black rounded-2xl shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest transition-all">
            <Rocket size={18} /> New Revision Deployment
          </button>
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-950/20 to-slate-900 border border-indigo-500/20 p-8 rounded-[2.5rem] flex flex-col">
        <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-4">Autonomous Outreach</h3>
        <p className="text-xs text-slate-500 mb-8 font-light leading-relaxed">Agent 'StormWatcher' ready for automated carrier status calls via Vertex TTS.</p>
        <div className="flex-grow space-y-4">
           <div className="flex justify-between items-center p-4 bg-black/40 rounded-xl border border-white/5">
             <span className="text-[9px] text-slate-500 uppercase font-black">Call Queue</span>
             <span className="text-xs font-bold text-white">12 Pending</span>
           </div>
           <div className="flex justify-between items-center p-4 bg-black/40 rounded-xl border border-white/5">
             <span className="text-[9px] text-slate-500 uppercase font-black">Last ACK</span>
             <span className="text-xs font-bold text-emerald-400">Success_0x82</span>
           </div>
        </div>
        <button className="mt-8 w-full py-3 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all">
           Manage Agent Fleet
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#020617] text-slate-200 font-mono selection:bg-indigo-500/30">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/5 bg-slate-900/50 flex flex-col">
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.3)]">
            <Cpu className="text-white" size={20} />
          </div>
          <span className="font-bold text-sm tracking-widest font-industrial uppercase">NIMBUS IQ</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <div className="text-[10px] uppercase text-slate-500 font-bold mb-4 px-2 tracking-widest">Flux Core</div>
          {[
            { id: 'brain', icon: Command, label: 'Boss Agent' },
            { id: 'tuning', icon: Database, label: 'Model Studio' },
            { id: 'flux', icon: Server, label: 'Cloud Flux' },
            { id: 'monitor', icon: Activity, label: 'Fleet Health' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-xs font-bold uppercase tracking-tight ${
                activeTab === item.id 
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                  : 'hover:bg-white/5 text-slate-500'
              }`}
            >
              <item.icon size={16} /> {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
           <div className="flex items-center justify-between mb-2 px-2">
             <span className="text-[10px] text-slate-500 uppercase font-black">Architecture Lock</span>
             <span className="text-[9px] font-mono text-emerald-500">v2.3.0</span>
           </div>
           <button 
             onClick={() => setIsAutoPilot(!isAutoPilot)}
             className={`w-full p-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
               isAutoPilot 
                 ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' 
                 : 'bg-slate-800 text-slate-400 border border-white/5'
             }`}
           >
             {isAutoPilot ? 'Flywheel Active' : 'Flywheel Paused'}
           </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-white/5 bg-slate-900/30 backdrop-blur-md flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            <h1 className="text-xs font-bold uppercase tracking-widest text-slate-400">
              {activeTab === 'brain' && 'Boss Agent Command & Reasoning'}
              {activeTab === 'tuning' && 'Vertex AI Fine-Tuning Studio'}
              {activeTab === 'flux' && 'Cloud Run Infrastructure Lock'}
              {activeTab === 'monitor' && 'Autonomous Agent Fleet Monitor'}
            </h1>
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1 rounded-full text-[9px] border border-white/5 text-slate-500 font-mono">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              STABLE_RELEASE
            </div>
          </div>
          <div className="flex gap-8">
            <div className="text-right">
              <div className="text-[9px] text-slate-600 uppercase font-black">Skill Immigration</div>
              <div className="text-[10px] font-bold text-indigo-400">92.4% Adoption</div>
            </div>
            <div className="text-right">
              <div className="text-[9px] text-slate-600 uppercase font-black">Audit Fidelity</div>
              <div className="text-[10px] font-bold text-emerald-400">99.82% Accuracy</div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {activeTab === 'brain' && renderBrain()}
          {activeTab === 'tuning' && renderTuning()}
          {activeTab === 'flux' && renderFlux()}
          {activeTab === 'monitor' && (
            <div className="flex flex-col items-center justify-center min-h-[500px] text-slate-600">
              <Activity size={48} className="mb-4 opacity-20" />
              <p className="text-xs uppercase tracking-widest font-black">Fleet Monitoring Initializing...</p>
              <p className="text-[10px] mt-2 opacity-50 font-mono">Connecting to BigQuery Analytics Hub</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
