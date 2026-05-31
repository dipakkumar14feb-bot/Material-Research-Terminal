import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, Sparkles, Brain, Quote, FileSearch, Globe, ExternalLink } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { ResearchPaper, GroundingMetadata } from "../types";

interface ResearchAssistantProps {
  papers: ResearchPaper[];
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  groundingMetadata?: GroundingMetadata;
}

export const ResearchAssistant: React.FC<ResearchAssistantProps> = ({ papers }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Neural Research Core initialized. Local knowledge graph synchronized. Inquire about stoichiometric relationships, thermo-mechanical transitions, or documented experimental heuristics." }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMessage, 
          papers: papers 
        })
      });

      const data = await response.json();
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.reply || "I'm sorry, I couldn't process that response.",
        groundingMetadata: data.groundingMetadata
      }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Offline Neural error. Memory access failure. (Connection issues)" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-lg shadow-2xl flex flex-col h-[700px] overflow-hidden">
      <div className="p-6 border-b border-[#1A1A1A] bg-[#0D0D0D] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Brain size={20} className="text-purple-500" />
          <h2 className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[#888] text-glow">Research Assistant AI</h2>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[#050505]">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-sm bg-purple-900/40 border border-purple-500/30 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-purple-400" />
              </div>
            )}
            <div className={`p-4 rounded-lg max-w-[85%] font-mono text-[11px] leading-relaxed relative ${
              msg.role === 'user' 
                ? 'bg-blue-900/10 border border-blue-500/20 text-white' 
                : 'bg-[#111] border border-[#1A1A1A] text-[#AAA]'
            }`}>
              {msg.role === 'assistant' && <Quote className="absolute -top-2 -left-2 text-purple-500/20" size={24} />}
              <div className="prose prose-invert prose-xs">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>

              {msg.groundingMetadata?.groundingChunks && msg.groundingMetadata.groundingChunks.length > 0 && (
                <div className="mt-4 pt-3 border-t border-[#1A1A1A]">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Globe size={10} className="text-purple-400" />
                    <span className="text-[8px] font-bold uppercase tracking-widest text-[#444]">External Research Grounding</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {msg.groundingMetadata.groundingChunks.map((chunk, idx) => chunk.web && (
                      <a 
                        key={idx} 
                        href={chunk.web.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-1.5 py-0.5 bg-[#050505] border border-[#1A1A1A] rounded text-[8px] text-purple-400 hover:border-purple-500/40 transition-colors truncate max-w-[200px]"
                      >
                        <ExternalLink size={8} />
                        {chunk.web.title || "Research Link"}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {msg.role === 'user' && (
              <div className="w-8 h-8 rounded-sm bg-blue-900/40 border border-blue-500/30 flex items-center justify-center shrink-0">
                <User size={16} className="text-blue-400" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4">
             <div className="w-8 h-8 rounded-sm bg-purple-900/40 border border-purple-500/30 flex items-center justify-center shrink-0 animate-pulse">
                <Bot size={16} className="text-purple-400" />
              </div>
              <div className="bg-[#111] border border-[#1A1A1A] p-4 rounded-lg flex gap-2 items-center">
                <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-[#0A0A0A] border-t border-[#1A1A1A]">
        <div className="relative flex items-center">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="QUERY NEURAL KNOWLEDGE GRAPH..."
            className="w-full bg-[#050505] border border-[#1A1A1A] rounded py-3 pl-4 pr-12 text-xs font-mono focus:outline-none focus:border-purple-500/50"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 text-purple-500 hover:text-purple-400 disabled:opacity-30"
          >
            <Send size={16} />
          </button>
        </div>
        <div className="mt-2 flex items-center gap-3">
            <span className="text-[8px] text-[#333] font-bold uppercase tracking-widest flex items-center gap-1">
                <FileSearch size={10} /> Semantic Search: Enabled
            </span>
            <span className="text-[8px] text-[#333] font-bold uppercase tracking-widest flex items-center gap-1">
                <Sparkles size={10} /> RAG Context: Full
            </span>
        </div>
      </div>
    </div>
  );
};
