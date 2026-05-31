import React, { useState } from "react";
import { Download, FileDown, Layers, Zap, Thermometer, ShieldCheck, Edit3, Save, Target } from "lucide-react";
import { PredictedProperties, MaterialComposition } from "../types";
import { cn } from "../lib/utils";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";
import { convertValue, UnitSystem } from "../lib/unitConverter";

interface DashboardProps {
  properties: PredictedProperties | null;
  isPredicting: boolean;
  onPredict: () => void;
  onUpdate?: (props: PredictedProperties) => void;
  composition: MaterialComposition;
  unitSystem: UnitSystem;
}

export const PropertyDashboard: React.FC<DashboardProps> = ({ 
  properties, 
  isPredicting, 
  onPredict, 
  onUpdate, 
  composition,
  unitSystem
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState<PredictedProperties | null>(null);

  const radarData = properties ? [
    { subject: 'Density', A: (properties.density / 20) * 100, fullMark: 100 },
    { subject: 'Conductivity', A: (properties.thermalConductivity / 400) * 100, fullMark: 100 },
    { subject: 'Hardness', A: (properties.hardness / 10) * 100, fullMark: 100 },
    { subject: 'Modulus', A: (properties.youngsModulus / 500) * 100, fullMark: 100 },
    { subject: 'Absorptivity', A: properties.absorptivity * 100, fullMark: 100 },
    { subject: 'Expansion', A: (properties.thermalExpansion / 100) * 100, fullMark: 100 },
  ] : [];

  const startEditing = () => {
    if (properties) {
      setEditValues({ ...properties });
      setIsEditing(true);
    }
  };

  const handleSave = () => {
    if (editValues && onUpdate) {
      onUpdate(editValues);
      setIsEditing(false);
    }
  };

  const updateVal = (key: keyof PredictedProperties, val: string) => {
    if (editValues) {
      setEditValues({ ...editValues, [key]: parseFloat(val) || 0 });
    }
  };

  const exportCOMSOL = () => {
    if (!properties) return;
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<model.material id="alloy_craft_${composition.id}">
    <property id="density" value="${properties.density}"/>
    <property id="thermal_conductivity" value="${properties.thermalConductivity}"/>
    <property id="specific_heat" value="${properties.specificHeat}"/>
    <property id="melting_point" value="${properties.meltingPoint}"/>
    <property id="youngs_modulus" value="${properties.youngsModulus}"/>
    <property id="thermal_expansion" value="${properties.thermalExpansion}"/>
    <property id="reflectivity" value="${properties.reflectivity}"/>
    <property id="absorption_coefficient" value="${properties.absorptionCoefficient}"/>
    <property id="electrical_conductivity" value="${properties.electricalConductivity}"/>
    <physics_module id="heat_transfer"/>
    <physics_module id="solid_mechanics"/>
</model.material>`;
    
    const blob = new Blob([xml], { type: "text/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${composition.name.replace(/\s+/g, '_')}_comsol.xml`;
    a.click();
  };

  const exportANSYS = () => {
    if (!properties) return;
    const content = `! ANSYS Material Data
/PREP7
MP,DENS,1,${properties.density * 1000}
MP,KXX,1,${properties.thermalConductivity}
MP,C,1,${properties.specificHeat}
MP,EX,1,${properties.youngsModulus}E9`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${composition.name.replace(/\s+/g, '_')}_ansys.mac`;
    a.click();
  };

  const PropertyCard = ({ label, propKey, rawValue, icon: Icon, color }: any) => {
    const conv = convertValue(propKey, rawValue, unitSystem);
    return (
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-4 flex flex-col justify-between hover:border-[var(--accent-primary)]/30 transition-all group rounded-lg shadow-xl shrink-0">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] text-[var(--text-muted)] uppercase font-display font-bold tracking-widest leading-none">{label}</span>
          <div className={cn("p-1.5 rounded-sm bg-[var(--bg-tertiary)] border border-[var(--border-color)]", color)}>
            <Icon size={12} className="opacity-80" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          {isEditing ? (
            <input 
              type="number"
              step="0.01"
              value={(editValues as any)[propKey]}
              onChange={(e) => updateVal(propKey, e.target.value)}
              className="bg-[var(--bg-primary)] border border-[var(--accent-primary)]/50 text-sm font-mono font-bold text-[var(--accent-primary)] w-full p-2 focus:outline-none rounded shadow-[0_0_10px_rgba(59,130,246,0.1)]"
            />
          ) : (
            <span className="text-2xl font-display font-bold text-[var(--text-primary)] tabular-nums tracking-tight">
              {rawValue !== undefined ? conv.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "---"}
            </span>
          )}
          {!isEditing && <span className="text-[10px] text-[var(--text-muted)] uppercase font-mono font-bold">{conv.unit}</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-[var(--bg-secondary)] p-4 border border-[var(--border-color)] rounded-lg shadow-lg">
        <div className="flex items-center gap-3">
          <Layers size={18} className="text-[var(--accent-primary)]" />
          <h2 className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] text-glow">Physical Property Predictor</h2>
        </div>
        <div className="flex gap-3">
          {properties && !isPredicting && (
            <button 
              onClick={isEditing ? handleSave : startEditing}
              className="flex items-center gap-2 bg-[var(--bg-tertiary)] hover:bg-[var(--bg-primary)] text-[var(--accent-primary)] border border-[var(--border-color)] px-5 py-2 rounded text-[10px] uppercase font-bold tracking-widest transition-all hover:border-[var(--accent-primary)]/50"
            >
              {isEditing ? <><Save size={14} /> Commit Changes</> : <><Edit3 size={14} /> Manual Parametric Override</>}
            </button>
          )}
          <button 
            disabled={isPredicting}
            onClick={onPredict}
            className="flex items-center gap-2 bg-[var(--accent-primary)] hover:opacity-80 disabled:opacity-50 transition-all text-white px-6 py-2 rounded text-[10px] uppercase font-bold tracking-[0.1em] shadow-lg shadow-blue-900/20"
          >
            {isPredicting ? <span className="animate-spin text-sm">⟳</span> : <Zap size={14} />} Compute Neural Properties
          </button>
          <button 
            disabled={!properties}
            onClick={exportCOMSOL}
            className="flex items-center gap-2 bg-[var(--bg-tertiary)] hover:bg-[var(--bg-primary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-color)] px-4 py-2 rounded text-[10px] uppercase font-bold tracking-widest disabled:opacity-30 transition-all hover:border-[var(--accent-primary)]/50"
            title="Export COMSOL XML Material Model"
          >
            <FileDown size={14} /> COMSOL
          </button>
          <button 
            disabled={!properties}
            onClick={exportANSYS}
            className="flex items-center gap-2 bg-[var(--bg-tertiary)] hover:bg-[var(--bg-primary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-color)] px-4 py-2 rounded text-[10px] uppercase font-bold tracking-widest disabled:opacity-30 transition-all hover:border-orange-500/50"
            title="Export ANSYS MAC Material Card"
          >
            <FileDown size={14} /> ANSYS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Radar Visualization Area */}
        <div className="col-span-2 lg:col-span-1 bg-[var(--bg-tertiary)] border border-[var(--border-color)] p-4 rounded-lg flex flex-col items-center justify-center min-h-[150px]">
          <span className="text-[9px] uppercase font-bold text-[var(--text-muted)] tracking-widest mb-4">Property Spectrum</span>
          {properties ? (
            <div className="w-full h-40">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#222" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 7, fill: "#555" }} />
                  <Radar
                    name="Material"
                    dataKey="A"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          ) : (
             <div className="text-[8px] text-[var(--text-muted)] uppercase italic">Awaiting computation...</div>
          )}
        </div>
        
        <PropertyCard label="Density" propKey="density" rawValue={properties?.density} icon={ShieldCheck} color="text-emerald-500" />
        <PropertyCard label="Th. Conductivity" propKey="thermalConductivity" rawValue={properties?.thermalConductivity} icon={Thermometer} color="text-orange-500" />
        <PropertyCard label="Sp. Heat Capacity" propKey="specificHeat" rawValue={properties?.specificHeat} icon={Thermometer} color="text-amber-500" />
        <PropertyCard label="Melting Point" propKey="meltingPoint" rawValue={properties?.meltingPoint} icon={Zap} color="text-yellow-500" />
        <PropertyCard label="Young's Modulus" propKey="youngsModulus" rawValue={properties?.youngsModulus} icon={Layers} color="text-cyan-500" />
        <PropertyCard label="Hardness" propKey="hardness" rawValue={properties?.hardness} icon={ShieldCheck} color="text-purple-500" />
        <PropertyCard label="Thermal Expansion" propKey="thermalExpansion" rawValue={properties?.thermalExpansion} icon={Layers} color="text-pink-500" />
        <PropertyCard label="Electrical Cond." propKey="electricalConductivity" rawValue={properties?.electricalConductivity} icon={Zap} color="text-blue-500" />
        <PropertyCard label="Absorptivity" propKey="absorptivity" rawValue={properties?.absorptivity} icon={Zap} color="text-red-500" />
        <PropertyCard label="Reflectivity" propKey="reflectivity" rawValue={properties?.reflectivity} icon={ShieldCheck} color="text-indigo-500" />
        <PropertyCard label="Absorption Coeff." propKey="absorptionCoefficient" rawValue={properties?.absorptionCoefficient} icon={Target} color="text-rose-500" />
      </div>
    </div>
  );
};
