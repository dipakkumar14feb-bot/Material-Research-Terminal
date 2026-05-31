import { MaterialComposition, PredictedProperties, ELEMENTS } from "../types";
import { estimateProperty } from "./utils";

/**
 * Predicts material properties using a hybrid approach:
 * 1. Rule of Mixtures (ROM) for physical properties
 * 2. Gemini AI (Server-side) for complex interaction properties
 */
export async function predictMaterialProperties(composition: MaterialComposition): Promise<PredictedProperties> {
  // Step 1: Base Physical Estimates using ROM
  const elementsWithRatios = composition.elements.map(e => ({
    element: e.symbol,
    ratio: e.percentage / 100
  }));

  const baseProps = {
    density: estimateProperty(elementsWithRatios, ELEMENTS as any, 'density'),
    thermalConductivity: estimateProperty(elementsWithRatios, ELEMENTS as any, 'thermalConductivity'),
    specificHeat: estimateProperty(elementsWithRatios, ELEMENTS as any, 'specificHeat'),
    meltingPoint: estimateProperty(elementsWithRatios, ELEMENTS as any, 'meltingPoint'),
    youngsModulus: estimateProperty(elementsWithRatios, ELEMENTS as any, 'youngsModulus'),
    hardness: estimateProperty(elementsWithRatios, ELEMENTS as any, 'hardness'),
    thermalExpansion: estimateProperty(elementsWithRatios, ELEMENTS as any, 'thermalExpansion'),
    electricalConductivity: estimateProperty(elementsWithRatios, ELEMENTS as any, 'electricalConductivity'),
  };

  // Step 2: Server-side AI Refinement for Complex Properties
  try {
    const response = await fetch('/api/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ composition })
    });

    if (!response.ok) throw new Error("Server prediction failed");

    const aiRefinement = await response.json();
    
    return {
      ...baseProps,
      hardness: baseProps.hardness * (aiRefinement.hardnessRefinement || 1.1),
      absorptivity: aiRefinement.absorptivity || 0.35,
      reflectivity: aiRefinement.reflectivity || 0.65,
      absorptionCoefficient: aiRefinement.absorptionCoefficient || 120000,
    };
  } catch (error) {
    console.error("AI prediction failed, using fallback:", error);
    return {
      ...baseProps,
      absorptivity: 0.3, // fallback
      reflectivity: 0.7,
      absorptionCoefficient: 100000,
    };
  }
}

/**
 * Analytical Thermal Solver (Simplified Rosenthal Model)
 * T(r, z) = T_0 + (A * P) / (2 * PI * k * R) * exp(-v * (R + x) / (2 * alpha))
 */
export function simulateLaserThermal(props: PredictedProperties, params: {
  laserPower: number;
  beamDiameter: number;
  scanSpeed: number;
  thickness: number;
  pulseDuration: number;
}): any {
  const { laserPower, scanSpeed, pulseDuration } = params;
  const { thermalConductivity, density, specificHeat, absorptivity, meltingPoint } = props;
  
  const alpha = thermalConductivity / (density * 1000 * specificHeat); // Thermal diffusivity m^2/s
  const v = scanSpeed / 1000; // m/s
  const P = laserPower * absorptivity; // Effective power

  // Calculate cooling rate at solidification
  // Simplified form: CR = 2 * PI * k * (T_m - T_0)^2 / P
  const coolingRate = (2 * Math.PI * thermalConductivity * Math.pow(meltingPoint - 298, 2)) / P;

  // Peak temperature estimate (at center of spot)
  // Incorporate pulse duration effect on peak temperature (approximated)
  const pulseFactor = Math.min(1.0, pulseDuration / 5); // Saturation at 5ms for peak temp
  const peakTemp = 298 + (P / (Math.SQRT2 * Math.PI * (params.beamDiameter / 1e6) * thermalConductivity)) * pulseFactor;

  // Penetration depth estimate
  const depth = Math.min(params.thickness, (P / (thermalConductivity * (meltingPoint - 298) * 4)) * 1000);

  // Generate time-temp curve data
  const timeTempData = [];
  const simDuration = Math.max(50, pulseDuration * 5); // ms
  for (let t = 0; t <= simDuration; t += (simDuration / 50)) {
    const time = t; // ms
    const timeSec = time / 1000;
    const temp = 298 + (peakTemp - 298) * Math.exp(-coolingRate * timeSec / (peakTemp - 298));
    timeTempData.push({ time: parseFloat(time.toFixed(2)), temp: Math.max(298, temp) });
  }

  return {
    peakTemperature: peakTemp,
    penetrationDepth: depth,
    coolingRate,
    timeTempData
  };
}
