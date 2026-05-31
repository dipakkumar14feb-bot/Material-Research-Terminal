import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, Activity, Settings2, BarChart3, Thermometer } from "lucide-react";
import { PredictedProperties, SimulationParams, SimulationResult } from "../types";
import { simulateLaserThermal } from "../lib/engine";

interface LaserSimulatorProps {
  properties: PredictedProperties | null;
}

export const LaserSimulator: React.FC<LaserSimulatorProps> = ({ properties }) => {
  const [params, setParams] = useState<SimulationParams>({
    laserPower: 200,
    beamDiameter: 80,
    scanSpeed: 1000,
    pulseDuration: 1.0,
    wavelength: 1064,
    thickness: 2.0
  });

  const [result, setResult] = useState<SimulationResult | null>(null);

  const runSimulation = () => {
    if (!properties) return;
    const simResult = simulateLaserThermal(properties, params);
    setResult(simResult);
  };

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-6 font-mono space-y-8 rounded-lg shadow-2xl">
      <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
        <div className="flex items-center gap-3">
          <Target size={18} className="text-red-500" />
          <h2 className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] text-glow-red">Thermal Interaction Simulation</h2>
        </div>
        <button 
          onClick={runSimulation}
          className="bg-red-500/10 border border-red-500/20 text-red-500 px-6 py-2 rounded text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-red-500/20 transition-all shadow-[0_0_15px_rgba(239,68,68,0.1)]"
        >
          Synchronize Beam Model
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Settings2 size={12} className="text-[var(--text-muted)]" />
            <span className="text-[10px] uppercase text-[var(--text-muted)] font-bold tracking-widest">Apparatus Configuration</span>
          </div>
          
          <div className="space-y-5">
            {[
              { label: "Laser Power", key: "laserPower", min: 10, max: 2000, step: 10, unit: "W" },
              { label: "Scan Velocity", key: "scanSpeed", min: 10, max: 5000, step: 50, unit: "mm/s" },
              { label: "Spot Diameter", key: "beamDiameter", min: 10, max: 500, step: 5, unit: "µm" },
              { label: "Pulse Duration", key: "pulseDuration", min: 0.1, max: 20, step: 0.1, unit: "ms" },
              { label: "Target Thickness", key: "thickness", min: 0.1, max: 10, step: 0.1, unit: "mm" },
            ].map(p => (
              <div key={p.key} className="space-y-2">
                <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider">
                  <span className="text-[var(--text-muted)]">{p.label}</span>
                  <span className="text-[var(--text-primary)]">{(params as any)[p.key]} <span className="text-[var(--text-muted)] text-[8px]">{p.unit}</span></span>
                </div>
                <input 
                  type="range" 
                  min={p.min} 
                  max={p.max} 
                  step={p.step}
                  value={(params as any)[p.key]}
                  onChange={(e) => setParams({ ...params, [p.key]: parseFloat(e.target.value) })}
                  className="w-full h-1 bg-[var(--border-color)] rounded-full appearance-none cursor-pointer accent-red-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={12} className="text-[var(--text-muted)]" />
            <span className="text-[10px] uppercase text-[var(--text-muted)] font-bold tracking-widest">Thermal Decay Curve</span>
          </div>
          
          <div className="h-[250px] bg-[var(--bg-tertiary)] border border-[var(--border-color)] p-4 rounded shadow-inner">
            {result ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.timeTempData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="var(--text-muted)" 
                    fontSize={10} 
                    tick={{ fill: 'var(--text-muted)' }}
                    label={{ value: 't (ms)', position: 'insideBottom', offset: -10, fill: 'var(--text-muted)', fontSize: 10, fontWeight: 'bold' }} 
                  />
                  <YAxis 
                    stroke="var(--text-muted)" 
                    fontSize={10} 
                    tick={{ fill: 'var(--text-muted)' }}
                    label={{ value: 'T (K)', angle: -90, position: 'insideLeft', fill: 'var(--text-muted)', fontSize: 10, fontWeight: 'bold' }} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', fontSize: '10px', borderRadius: '4px' }}
                    itemStyle={{ color: '#ef4444' }}
                    labelStyle={{ color: 'var(--text-secondary)' }}
                  />
                  <Line type="monotone" dataKey="temp" stroke="#ef4444" strokeWidth={3} dot={false} animationDuration={1500} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-[var(--text-muted)] text-[10px] uppercase font-bold tracking-[0.3em] opacity-30">
                <Thermometer size={32} className="mb-4 opacity-10" />
                Awaiting Execution
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {[
          { label: "Peak Temperature", value: result?.peakTemperature, unit: "Kelvin", icon: Thermometer },
          { label: "Penetration Depth", value: result?.penetrationDepth, unit: "Microns", icon: Target },
          { label: "Thermal Decay Rate", value: result?.coolingRate, unit: "K/s", icon: BarChart3 },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--bg-tertiary)] border border-[var(--border-color)] p-4 flex flex-col rounded shadow-lg group hover:border-red-500/30 transition-all">
            <span className="text-[10px] text-[var(--text-muted)] font-display font-bold uppercase mb-2 tracking-widest">{stat.label}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-display font-bold text-red-500 tabular-nums tracking-tighter">
                {stat.value ? stat.value.toLocaleString(undefined, { maximumFractionDigits: 1 }) : "---"}
              </span>
              <span className="text-[10px] text-[var(--text-muted)] font-bold uppercase">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
