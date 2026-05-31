import React from "react";
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { Thermometer, Zap } from "lucide-react";

export const PhaseSimulator: React.FC = () => {
  // Simulated phase data points for an alloy system
  const data = [
    { x: 300, y: 10, phase: 'Alpha (FCC)', energy: 0.1 },
    { x: 600, y: 15, phase: 'Alpha (FCC)', energy: 0.3 },
    { x: 900, y: 25, phase: 'L + Alpha', energy: 0.6 },
    { x: 1200, y: 40, phase: 'Liquid', energy: 0.9 },
    { x: 1500, y: 60, phase: 'Liquid', energy: 1.0 },
    { x: 450, y: 50, phase: 'Beta (BCC)', energy: 0.4 },
    { x: 800, y: 70, phase: 'Beta (BCC)', energy: 0.7 },
  ];

  return (
    <div className="bg-[#0A0A0A] border border-[#1A1A1A] p-6 font-mono rounded-lg shadow-2xl">
      <div className="flex items-center justify-between mb-6 border-b border-[#1A1A1A] pb-4">
        <div className="flex items-center gap-3">
          <Zap size={18} className="text-emerald-500" />
          <h2 className="text-xs font-display font-bold uppercase tracking-[0.2em] text-[#888] text-glow-emerald">Phase Transition Mapping</h2>
        </div>
      </div>

      <div className="h-[300px] w-full bg-[#050505] p-4 rounded">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="#111" />
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Temperature" 
              unit="K" 
              stroke="#333" 
              fontSize={10}
              label={{ value: 'T (Kelvin)', position: 'insideBottom', offset: -10, fill: '#333', fontSize: 10 }}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Solubility" 
              unit="%" 
              stroke="#333" 
              fontSize={10}
              label={{ value: 'Solute Composition (%)', angle: -90, position: 'insideLeft', fill: '#333', fontSize: 10 }}
            />
            <ZAxis type="number" dataKey="energy" range={[50, 400]} />
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }} 
              contentStyle={{ backgroundColor: '#0A0A0A', border: '1px solid #222', fontSize: '10px' }}
            />
            <Scatter name="Phases" data={data}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.phase.includes('Liquid') ? '#3b82f6' : entry.phase.includes('Alpha') ? '#10b981' : '#f59e0b'} 
                  opacity={0.6}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
        <div className="flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#1A1A1A] rounded whitespace-nowrap">
          <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          <span className="text-[9px] uppercase font-bold text-[#555]">Solid Alpha</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#1A1A1A] rounded whitespace-nowrap">
          <div className="w-2 h-2 bg-blue-500 rounded-full" />
          <span className="text-[9px] uppercase font-bold text-[#555]">Liquidous Domain</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#1A1A1A] rounded whitespace-nowrap">
          <div className="w-2 h-2 bg-orange-500 rounded-full" />
          <span className="text-[9px] uppercase font-bold text-[#555]">Eutectic Zone</span>
        </div>
      </div>
    </div>
  );
};
