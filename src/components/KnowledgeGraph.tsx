import React, { useMemo } from "react";
import { ResearchPaper, ExtractedProperty } from "../types";
import { motion } from "motion/react";

interface KnowledgeGraphProps {
  papers: ResearchPaper[];
  extractedData: ExtractedProperty[];
}

export const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ papers, extractedData }) => {
  // Simple force-directed-like layout simulation
  const nodes = useMemo(() => {
    const materialNodes = Array.from(new Set(extractedData.map(d => d.material))).map(m => ({ id: m, type: 'material' }));
    const paperNodes = papers.map(p => ({ id: p.id, title: p.title, type: 'paper' }));
    
    return [...materialNodes, ...paperNodes];
  }, [papers, extractedData]);

  return (
    <div className="relative w-full h-[400px] bg-[#050505] border border-[#1A1A1A] rounded overflow-hidden">
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <div className="relative w-full h-full p-8 flex flex-wrap items-center justify-center gap-12">
        {nodes.map((node, i) => (
          <motion.div
            key={node.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className={`relative p-3 border rounded shadow-2xl flex flex-col items-center justify-center cursor-help group
              ${node.type === 'material' ? 'bg-blue-900/20 border-blue-500/30' : 'bg-purple-900/20 border-purple-500/30'}`}
          >
            <div className={`w-2 h-2 rounded-full mb-2 animate-pulse ${node.type === 'material' ? 'bg-blue-500 shadow-[0_0_8px_blue]' : 'bg-purple-500 shadow-[0_0_8px_purple]'}`} />
            <span className="text-[8px] font-mono font-bold uppercase text-white/70 max-w-[80px] text-center truncate">
              {node.type === 'material' ? node.id : (node as any).title}
            </span>

            {/* Simulated relationship lines to neighbor (Visual Only) */}
            <div className="absolute top-1/2 left-full w-12 h-px bg-gradient-to-r from-blue-500/20 to-transparent -translate-y-1/2" />
          </motion.div>
        ))}

        {/* Neural Overlay */}
        <div className="absolute bottom-4 right-4 text-[8px] font-mono text-[#333] uppercase font-bold tracking-[0.2em]">
          Dynamic Entity Mapping: Active
        </div>
      </div>
    </div>
  );
};
