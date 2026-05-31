import React, { useState } from "react";
import { Plus, X, Calculator, Info, BrainCircuit, Sparkles } from "lucide-react";
import { MaterialComposition, COMMON_ELEMENTS, ELEMENTS } from "../types";
import { cn } from "../lib/utils";

interface CompositionEngineProps {
  composition: MaterialComposition;
  onChange: (comp: MaterialComposition) => void;
}

export const CompositionEngine: React.FC<CompositionEngineProps> = ({ composition, onChange }) => {
  const [showSelector, setShowSelector] = useState(false);

  const updateElement = (index: number, percentage: number) => {
    const newElements = [...composition.elements];
    newElements[index].percentage = Math.max(0, Math.min(100, percentage));
    onChange({ ...composition, elements: newElements });
  };

  const addElement = (symbol: string) => {
    if (composition.elements.some(e => e.symbol === symbol)) return;
    onChange({
      ...composition,
      elements: [...composition.elements, { symbol, percentage: 0 }]
    });
    setShowSelector(false);
  };

  const removeElement = (index: number) => {
    const newElements = composition.elements.filter((_, i) => i !== index);
    onChange({ ...composition, elements: newElements });
  };

  const totalPercentage = composition.elements.reduce((sum, e) => sum + e.percentage, 0);
  const isValid = Math.abs(totalPercentage - 100) < 0.01;

  const suggestRemaining = () => {
    if (composition.elements.length === 0) return;
    const currentSum = composition.elements.slice(0, -1).reduce((sum, e) => sum + e.percentage, 0);
    const lastElementIndex = composition.elements.length - 1;
    const newElements = [...composition.elements];
    newElements[lastElementIndex].percentage = Math.max(0, 100 - currentSum);
    onChange({ ...composition, elements: newElements });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "noble gas": return "text-purple-400 border-purple-500/50 bg-purple-500/10";
      case "alkali metal": return "text-red-400 border-red-500/50 bg-red-500/10";
      case "alkaline earth metal": return "text-orange-400 border-orange-500/50 bg-orange-500/10";
      case "transition metal": return "text-blue-400 border-blue-500/50 bg-blue-500/10";
      case "post-transition metal": return "text-green-400 border-green-500/50 bg-green-500/10";
      case "metalloid": return "text-yellow-400 border-yellow-500/50 bg-yellow-500/10";
      case "nonmetal": return "text-emerald-400 border-emerald-500/50 bg-emerald-500/10";
      default: return "text-gray-400 border-gray-500/50 bg-gray-500/10";
    }
  };

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 font-mono rounded-lg shadow-2xl">
      <div className="flex items-center justify-between mb-6 border-b border-[var(--border-color)] pb-4">
        <h3 className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] font-bold flex items-center gap-2">
           <BrainCircuit size={14} className="text-[var(--accent-primary)]" />
           Stoichiometric Configuration
        </h3>
        <div className="flex gap-2 items-center">
            <div className={cn(
              "text-[10px] px-3 py-1 rounded-sm font-bold tracking-widest", 
              isValid ? "bg-green-500/10 text-green-500 border border-green-500/20" : "bg-red-500/10 text-red-500 border border-red-500/20"
            )}>
              {totalPercentage.toFixed(2)}% TOTAL
            </div>
        </div>
      </div>

      <div className="space-y-4">
        {composition.elements.map((el, i) => (
          <div key={el.symbol} className="flex items-center gap-4 bg-[var(--bg-tertiary)] p-3 border border-[var(--border-color)] hover:border-[var(--border-hover)] transition-colors rounded">
            <div className={cn("w-12 h-12 flex flex-col items-center justify-center border-2 shrink-0 rounded-sm shadow-inner", getCategoryColor(ELEMENTS[el.symbol]?.category))}>
              <span className="text-[10px] opacity-50 leading-tight font-bold">{ELEMENTS[el.symbol]?.atomicNumber}</span>
              <span className="text-lg font-display font-bold leading-none">{el.symbol}</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between text-[10px] text-[var(--text-muted)] mb-2 uppercase font-bold tracking-wider">
                <span>{ELEMENTS[el.symbol]?.name}</span>
                <span className="text-[var(--text-primary)]">{el.percentage.toFixed(1)}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                step="0.1"
                value={el.percentage}
                onChange={(e) => updateElement(i, parseFloat(e.target.value))}
                className="w-full h-1 bg-[var(--border-color)] rounded-full appearance-none cursor-pointer accent-[var(--accent-primary)]"
              />
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <input 
                  type="number" 
                  value={el.percentage}
                  onChange={(e) => updateElement(i, parseFloat(e.target.value))}
                  className="w-20 bg-[var(--bg-secondary)] border border-[var(--border-color)] text-xs py-2 px-1 text-center focus:outline-none focus:border-[var(--accent-primary)] text-[var(--accent-primary)] font-bold rounded"
                />
              </div>
              <button 
                onClick={() => removeElement(i)}
                className="p-2 text-[var(--text-muted)] hover:text-red-500 hover:bg-red-500/10 transition-all rounded"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <button 
          onClick={() => setShowSelector(!showSelector)}
          className="flex-1 flex items-center justify-center gap-2 bg-[var(--bg-tertiary)] border border-[var(--border-color)] py-2 text-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] transition-all uppercase tracking-widest"
        >
          <Plus size={14} /> Introduce Element
        </button>
        <button 
          onClick={suggestRemaining}
          className="flex items-center justify-center gap-2 bg-blue-900/10 border border-blue-500/20 px-4 text-[10px] text-blue-400 hover:bg-blue-900/20 transition-all uppercase tracking-widest"
          title="Normalize composition to 100% stoichiometric balance"
        >
          <Calculator size={14} /> Normalize
        </button>
      </div>

      {showSelector && (
        <div className="mt-4 p-3 bg-[var(--bg-primary)] border border-[var(--border-color)] grid grid-cols-5 gap-2">
          {COMMON_ELEMENTS.filter(s => !composition.elements.some(e => e.symbol === s)).map(symbol => (
            <button 
              key={symbol}
              onClick={() => addElement(symbol)}
              className={cn(
                "flex flex-col items-center p-2 border transition-all group relative overflow-hidden",
                getCategoryColor(ELEMENTS[symbol]?.category)
              )}
            >
              <span className="text-[8px] absolute top-1 left-1 opacity-40">{ELEMENTS[symbol]?.atomicNumber}</span>
              <span className="text-xs font-bold">{symbol}</span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-6 p-3 border border-blue-500/10 bg-blue-500/5 flex gap-3 text-[10px] text-blue-300 leading-normal italic">
        <Info size={14} className="shrink-0" />
        <p>Ensure total mass percentage equals 100% for property analysis. Precision affects laser interaction depth calculations.</p>
      </div>
    </div>
  );
};
