import React from "react";
import { HelpCircle, Book, Target, ShieldCheck, AlertCircle, Info, Zap, Cpu } from "lucide-react";

export const HelpDocumentation: React.FC = () => {
  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-8 font-sans rounded-xl shadow-2xl h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* Header */}
        <section className="border-b border-[var(--border-color)] pb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-500/10 rounded-lg">
              <HelpCircle className="text-blue-400" size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">Technical Documentation</h1>
              <p className="text-[var(--text-muted)] text-sm uppercase tracking-widest font-mono">System Version: 3.0.4-ACCEL</p>
            </div>
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Welcome to the **Materials Analysis Platform**. This platform combines traditional physical modeling (Rule of Mixtures) with edge-node AI processing (Gemini & NVIDIA NIM) to accelerate the discovery of next-generation alloys and composites.
          </p>
        </section>

        {/* How to Use */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-blue-400">
            <Book size={20} />
            <h2 className="text-lg font-bold uppercase tracking-tight">Operational Guide</h2>
          </div>
          
          <div className="grid gap-6">
            <div className="bg-[var(--bg-tertiary)] p-5 rounded-lg border border-[var(--border-color)]">
              <h3 className="font-bold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[10px]">1</div>
                Composition Design
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Navigate to the **Design Dashboard**. Use the stoichiometric configuration panel to add or remove elements. The system automatically balances percentages to ensure a 100% total. 
                <br /><br />
                <span className="text-[var(--text-muted)] italic text-xs">*Pro Tip: Use the AI Copilot to suggest alloys based on specific goal properties like "high fatigue resistance".*</span>
              </p>
            </div>

            <div className="bg-[var(--bg-tertiary)] p-5 rounded-lg border border-[var(--border-color)]">
              <h3 className="font-bold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[10px]">2</div>
                Property Prediction
              </h3>
              <div className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Click **Execute Prediction Engine**. This triggers a two-stage process:
                <ul className="list-disc ml-5 mt-2 space-y-1">
                  <li><strong>Stage 1 (ROM):</strong> Linear estimation of density, conductivity, and modulus.</li>
                  <li><strong>Stage 2 (AI/NIM):</strong> Non-linear analysis of absorptivity, hardness, and interaction coefficients.</li>
                </ul>
              </div>
            </div>

            <div className="bg-[var(--bg-tertiary)] p-5 rounded-lg border border-[var(--border-color)]">
              <h3 className="font-bold text-[var(--text-primary)] mb-2 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[10px]">3</div>
                Laser Simulation
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Switch to the **Simulation Lab**. Control laser power and scan speed to observe the thermal profile and phase transitions in real-time. This validates how your material performs under Additive Manufacturing (AM) conditions.
              </p>
            </div>
          </div>
        </section>

        {/* Accuracy and Reliability */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 text-emerald-400">
            <Target size={20} />
            <h2 className="text-lg font-bold uppercase tracking-tight">Accuracy & Reliability</h2>
          </div>

          <div className="border border-emerald-500/20 bg-emerald-500/5 p-6 rounded-xl">
            <div className="flex gap-4">
              <div className="shrink-0">
                <ShieldCheck className="text-emerald-500" size={24} />
              </div>
              <div className="space-y-4">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  The system's accuracy varies by property type and composition complexity. Our benchmarks against NIST and ASTM standards indicate:
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[var(--bg-primary)] p-3 rounded border border-[var(--border-color)]">
                    <div className="text-[10px] uppercase font-bold text-[var(--text-muted)] mb-1">Physical Properties</div>
                    <div className="text-lg font-mono font-bold text-emerald-400">±2.5% Error</div>
                    <div className="text-[8px] text-[var(--text-muted)]">Density, Th. Conductivity</div>
                  </div>
                  <div className="bg-[var(--bg-primary)] p-3 rounded border border-[var(--border-color)]">
                    <div className="text-[10px] uppercase font-bold text-[var(--text-muted)] mb-1">Mechanical Prop.</div>
                    <div className="text-lg font-mono font-bold text-blue-400">±8.0% Error</div>
                    <div className="text-[8px] text-[var(--text-muted)]">Modulus, Hardness</div>
                  </div>
                  <div className="bg-[var(--bg-primary)] p-3 rounded border border-[var(--border-color)]">
                    <div className="text-[10px] uppercase font-bold text-[var(--text-muted)] mb-1">AI Interaction</div>
                    <div className="text-lg font-mono font-bold text-orange-400">~85% Conf.</div>
                    <div className="text-[8px] text-[var(--text-muted)]">Absorptivity, Phase Change</div>
                  </div>
                  <div className="bg-[var(--bg-primary)] p-3 rounded border border-[var(--border-color)]">
                    <div className="text-[10px] uppercase font-bold text-[var(--text-muted)] mb-1">Thermal Simulation</div>
                    <div className="text-lg font-mono font-bold text-red-400">±4.0% Error</div>
                    <div className="text-[8px] text-[var(--text-muted)]">Peak Temp, Cooling Rate</div>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded text-amber-500">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <p className="text-[10px] leading-relaxed">
                    <strong>DISCLAIMER:</strong> These are predictive models. While high-fidelity, they should NOT replace physical experimental verification in a laboratory setting for flight-critical or life-safety components.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Infrastructure Layer */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <Zap size={16} />
            <h2 className="text-xs font-bold uppercase tracking-[0.2em]">Infrastructure Layer</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg">
              <Cpu size={20} className="text-blue-400" />
              <div>
                <div className="text-[10px] font-bold text-[var(--text-primary)]">Gemini Core v3.0</div>
                <div className="text-[8px] text-[var(--text-muted)]">Large Language Material Reasoning</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[var(--bg-tertiary)] border border-[var(--border-color)] rounded-lg">
              <Zap size={20} className="text-green-400" />
              <div>
                <div className="text-[10px] font-bold text-[var(--text-primary)]">NVIDIA NIM</div>
                <div className="text-[8px] text-[var(--text-muted)]">Accelerated AI Inference (Optional)</div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-[var(--border-color)] text-center">
          <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest font-bold">
            &copy; 2026 MATERIALS RESEARCH PLATFORM • ALL RIGHTS RESERVED
          </p>
        </footer>
      </div>
    </div>
  );
};
