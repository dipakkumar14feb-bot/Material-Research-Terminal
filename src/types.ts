export interface ElementData {
  symbol: string;
  name: string;
  atomicNumber: number;
  category: string;
  density: number; // g/cm3
  thermalConductivity: number; // W/(m·K)
  specificHeat: number; // J/(kg·K)
  meltingPoint: number; // K
  youngsModulus: number; // GPa
  hardness: number; // Mohs or Vickers relative
  thermalExpansion: number; // 10^-6/K
  electricalConductivity: number; // MS/m
}

export const ELEMENTS: Record<string, ElementData> = {
  "H": { symbol: "H", name: "Hydrogen", atomicNumber: 1, category: "nonmetal", density: 0.00008988, thermalConductivity: 0.1805, specificHeat: 14300, meltingPoint: 14.01, youngsModulus: 0, hardness: 0, thermalExpansion: 0, electricalConductivity: 0 },
  "He": { symbol: "He", name: "Helium", atomicNumber: 2, category: "noble gas", density: 0.0001785, thermalConductivity: 0.1513, specificHeat: 5193, meltingPoint: 0.95, youngsModulus: 0, hardness: 0, thermalExpansion: 0, electricalConductivity: 0 },
  "Li": { symbol: "Li", name: "Lithium", atomicNumber: 3, category: "alkali metal", density: 0.534, thermalConductivity: 84.8, specificHeat: 3582, meltingPoint: 453.69, youngsModulus: 4.9, hardness: 0.6, thermalExpansion: 46, electricalConductivity: 10.8 },
  "Be": { symbol: "Be", name: "Beryllium", atomicNumber: 4, category: "alkaline earth metal", density: 1.848, thermalConductivity: 200, specificHeat: 1820, meltingPoint: 1560, youngsModulus: 287, hardness: 5.5, thermalExpansion: 11.3, electricalConductivity: 25 },
  "B": { symbol: "B", name: "Boron", atomicNumber: 5, category: "metalloid", density: 2.34, thermalConductivity: 27, specificHeat: 1026, meltingPoint: 2349, youngsModulus: 400, hardness: 9.3, thermalExpansion: 5, electricalConductivity: 0.0001 },
  "C": { symbol: "C", name: "Carbon", atomicNumber: 6, category: "nonmetal", density: 2.267, thermalConductivity: 140, specificHeat: 710, meltingPoint: 3823, youngsModulus: 10, hardness: 0.5, thermalExpansion: 7.1, electricalConductivity: 0.061 },
  "Ne": { symbol: "Ne", name: "Neon", atomicNumber: 10, category: "noble gas", density: 0.0008999, thermalConductivity: 0.0491, specificHeat: 1030, meltingPoint: 24.56, youngsModulus: 0, hardness: 0, thermalExpansion: 0, electricalConductivity: 0 },
  "Ar": { symbol: "Ar", name: "Argon", atomicNumber: 18, category: "noble gas", density: 0.0017837, thermalConductivity: 0.0177, specificHeat: 520, meltingPoint: 83.8, youngsModulus: 0, hardness: 0, thermalExpansion: 0, electricalConductivity: 0 },
  "Mg": { symbol: "Mg", name: "Magnesium", atomicNumber: 12, category: "alkaline earth metal", density: 1.738, thermalConductivity: 156, specificHeat: 1020, meltingPoint: 923, youngsModulus: 45, hardness: 2.5, thermalExpansion: 24.8, electricalConductivity: 22.6 },
  "Al": { symbol: "Al", name: "Aluminum", atomicNumber: 13, category: "post-transition metal", density: 2.70, thermalConductivity: 237, specificHeat: 900, meltingPoint: 933.47, youngsModulus: 70, hardness: 2.75, thermalExpansion: 23.1, electricalConductivity: 37.7 },
  "Si": { symbol: "Si", name: "Silicon", atomicNumber: 14, category: "metalloid", density: 2.329, thermalConductivity: 149, specificHeat: 700, meltingPoint: 1687, youngsModulus: 130, hardness: 7.0, thermalExpansion: 2.6, electricalConductivity: 0.0004 },
  "Sc": { symbol: "Sc", name: "Scandium", atomicNumber: 21, category: "transition metal", density: 2.989, thermalConductivity: 15.8, specificHeat: 568, meltingPoint: 1814, youngsModulus: 74, hardness: 0, thermalExpansion: 10.2, electricalConductivity: 1.77 },
  "Ti": { symbol: "Ti", name: "Titanium", atomicNumber: 22, category: "transition metal", density: 4.506, thermalConductivity: 21.9, specificHeat: 520, meltingPoint: 1941, youngsModulus: 116, hardness: 6.0, thermalExpansion: 8.6, electricalConductivity: 2.38 },
  "V": { symbol: "V", name: "Vanadium", atomicNumber: 23, category: "transition metal", density: 6.11, thermalConductivity: 30.7, specificHeat: 489, meltingPoint: 2183, youngsModulus: 128, hardness: 7.0, thermalExpansion: 8.4, electricalConductivity: 4.89 },
  "Cr": { symbol: "Cr", name: "Chromium", atomicNumber: 24, category: "transition metal", density: 7.19, thermalConductivity: 93.9, specificHeat: 449, meltingPoint: 2180, youngsModulus: 279, hardness: 8.5, thermalExpansion: 4.9, electricalConductivity: 7.74 },
  "Mn": { symbol: "Mn", name: "Manganese", atomicNumber: 25, category: "transition metal", density: 7.44, thermalConductivity: 7.81, specificHeat: 479, meltingPoint: 1519, youngsModulus: 198, hardness: 6.0, thermalExpansion: 21.7, electricalConductivity: 0.69 },
  "Fe": { symbol: "Fe", name: "Iron", atomicNumber: 26, category: "transition metal", density: 7.874, thermalConductivity: 80.4, specificHeat: 449, meltingPoint: 1811, youngsModulus: 211, hardness: 4.0, thermalExpansion: 11.8, electricalConductivity: 10.0 },
  "Co": { symbol: "Co", name: "Cobalt", atomicNumber: 27, category: "transition metal", density: 8.90, thermalConductivity: 100, specificHeat: 421, meltingPoint: 1768, youngsModulus: 209, hardness: 5.0, thermalExpansion: 13, electricalConductivity: 16 },
  "Ni": { symbol: "Ni", name: "Nickel", atomicNumber: 28, category: "transition metal", density: 8.908, thermalConductivity: 90.9, specificHeat: 444, meltingPoint: 1728, youngsModulus: 200, hardness: 4.0, thermalExpansion: 13.4, electricalConductivity: 14.3 },
  "Cu": { symbol: "Cu", name: "Copper", atomicNumber: 29, category: "transition metal", density: 8.96, thermalConductivity: 401, specificHeat: 385, meltingPoint: 1357.77, youngsModulus: 110, hardness: 3.0, thermalExpansion: 16.5, electricalConductivity: 59.6 },
  "Zn": { symbol: "Zn", name: "Zinc", atomicNumber: 30, category: "transition metal", density: 7.14, thermalConductivity: 116, specificHeat: 388, meltingPoint: 692.68, youngsModulus: 108, hardness: 2.5, thermalExpansion: 30.2, electricalConductivity: 16.6 },
  "Ga": { symbol: "Ga", name: "Gallium", atomicNumber: 31, category: "post-transition metal", density: 5.91, thermalConductivity: 29, specificHeat: 373, meltingPoint: 302.91, youngsModulus: 9.8, hardness: 1.5, thermalExpansion: 18, electricalConductivity: 6.78 },
  "Ge": { symbol: "Ge", name: "Germanium", atomicNumber: 32, category: "metalloid", density: 5.323, thermalConductivity: 60.2, specificHeat: 320, meltingPoint: 1211.4, youngsModulus: 103, hardness: 6.0, thermalExpansion: 6, electricalConductivity: 0.002 },
  "Y": { symbol: "Y", name: "Yttrium", atomicNumber: 39, category: "transition metal", density: 4.472, thermalConductivity: 17.2, specificHeat: 298, meltingPoint: 1799, youngsModulus: 63, hardness: 0, thermalExpansion: 10.6, electricalConductivity: 1.66 },
  "Zr": { symbol: "Zr", name: "Zirconium", atomicNumber: 40, category: "transition metal", density: 6.52, thermalConductivity: 22.6, specificHeat: 278, meltingPoint: 2128, youngsModulus: 88, hardness: 5.0, thermalExpansion: 5.7, electricalConductivity: 2.36 },
  "Nb": { symbol: "Nb", name: "Niobium", atomicNumber: 41, category: "transition metal", density: 8.57, thermalConductivity: 53.7, specificHeat: 265, meltingPoint: 2750, youngsModulus: 105, hardness: 6.0, thermalExpansion: 7.3, electricalConductivity: 8 },
  "Mo": { symbol: "Mo", name: "Molybdenum", atomicNumber: 42, category: "transition metal", density: 10.28, thermalConductivity: 138, specificHeat: 251, meltingPoint: 2896, youngsModulus: 329, hardness: 5.5, thermalExpansion: 4.8, electricalConductivity: 18.7 },
  "Ru": { symbol: "Ru", name: "Ruthenium", atomicNumber: 44, category: "transition metal", density: 12.45, thermalConductivity: 117, specificHeat: 238, meltingPoint: 2606, youngsModulus: 447, hardness: 6.5, thermalExpansion: 6.4, electricalConductivity: 14 },
  "Rh": { symbol: "Rh", name: "Rhodium", atomicNumber: 45, category: "transition metal", density: 12.41, thermalConductivity: 150, specificHeat: 242, meltingPoint: 2237, youngsModulus: 379, hardness: 6.0, thermalExpansion: 8.2, electricalConductivity: 23 },
  "Pd": { symbol: "Pd", name: "Palladium", atomicNumber: 46, category: "transition metal", density: 12.023, thermalConductivity: 71.8, specificHeat: 244, meltingPoint: 1828.05, youngsModulus: 121, hardness: 4.75, thermalExpansion: 11.8, electricalConductivity: 10 },
  "Ag": { symbol: "Ag", name: "Silver", atomicNumber: 47, category: "transition metal", density: 10.49, thermalConductivity: 429, specificHeat: 235, meltingPoint: 1234.93, youngsModulus: 83, hardness: 2.5, thermalExpansion: 18.9, electricalConductivity: 63 },
  "Cd": { symbol: "Cd", name: "Cadmium", atomicNumber: 48, category: "transition metal", density: 8.65, thermalConductivity: 96.6, specificHeat: 232, meltingPoint: 594.22, youngsModulus: 50, hardness: 2.0, thermalExpansion: 30, electricalConductivity: 14.6 },
  "In": { symbol: "In", name: "Indium", atomicNumber: 49, category: "post-transition metal", density: 7.31, thermalConductivity: 81.8, specificHeat: 233, meltingPoint: 429.75, youngsModulus: 11, hardness: 1.2, thermalExpansion: 32.1, electricalConductivity: 11.6 },
  "Sn": { symbol: "Sn", name: "Tin", atomicNumber: 50, category: "post-transition metal", density: 7.265, thermalConductivity: 66.8, specificHeat: 227, meltingPoint: 505.08, youngsModulus: 50, hardness: 1.5, thermalExpansion: 22, electricalConductivity: 9.17 },
  "Sb": { symbol: "Sb", name: "Antimony", atomicNumber: 51, category: "metalloid", density: 6.697, thermalConductivity: 24.4, specificHeat: 207, meltingPoint: 903.78, youngsModulus: 55, hardness: 3.0, thermalExpansion: 11, electricalConductivity: 2.56 },
  "Hf": { symbol: "Hf", name: "Hafnium", atomicNumber: 72, category: "transition metal", density: 13.31, thermalConductivity: 23, specificHeat: 144, meltingPoint: 2506, youngsModulus: 78, hardness: 5.5, thermalExpansion: 5.9, electricalConductivity: 3.12 },
  "Ta": { symbol: "Ta", name: "Tantalum", atomicNumber: 73, category: "transition metal", density: 16.69, thermalConductivity: 57.5, specificHeat: 140, meltingPoint: 3290, youngsModulus: 186, hardness: 6.5, thermalExpansion: 6.3, electricalConductivity: 7.61 },
  "W": { symbol: "W", name: "Tungsten", atomicNumber: 74, category: "transition metal", density: 19.25, thermalConductivity: 173, specificHeat: 132, meltingPoint: 3695, youngsModulus: 411, hardness: 7.5, thermalExpansion: 4.5, electricalConductivity: 18.9 },
  "Re": { symbol: "Re", name: "Rhenium", atomicNumber: 75, category: "transition metal", density: 21.02, thermalConductivity: 48, specificHeat: 137, meltingPoint: 3459, youngsModulus: 463, hardness: 7.0, thermalExpansion: 6.2, electricalConductivity: 5.4 },
  "Os": { symbol: "Os", name: "Osmium", atomicNumber: 76, category: "transition metal", density: 22.59, thermalConductivity: 87.6, specificHeat: 130, meltingPoint: 3306, youngsModulus: 550, hardness: 7.0, thermalExpansion: 5.1, electricalConductivity: 12 },
  "Ir": { symbol: "Ir", name: "Iridium", atomicNumber: 77, category: "transition metal", density: 22.56, thermalConductivity: 147, specificHeat: 131, meltingPoint: 2719, youngsModulus: 528, hardness: 6.5, thermalExpansion: 6.4, electricalConductivity: 21 },
  "Pt": { symbol: "Pt", name: "Platinum", atomicNumber: 78, category: "transition metal", density: 21.45, thermalConductivity: 71.6, specificHeat: 133, meltingPoint: 2041.4, youngsModulus: 168, hardness: 4.3, thermalExpansion: 8.8, electricalConductivity: 9.66 },
  "Au": { symbol: "Au", name: "Gold", atomicNumber: 79, category: "transition metal", density: 19.30, thermalConductivity: 318, specificHeat: 129, meltingPoint: 1337.33, youngsModulus: 78, hardness: 2.5, thermalExpansion: 14.2, electricalConductivity: 45 },
  "Hg": { symbol: "Hg", name: "Mercury", atomicNumber: 80, category: "transition metal", density: 13.534, thermalConductivity: 8.3, specificHeat: 140, meltingPoint: 234.32, youngsModulus: 0, hardness: 0, thermalExpansion: 61, electricalConductivity: 1.04 },
  "Tl": { symbol: "Tl", name: "Thallium", atomicNumber: 81, category: "post-transition metal", density: 11.85, thermalConductivity: 46.1, specificHeat: 129, meltingPoint: 577, youngsModulus: 8, hardness: 1.2, thermalExpansion: 28, electricalConductivity: 6.76 },
  "Pb": { symbol: "Pb", name: "Lead", atomicNumber: 82, category: "post-transition metal", density: 11.34, thermalConductivity: 35.3, specificHeat: 130, meltingPoint: 600.61, youngsModulus: 16, hardness: 1.5, thermalExpansion: 28.9, electricalConductivity: 4.84 },
  "Bi": { symbol: "Bi", name: "Bismuth", atomicNumber: 83, category: "post-transition metal", density: 9.78, thermalConductivity: 7.97, specificHeat: 122, meltingPoint: 544.7, youngsModulus: 32, hardness: 2.25, thermalExpansion: 13.4, electricalConductivity: 0.92 },
};

