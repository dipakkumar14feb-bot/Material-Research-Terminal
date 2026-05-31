import React from "react";
import { History, Clock, ArrowRight, Save, Trash2, RotateCcw, Activity } from "lucide-react";
import { MaterialComposition } from "../types";
import { cn } from "../lib/utils";

interface LogEntry {
  id: string;
  timestamp: string;
  composition: MaterialComposition;
  properties?: any;
}

interface LabLogProps {
  history: LogEntry[];
  onRestore: (entry: LogEntry) => void;
  onClear: () => void;
  onSave: () => void;
}

export const LabLog: React.FC<LabLogProps> = ({ history, onRestore, onClear, onSave }) => {
  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 font-mono rounded-lg shadow-2xl h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 border-b border-[var(--border-color)] pb-4">
        <div className="flex items-center gap-3">
          <History size={18} className="text-[var(--accent-primary)]" />
          <h2 className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)]">Design Iteration Archive</h2>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onSave}
            className="p-1 px-2 text-[8px] bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 rounded uppercase font-bold tracking-widest flex items-center gap-1 transition-all"
          >
            <Save size={10} /> Snapshot
          </button>
          <button 
            onClick={onClear}
            className="p-1 px-2 text-[8px] bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 rounded uppercase font-bold tracking-widest flex items-center gap-1 transition-all"
          >
            <Trash2 size={10} /> Purge
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-[var(--text-muted)] opacity-50 space-y-4">
             <Clock size={24} strokeWidth={1} />
             <p className="text-[9px] uppercase tracking-widest">No archival data retrieved from local buffer.</p>
          </div>
        ) : (
          history.slice().reverse().map((entry) => (
            <div 
              key={entry.id}
              className="group bg-[var(--bg-tertiary)] border border-[var(--border-color)] p-3 rounded hover:border-[var(--accent-primary)]/50 transition-all relative"
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex flex-col">
                  <span className="text-[8px] text-[var(--text-muted)] uppercase font-bold tracking-tighter">
                    {entry.timestamp}
                  </span>
                  <span className="text-[10px] font-bold text-[var(--text-primary)] uppercase truncate max-w-[150px]">
                    {entry.composition.name || "Untitled Experiment"}
                  </span>
                </div>
                <button 
                  onClick={() => onRestore(entry)}
                  className="p-1.5 bg-[var(--bg-primary)] border border-[var(--border-color)] text-[8px] font-bold uppercase text-blue-400 hover:bg-blue-500/10 hover:border-blue-500/30 rounded transition-all flex items-center gap-1"
                >
                  <RotateCcw size={10} /> Restore
                </button>
              </div>

              <div className="flex flex-wrap gap-1">
                {entry.composition.elements.map(el => (
                  <div key={el.symbol} className="px-1 py-0.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-[8px] font-bold text-[var(--text-muted)]">
                    <span className="text-[var(--text-secondary)]">{el.symbol}</span> {el.percentage.toFixed(1)}%
                  </div>
                ))}
              </div>

              {entry.properties && (
                <div className="mt-2 pt-2 border-t border-[var(--border-color)] flex gap-3 overflow-hidden">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[7px] uppercase font-bold text-[var(--text-muted)]">Density</span>
                    <span className="text-[8px] tabular-nums font-bold text-blue-400">{entry.properties.density.toFixed(2)}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[7px] uppercase font-bold text-[var(--text-muted)]">Modulus</span>
                    <span className="text-[8px] tabular-nums font-bold text-emerald-400">{entry.properties.youngsModulus.toFixed(1)}</span>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-[8px] text-[var(--text-muted)] uppercase tracking-widest font-bold">
        <span>Uptime: 142:51:02</span>
        <span className="flex items-center gap-1">
          <Activity size={8} className="text-green-500" /> Storage Synced
        </span>
      </div>
    </div>
  );
};
