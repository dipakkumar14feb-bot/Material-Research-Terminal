export interface ConvertedProperty {
  value: number;
  unit: string;
}

export type UnitSystem = 'metric' | 'imperial';

export function convertValue(key: string, value: number | undefined | null, system: UnitSystem): ConvertedProperty {
  if (value === undefined || value === null) {
    return { value: 0, unit: '' };
  }

  if (system === 'metric') {
    switch (key) {
      case 'density':
        return { value, unit: 'g/cm³' };
      case 'thermalConductivity':
        return { value, unit: 'W/m·K' };
      case 'specificHeat':
        return { value, unit: 'J/kg·K' };
      case 'meltingPoint':
        return { value, unit: 'K' };
      case 'youngsModulus':
        return { value, unit: 'GPa' };
      case 'hardness':
        return { value, unit: 'Rel. Val' };
      case 'thermalExpansion':
        return { value, unit: '10⁻⁶/K' };
      case 'electricalConductivity':
        return { value, unit: 'MS/m' };
      case 'absorptivity':
        return { value, unit: '0-1' };
      case 'reflectivity':
        return { value, unit: '0-1' };
      case 'absorptionCoefficient':
        return { value, unit: '1/cm' };
      default:
        return { value, unit: '' };
    }
  } else {
    // Imperial System Conversion
    switch (key) {
      case 'density':
        // g/cm³ to lb/in³
        return { value: value * 0.036127, unit: 'lb/in³' };
      case 'thermalConductivity':
        // W/m·K to BTU/(hr·ft·°F)
        return { value: value * 0.577789, unit: 'BTU/(hr·ft·°F)' };
      case 'specificHeat':
        // J/kg·K to BTU/(lb·°F)
        return { value: value * 0.000238846, unit: 'BTU/(lb·°F)' };
      case 'meltingPoint':
        // K to °F
        return { value: (value - 273.15) * 1.8 + 32, unit: '°F' };
      case 'youngsModulus':
        // GPa to Mpsi
        return { value: value * 0.145038, unit: 'Mpsi' };
      case 'hardness':
        // Hardness is relative dimensionless in this system
        return { value, unit: 'Rel. Val' };
      case 'thermalExpansion':
        // 10⁻⁶/K to 10⁻⁶/°F
        return { value: value * 0.555556, unit: '10⁻⁶/°F' };
      case 'electricalConductivity':
        // MS/m to % IACS (relative to raw copper 58 MS/m)
        return { value: (value / 58) * 100, unit: '% IACS' };
      case 'absorptivity':
        return { value, unit: '0-1' };
      case 'reflectivity':
        return { value, unit: '0-1' };
      case 'absorptionCoefficient':
        // 1/cm to 1/in
        return { value: value * 2.54, unit: '1/in' };
      default:
        return { value, unit: '' };
    }
  }
}
