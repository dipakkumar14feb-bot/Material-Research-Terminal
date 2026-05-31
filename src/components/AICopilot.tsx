import React, { useState, useEffect, useRef } from "react";
import { Bot, Send, Loader2, Zap, Database, Cpu, BrainCircuit, Activity } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { MaterialComposition, PredictedProperties, GroundingMetadata } from "../types";
import { cn } from "../lib/utils";
import { ExternalLink, Globe } from "lucide-react";

interface AICopilotProps {
  currentComposition: MaterialComposition;
  properties: PredictedProperties | null;
  onCompositionChange?: (comp: MaterialComposition) => void;
}

interface InsightData {
  papers: { title: string; year: number; relevance: string }[];
  standards: { code: string; description: string }[];
  criticalAlert: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  compositionMatch?: MaterialComposition | null;
  groundingMetadata?: GroundingMetadata;
}

export const AICopilot: React.FC<AICopilotProps> = ({ currentComposition, properties, onCompositionChange }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "### Analytical System Online\nEstablished connection with the materials research database. Stoichiometric datasets and multi-physics models are synchronized." 
    }
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [insights, setInsights] = useState<InsightData | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Proactive Insights Synchronization
  useEffect(() => {
    const syncInsights = async () => {
      if (Object.keys(currentComposition).length === 0) return;
      
      setIsSyncing(true);
      try {
        const response = await fetch('/api/insights', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            context: { composition: currentComposition, properties } 
          })
        });
        const data = await response.json();
        setInsights(data);
      } catch (error) {
        console.error("Proactive Sync Error:", error);
      } finally {
        setIsSyncing(false);
      }
    };

    const timer = setTimeout(syncInsights, 1500); // Debounce
    return () => clearTimeout(timer);
  }, [currentComposition, properties]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isProcessing]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage = input;
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsProcessing(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          context: {
            composition: currentComposition,
            properties: properties
          }
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.reply || data.error || "Uplink failure");
      }

      // Try to parse out a composition from the response
      let compositionMatch: MaterialComposition | null = null;
      // Search for JSON blocks first, then fallback to general regex
      const jsonBlockRegex = /```json\n([\s\S]*?)\n```/;
      const fallbackRegex = /\{[\s\S]*?"elements"[\s\S]*?\}/;
      
      const blockMatch = data.reply.match(jsonBlockRegex);
      const match = blockMatch ? blockMatch[1] : data.reply.match(fallbackRegex)?.[0];

      if (match) {
        try {
          const cleanJson = match.replace(/```json/g, '').replace(/```/g, '').trim();
          const parsed = JSON.parse(cleanJson);
          if (parsed && Array.isArray(parsed.elements)) {
            compositionMatch = {
              id: `AI-${Math.random().toString(36).substring(7)}`,
              name: parsed.name || "AI Suggested Design",
              elements: parsed.elements,
              analysis: parsed.analysis
            };
          }
        } catch (e) {
          console.error("Failed to parse composition from AI response", e);
        }
      }

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: data.reply, 
        compositionMatch,
        groundingMetadata: data.groundingMetadata
      }]);
    } catch (error: any) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `### System Connectivity Error\n${error.message || "The research uplink is currently obstructed."}` 
      }]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[var(--bg-secondary)] border-l border-[var(--border-color)] font-mono text-xs overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[var(--border-color)] bg-[var(--bg-primary)] flex items-center justify-between">
        <div className="flex items-center gap-2">
           <Zap size={14} className={cn("text-blue-400", isSyncing ? "animate-ping" : "animate-pulse")} />
           <span className="font-bold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
             Analytical Engine
           </span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 border rounded-full transition-colors bg-blue-500/10 border-blue-500/20 text-blue-400">
          <div className="w-1 h-1 rounded-full animate-ping bg-blue-500" />
          <span className="text-[8px] font-bold uppercase tracking-widest">{isSyncing ? "Syncing..." : "Online"}</span>
        </div>
      </div>

      {/* Proactive Insights / Knowledge Uplink */}
      {insights && (
        <div className="border-b border-[var(--border-color)] bg-blue-500/5 p-4 space-y-3">
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-2">
                <BrainCircuit size={12} className="text-blue-400" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-primary)]">Knowledge Uplink</span>
             </div>
             {isSyncing && <Loader2 size={10} className="animate-spin text-blue-400" />}
          </div>

          {insights.criticalAlert && (
            <div className="p-2 bg-red-500/10 border border-red-500/20 rounded flex gap-2 items-start">
               <Zap size={10} className="text-red-400 shrink-0 mt-0.5" />
               <p className="text-[9px] text-red-300 font-bold leading-tight uppercase tabular-nums">
                 CRITICAL: {insights.criticalAlert}
               </p>
            </div>
          )}

          <div className="space-y-2">
            <div className="text-[8px] uppercase font-bold text-[var(--text-muted)] tracking-[0.2em]">Contextual Literature</div>
            <div className="grid gap-1.5">
              {insights.papers?.map((paper, idx) => (
                <div key={idx} className="group cursor-help relative">
                  <div className="flex items-center gap-2 text-[9px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    <Database size={8} className="text-blue-500/50" />
                    <span className="truncate">{paper.title} ({paper.year})</span>
                  </div>
                  <div className="absolute left-0 bottom-full mb-1 hidden group-hover:block w-48 bg-[var(--bg-primary)] border border-[var(--border-color)] p-2 rounded shadow-xl z-50 text-[8px] leading-snug">
                     {paper.relevance}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <div className="text-[8px] uppercase font-bold text-[var(--text-muted)] tracking-[0.2em]">Industrial Standards</div>
            <div className="flex flex-wrap gap-1">
              {insights.standards?.map((std, idx) => (
                <div key={idx} className="px-1.5 py-0.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-[8px] font-mono text-blue-400 font-bold uppercase" title={std.description}>
                  {std.code}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[var(--bg-tertiary)]/10"
      >
        {messages.map((msg, i) => (
          <div key={i} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "")}>
            <div className={cn(
              "w-6 h-6 rounded-sm flex items-center justify-center shrink-0 border",
              msg.role === 'assistant' ? "bg-[var(--accent-primary)]/10 border-[var(--accent-primary)]/30 text-[var(--accent-primary)]" : "bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-muted)]"
            )}>
              {msg.role === 'assistant' ? <Bot size={12} /> : <div className="text-[8px] font-bold">USR</div>}
            </div>
            <div className={cn(
              "p-3 rounded-sm max-w-[85%] relative border",
              msg.role === 'user' ? "bg-[var(--bg-primary)] border-[var(--border-hover)]" : "bg-[var(--bg-secondary)] border-[var(--border-color)]"
            )}>
              <div className="prose prose-invert prose-xs leading-relaxed text-[var(--text-primary)]">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>

              {msg.groundingMetadata?.groundingChunks && msg.groundingMetadata.groundingChunks.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[var(--border-color)]">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Globe size={10} className="text-blue-400" />
                    <span className="text-[8px] font-bold uppercase tracking-widest text-[#555]">Research Sources</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {msg.groundingMetadata.groundingChunks.map((chunk, idx) => chunk.web && (
                      <a 
                        key={idx} 
                        href={chunk.web.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-1.5 py-0.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-[8px] text-blue-400 hover:border-blue-500/40 transition-colors truncate max-w-[150px]"
                      >
                        <ExternalLink size={8} />
                        {chunk.web.title || "External Source"}
                      </a>
                    ))}
                  </div>
                </div>
              )}

               {msg.compositionMatch && onCompositionChange && (
                <div className="mt-3 pt-3 border-t border-[var(--border-color)] space-y-3">
                   <div className="flex flex-col gap-2">
                     <span className="text-[9px] uppercase font-bold text-blue-400 tracking-widest flex items-center gap-2">
                       <Zap size={10} /> Proposed Specification: {msg.compositionMatch.name}
                     </span>
                     <div className="flex flex-wrap gap-1.5">
                       {msg.compositionMatch.elements.map((el, idx) => (
                         <div key={idx} className="px-2 py-0.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-sm text-[8px] font-bold">
                            <span className="text-[var(--text-muted)]">{el.symbol}</span>
                            <span className="ml-1 text-[var(--accent-primary)]">{el.percentage.toFixed(1)}%</span>
                         </div>
                       ))}
                     </div>
                     
                     {msg.compositionMatch.analysis && (
                       <div className="mt-2 space-y-2 bg-[var(--bg-tertiary)]/50 p-2 border border-[var(--border-color)] rounded-sm">
                         <div className="grid grid-cols-2 gap-2">
                           <div>
                             <span className="text-[7px] uppercase font-bold text-green-400 block mb-1">Advantages</span>
                             <ul className="text-[8px] text-[var(--text-secondary)] space-y-0.5 list-disc ml-2">
                               {msg.compositionMatch.analysis.advantages.map((adv, idx) => <li key={idx}>{adv}</li>)}
                             </ul>
                           </div>
                           <div>
                             <span className="text-[7px] uppercase font-bold text-amber-400 block mb-1">Trade-offs</span>
                             <ul className="text-[8px] text-[var(--text-secondary)] space-y-0.5 list-disc ml-2">
                               {msg.compositionMatch.analysis.tradeOffs.map((to, idx) => <li key={idx}>{to}</li>)}
                             </ul>
                           </div>
                         </div>
                         <div className="pt-2 border-t border-[var(--border-color)]">
                           <span className="text-[7px] uppercase font-bold text-blue-300 block mb-1">Alternative Strategy</span>
                           <p className="text-[8px] text-[var(--text-muted)] italic">{msg.compositionMatch.analysis.alternatives}</p>
                         </div>
                       </div>
                     )}
                   </div>
                   <button 
                    onClick={() => msg.compositionMatch && onCompositionChange(msg.compositionMatch)}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600/20 border border-blue-500/40 py-2.5 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400 hover:bg-blue-600/30 hover:border-blue-500/60 transition-all shadow-[0_0_15px_rgba(59,130,246,0.1)] group"
                   >
                     <Activity size={12} className="group-hover:rotate-180 transition-transform duration-500" /> 
                     Apply System Configuration
                   </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex gap-3">
             <div className="w-6 h-6 rounded-sm bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 flex items-center justify-center animate-pulse">
                <Loader2 size={12} className="animate-spin text-[var(--accent-primary)]" />
             </div>
             <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-2 rounded-sm italic text-[var(--text-muted)] animate-pulse">
                Consulting global knowledge graph...
             </div>
          </div>
        )}
      </div>

      {/* Constraints Indicator */}
      <div className="px-4 py-2 border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
        <div className="flex justify-between items-center text-[8px] text-[var(--text-muted)] uppercase font-bold tracking-widest">
           <div className="flex items-center gap-1">
             <Database size={8} /> Global Sync: ACTIVE
           </div>
           <div className="flex items-center gap-1">
             <Activity size={8} /> Uplink: 1.2 Gbps
           </div>
        </div>
      </div>

      {/* Input */}
      <div className="p-4 bg-[var(--bg-primary)] border-t border-[var(--border-color)]">
        <div className="relative group">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Query research platform..."
            className="w-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-sm px-4 py-3 pr-12 focus:outline-none focus:border-[var(--accent-primary)]/50 text-xs font-mono transition-all group-hover:border-[var(--border-hover)]"
          />
          <button 
            onClick={handleSend}
            disabled={isProcessing}
            className="absolute right-2 top-1.5 p-2 text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-all disabled:opacity-30"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
