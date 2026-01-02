
import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot, Zap } from 'lucide-react';

const LiveAgentChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Nimbus iQ Sovereign Agent online. How can I assist with your roofing claim?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    setInput('');
    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: "I'm analyzing that request against the current McKinney building code (IRC 2024). One moment." }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="w-96 h-[500px] bg-slate-900 border border-blue-600 rounded-[2rem] shadow-3xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 duration-500">
          <div className="bg-blue-600 p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bot className="text-white" size={24} />
              <div>
                <h4 className="text-white font-bold text-sm uppercase tracking-widest">Nimbus iQ Agent</h4>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] text-blue-100 uppercase font-black">Sovereign Node v5.1</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-orange-300 transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-grow p-6 overflow-y-auto space-y-4 bg-slate-950">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-light leading-relaxed ${
                  m.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-900 text-slate-300 rounded-tl-none border border-white/5'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-900 border-t border-white/5">
            <div className="flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                type="text" 
                placeholder="Ask our agent..." 
                className="flex-grow bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button 
                onClick={handleSend}
                className="bg-blue-600 hover:bg-blue-500 text-white p-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="mt-3 text-center">
              <span className="text-[9px] text-slate-600 uppercase font-black flex items-center justify-center gap-2">
                <Zap size={10} className="text-orange-500" />
                Powered by Gemini 2.5 Pro
              </span>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white p-5 rounded-full shadow-3xl flex items-center gap-4 font-black text-lg group transition-all"
        >
          <div className="relative">
            <MessageSquare size={28} className="relative z-10" />
            <div className="absolute inset-0 bg-white/20 blur-lg rounded-full animate-pulse" />
          </div>
          <span className="pr-2">Live Agent Chat</span>
        </button>
      )}
    </div>
  );
};

export default LiveAgentChat;
