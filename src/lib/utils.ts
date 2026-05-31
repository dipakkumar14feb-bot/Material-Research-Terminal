import {clsx, type ClassValue} from 'clsx';
import {twMerge} from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Rule of Mixtures for property estimation
 * P_avg = sum(f_i * P_i)
 */
export function estimateProperty(composition: {element: string; ratio: number}[], elementProperties: Record<string, Record<string, number>>, propertyKey: string): number {
  let total = 0;
  let weightSum = 0;

  composition.forEach(({element, ratio}) => {
    const props = elementProperties[element];
    if (props && props[propertyKey] !== undefined) {
      total += props[propertyKey] * ratio;
      weightSum += ratio;
    }
  });

  return weightSum > 0 ? total / weightSum : 0;
}
