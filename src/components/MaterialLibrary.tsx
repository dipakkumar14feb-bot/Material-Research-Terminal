import React, { useState } from "react";
import { Book, ChevronRight, Box, Droplets, Cpu, Binary, Gem, Activity } from "lucide-react";
import { MATERIAL_TEMPLATES, MaterialTemplate } from "../types";
import { cn } from "../lib/utils";
import { convertValue, UnitSystem } from "../lib/unitConverter";

interface MaterialLibraryProps {
  onSelect: (material: MaterialTemplate) => void;
  unitSystem: UnitSystem;
  setUnitSystem: (system: UnitSystem) => void;
}

export const MaterialLibrary: React.FC<MaterialLibraryProps> = ({ onSelect, unitSystem, setUnitSystem }) => {
  const [selectedForComparison, setSelectedForComparison] = useState<string[]>([]);
  const [showComparison, setShowComparison] = useState(false);
  const [expandedMaterial, setExpandedMaterial] = useState<string | null>(null);

  const categories = Array.from(new Set(MATERIAL_TEMPLATES.map(m => m.category)));
  
  const toggleCompare = (id: string) => {
    setSelectedForComparison(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleExpand = (name: string) => {
    setExpandedMaterial(prev => prev === name ? null : name);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Metals": return <Gem size={14} className="text-blue-400" />;
      case "Polymers": return <Box size={14} className="text-purple-400" />;
      case "Ceramics": return <Binary size={14} className="text-emerald-400" />;
      case "Fluids": return <Droplets size={14} className="text-cyan-400" />;
      case "Semiconductors": return <Cpu size={14} className="text-orange-400" />;
      default: return <Book size={14} className="text-gray-400" />;
    }
  };

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 font-mono rounded-lg shadow-2xl relative">
      <div className="flex items-center justify-between mb-6 border-b border-[var(--border-color)] pb-4">
        <div className="flex items-center gap-3">
          <Book size={18} className="text-[var(--accent-primary)]" />
          <h2 className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] text-glow">Standardized Material Index</h2>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Unit System Toggle Switch */}
          <div className="flex bg-[var(--bg-tertiary)] border border-[var(--border-color)] p-0.5 rounded text-[8.5px] font-bold tracking-widest uppercase shadow">
            <button
              onClick={() => setUnitSystem('metric')}
              className={cn(
                "px-2 py-0.5 rounded transition-all",
                unitSystem === 'metric' 
                  ? "bg-blue-600 text-white shadow-sm" 
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              Metric
            </button>
            <button
              onClick={() => setUnitSystem('imperial')}
              className={cn(
                "px-2 py-0.5 rounded transition-all",
                unitSystem === 'imperial' 
                  ? "bg-blue-600 text-white shadow-sm" 
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              )}
            >
              Imperial
            </button>
          </div>

          <button 
            onClick={() => setShowComparison(!showComparison)}
            disabled={selectedForComparison.length < 2}
            className="text-[10px] px-3 py-1 bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)] rounded uppercase font-bold tracking-widest disabled:opacity-30 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Activity size={12} /> {showComparison ? "Return" : `Compare (${selectedForComparison.length})`}
          </button>
        </div>
      </div>

      {showComparison ? (
        <div className="space-y-4 max-h-[600px] overflow-auto custom-scrollbar">
          <table className="w-full text-left text-[9px] border-collapse">
            <thead>
              <tr className="text-[var(--text-muted)] border-b border-[var(--border-color)]">
                <th className="py-2 pl-2">Property</th>
                {selectedForComparison.map(id => (
                  <th key={id} className="py-2 text-[var(--accent-primary)] font-bold px-2">{MATERIAL_TEMPLATES.find(m => m.name === id)?.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {[
                { key: 'density', label: 'Density' },
                { key: 'thermalConductivity', label: 'Th. Conductivity' },
                { key: 'specificHeat', label: 'Specific Heat' },
                { key: 'meltingPoint', label: 'Melting Point' },
                { key: 'youngsModulus', label: "Young's Modulus" },
                { key: 'hardness', label: 'Hardness' },
                { key: 'thermalExpansion', label: 'Thermal Expansion' },
                { key: 'electricalConductivity', label: 'Electrical Cond.' },
                { key: 'absorptivity', label: 'Absorptivity' },
                { key: 'reflectivity', label: 'Reflectivity' },
                { key: 'absorptionCoefficient', label: 'Absorption Coeff.' },
              ].map(prop => {
                const sampleConv = convertValue(prop.key, 1, unitSystem);
                const displayUnit = sampleConv.unit;
                return (
                  <tr key={prop.key} className="hover:bg-[var(--bg-tertiary)]/50 transition-colors">
                    <td className="py-3 pl-2 uppercase text-[var(--text-muted)] font-bold">
                      {prop.label} {displayUnit ? `(${displayUnit})` : ''}
                    </td>
                    {selectedForComparison.map(name => {
                      const mat = MATERIAL_TEMPLATES.find(m => m.name === name);
                      const rawValue = (mat?.properties as any)?.[prop.key];
                      const converted = convertValue(prop.key, rawValue, unitSystem);
                      return (
                        <td key={name} className="py-3 px-2 text-[var(--text-primary)] tabular-nums">
                          {converted.value !== undefined ? converted.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "---"}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-8 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {categories.map(category => (
            <div key={category} className="space-y-4">
              <div className="flex items-center gap-2 border-l-2 border-[var(--accent-primary)]/30 pl-3">
                {getCategoryIcon(category)}
                <h3 className="text-[10px] uppercase font-bold tracking-[0.15em] text-[var(--text-muted)]">{category}</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {MATERIAL_TEMPLATES.filter(m => m.category === category).map(material => (
                  <div
                    key={material.name}
                    className={cn(
                      "flex flex-col p-3 border transition-all rounded group relative",
                      selectedForComparison.includes(material.name) 
                        ? 'bg-[var(--accent-primary)]/10 border-[var(--accent-primary)]/40' 
                        : 'bg-[var(--bg-tertiary)] border-[var(--border-color)] hover:bg-[var(--bg-primary)] hover:border-[var(--accent-primary)]/40'
                    )}
                  >
                    <div className="flex items-center justify-between w-full">
                      <button 
                        onClick={() => onSelect(material)}
                        className="flex-1 text-left"
                      >
                        <div className="flex flex-col items-start">
                          <span className="text-xs font-bold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors uppercase">{material.name}</span>
                          <span className="text-[9px] text-[var(--text-muted)] uppercase tracking-tighter">ID: REF-{material.name.substring(0, 3).toUpperCase()}</span>
                        </div>
                      </button>
                      
                      <div className="flex items-center gap-2 font-sans">
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleExpand(material.name); }}
                          title="View physical properties details"
                          className={cn(
                            "p-1 rounded border transition-all cursor-pointer",
                            expandedMaterial === material.name 
                              ? 'bg-blue-600/20 border-blue-500/50 text-blue-400' 
                              : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          )}
                        >
                          <ChevronRight size={12} className={cn("transition-transform duration-200", expandedMaterial === material.name && "rotate-90")} />
                        </button>
                        
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleCompare(material.name); }}
                          title="Add to comparison"
                          className={cn(
                            "p-1 rounded border transition-all cursor-pointer",
                            selectedForComparison.includes(material.name) 
                              ? 'bg-blue-600 border-blue-500 text-white' 
                              : 'bg-[var(--bg-primary)] border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          )}
                        >
                          <Activity size={12} />
                        </button>
                      </div>
                    </div>

                    {expandedMaterial === material.name && (
                      <div className="mt-3 pt-3 border-t border-[var(--border-color)] grid grid-cols-2 gap-2 text-[10px] w-full text-[var(--text-secondary)]">
                        {[
                          { label: "Density", key: "density" },
                          { label: "Conductivity", key: "thermalConductivity" },
                          { label: "Melting Point", key: "meltingPoint" },
                          { label: "Modulus", key: "youngsModulus" },
                          { label: "Hardness", key: "hardness" },
                          { label: "Expansion", key: "thermalExpansion" }
                        ].map(item => {
                          const conv = convertValue(item.key, (material.properties as any)[item.key], unitSystem);
                          return (
                            <div key={item.key} className="flex justify-between bg-[var(--bg-primary)]/50 p-1.5 rounded border border-[var(--border-color)]/50">
                              <span className="text-[var(--text-muted)] uppercase tracking-tighter">{item.label}:</span>
                              <span className="font-bold text-[var(--text-primary)] font-mono">
                                {conv.value.toLocaleString(undefined, { maximumFractionDigits: 2 })} <span className="text-[var(--text-muted)] text-[8px]">{conv.unit}</span>
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