export const COMMON_ELEMENTS = Object.keys(ELEMENTS);

export interface MaterialComposition {
  id: string;
  name: string;
  elements: { symbol: string; percentage: number }[];
  analysis?: {
    advantages: string[];
    tradeOffs: string[];
    alternatives: string;
  };
}

export interface PredictedProperties {
  density: number;
  thermalConductivity: number;
  specificHeat: number;
  meltingPoint: number;
  youngsModulus: number;
  hardness: number;
  thermalExpansion: number;
  electricalConductivity: number;
  absorptivity: number; // 0-1
  reflectivity: number; // 0-1
  absorptionCoefficient: number; // 1/cm
}

export interface MaterialTemplate {
  name: string;
  category: string;
  properties: PredictedProperties;
}

export const MATERIAL_TEMPLATES: MaterialTemplate[] = [
  // Metals
  { 
    name: "Aluminum (Pure)", 
    category: "Metals", 
    properties: { density: 2.7, thermalConductivity: 237, specificHeat: 900, meltingPoint: 933, youngsModulus: 70, hardness: 2.7, thermalExpansion: 23, electricalConductivity: 37, absorptivity: 0.1, reflectivity: 0.9, absorptionCoefficient: 150000 }
  },
  { 
    name: "Copper (Pure)", 
    category: "Metals", 
    properties: { density: 8.96, thermalConductivity: 401, specificHeat: 385, meltingPoint: 1358, youngsModulus: 110, hardness: 3.0, thermalExpansion: 16.5, electricalConductivity: 59, absorptivity: 0.05, reflectivity: 0.95, absorptionCoefficient: 160000 }
  },
  { 
    name: "Steel (304 SS)", 
    category: "Metals", 
    properties: { density: 8.0, thermalConductivity: 16.2, specificHeat: 500, meltingPoint: 1723, youngsModulus: 193, hardness: 7.0, thermalExpansion: 17.2, electricalConductivity: 1.45, absorptivity: 0.4, reflectivity: 0.6, absorptionCoefficient: 120000 }
  },
  { 
    name: "Titanium (Gr 5)", 
    category: "Metals", 
    properties: { density: 4.43, thermalConductivity: 6.7, specificHeat: 526, meltingPoint: 1923, youngsModulus: 114, hardness: 8.5, thermalExpansion: 8.6, electricalConductivity: 0.58, absorptivity: 0.35, reflectivity: 0.65, absorptionCoefficient: 130000 }
  },
  { 
    name: "Magnesium (AZ91)", 
    category: "Metals", 
    properties: { density: 1.81, thermalConductivity: 72, specificHeat: 1020, meltingPoint: 873, youngsModulus: 45, hardness: 2.5, thermalExpansion: 25, electricalConductivity: 12.5, absorptivity: 0.25, reflectivity: 0.75, absorptionCoefficient: 110000 }
  },
  { 
    name: "Nickel Alloy (IN718)", 
    category: "Metals", 
    properties: { density: 8.19, thermalConductivity: 11.4, specificHeat: 435, meltingPoint: 1570, youngsModulus: 200, hardness: 9.0, thermalExpansion: 13, electricalConductivity: 0.8, absorptivity: 0.45, reflectivity: 0.55, absorptionCoefficient: 140000 }
  },
  
  // Polymers
  { 
    name: "ABS", 
    category: "Polymers", 
    properties: { density: 1.04, thermalConductivity: 0.17, specificHeat: 1400, meltingPoint: 500, youngsModulus: 2.3, hardness: 0.5, thermalExpansion: 90, electricalConductivity: 0, absorptivity: 0.85, reflectivity: 0.15, absorptionCoefficient: 500 }
  },
  { 
    name: "Nylon 6,6", 
    category: "Polymers", 
    properties: { density: 1.14, thermalConductivity: 0.25, specificHeat: 1670, meltingPoint: 538, youngsModulus: 2.8, hardness: 0.6, thermalExpansion: 80, electricalConductivity: 0, absorptivity: 0.8, reflectivity: 0.2, absorptionCoefficient: 400 }
  },
  { 
    name: "Polycarbonate", 
    category: "Polymers", 
    properties: { density: 1.2, thermalConductivity: 0.2, specificHeat: 1200, meltingPoint: 540, youngsModulus: 2.4, hardness: 0.4, thermalExpansion: 65, electricalConductivity: 0, absorptivity: 0.75, reflectivity: 0.25, absorptionCoefficient: 300 }
  },
  { 
    name: "Epoxy", 
    category: "Polymers", 
    properties: { density: 1.15, thermalConductivity: 0.2, specificHeat: 1100, meltingPoint: 450, youngsModulus: 3.5, hardness: 0.8, thermalExpansion: 55, electricalConductivity: 0, absorptivity: 0.9, reflectivity: 0.1, absorptionCoefficient: 600 }
  },
  
  // Ceramics
  { 
    name: "Alumina (Al2O3)", 
    category: "Ceramics", 
    properties: { density: 3.95, thermalConductivity: 30, specificHeat: 880, meltingPoint: 2345, youngsModulus: 380, hardness: 9.0, thermalExpansion: 8.1, electricalConductivity: 0, absorptivity: 0.2, reflectivity: 0.8, absorptionCoefficient: 200000 }
  },
  { 
    name: "Silicon Carbide", 
    category: "Ceramics", 
    properties: { density: 3.21, thermalConductivity: 120, specificHeat: 750, meltingPoint: 3003, youngsModulus: 410, hardness: 9.5, thermalExpansion: 4.0, electricalConductivity: 0.01, absorptivity: 0.9, reflectivity: 0.1, absorptionCoefficient: 250000 }
  },
  { 
    name: "Glass (Borosilicate)", 
    category: "Ceramics", 
    properties: { density: 2.23, thermalConductivity: 1.1, specificHeat: 830, meltingPoint: 1100, youngsModulus: 64, hardness: 5.5, thermalExpansion: 3.3, electricalConductivity: 0, absorptivity: 0.1, reflectivity: 0.9, absorptionCoefficient: 10 }
  },

  // Fluids
  { 
    name: "Water", 
    category: "Fluids", 
    properties: { density: 1.0, thermalConductivity: 0.6, specificHeat: 4184, meltingPoint: 273, youngsModulus: 0, hardness: 0, thermalExpansion: 210, electricalConductivity: 0.0005, absorptivity: 0.98, reflectivity: 0.02, absorptionCoefficient: 0.1 }
  },
  { 
    name: "Air", 
    category: "Fluids", 
    properties: { density: 0.0012, thermalConductivity: 0.026, specificHeat: 1006, meltingPoint: 60, youngsModulus: 0, hardness: 0, thermalExpansion: 3400, electricalConductivity: 0, absorptivity: 0.01, reflectivity: 0.99, absorptionCoefficient: 0.00001 }
  },
  { 
    name: "Oil (Silicone)", 
    category: "Fluids", 
    properties: { density: 0.9, thermalConductivity: 0.15, specificHeat: 1600, meltingPoint: 220, youngsModulus: 0, hardness: 0, thermalExpansion: 900, electricalConductivity: 0, absorptivity: 0.7, reflectivity: 0.3, absorptionCoefficient: 0.5 }
  },
  { 
    name: "Nitrogen (Gas)", 
    category: "Fluids", 
    properties: { density: 0.0011, thermalConductivity: 0.025, specificHeat: 1040, meltingPoint: 63, youngsModulus: 0, hardness: 0, thermalExpansion: 3600, electricalConductivity: 0, absorptivity: 0.01, reflectivity: 0.99, absorptionCoefficient: 0.00001 }
  },

  // Semiconductors
  { 
    name: "Silicon (Crystal)", 
    category: "Semiconductors", 
    properties: { density: 2.33, thermalConductivity: 149, specificHeat: 700, meltingPoint: 1687, youngsModulus: 130, hardness: 7.0, thermalExpansion: 2.6, electricalConductivity: 0.0004, absorptivity: 0.6, reflectivity: 0.4, absorptionCoefficient: 1000 }
  },
  { 
    name: "Germanium", 
    category: "Semiconductors", 
    properties: { density: 5.32, thermalConductivity: 60, specificHeat: 320, meltingPoint: 1211, youngsModulus: 103, hardness: 6.0, thermalExpansion: 6.0, electricalConductivity: 0.002, absorptivity: 0.7, reflectivity: 0.3, absorptionCoefficient: 5000 }
  },
  { 
    name: "GaAs", 
    category: "Semiconductors", 
    properties: { density: 5.32, thermalConductivity: 55, specificHeat: 330, meltingPoint: 1511, youngsModulus: 85, hardness: 5.0, thermalExpansion: 5.7, electricalConductivity: 0.001, absorptivity: 0.8, reflectivity: 0.2, absorptionCoefficient: 10000 }
  },
];

export interface ResearchPaper {
  id: string;
  title: string;
  author?: string;
  year?: string;
  content: string; // Simulated content/summary
  status: 'pending' | 'learned' | 'error';
}

export interface ExtractedProperty {
  material: string;
  property: string;
  value: number;
  unit: string;
  sourceId: string; // ResearchPaper.id
}

export interface SimulationParams {
  laserPower: number; // Watts
  beamDiameter: number; // microns
  scanSpeed: number; // mm/s
  pulseDuration: number; // ms
  wavelength: number; // nm
  thickness: number; // mm
}

export interface SimulationResult {
  penetrationDepth: number;
  peakTemperature: number;
  coolingRate: number;
  hazWidth: number;
  timeTempData: { time: number; temp: number }[];
}

export interface GroundingMetadata {
  groundingChunks?: {
    web?: {
      uri: string;
      title: string;
    };
  }[];
  groundingSupports?: {
    segment: {
      startIndex?: number;
      endIndex?: number;
      text?: string;
    };
    groundingChunkIndices: number[];
    confidenceScores: number[];
  }[];
  searchEntryPoint?: {
    renderedContent: string;
  };
}
