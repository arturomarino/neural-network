/**
 * GIN (Global Input Node) Methods
 * These methods aggregate inputs from previous layer neurons
 */

export type GINMethodType = 'sum' | 'product' | 'min' | 'max';

/**
 * Sum aggregation: Σ(wi * xi)
 * Adds all weighted inputs
 */
export const sum = (inputs: number[], weights: number[]): number => {
  if (inputs.length !== weights.length) {
    console.error('Inputs and weights arrays must have the same length');
    return 0;
  }
  return inputs.reduce((acc, input, i) => acc + input * weights[i], 0);
};

/**
 * Product aggregation: Π(wi * xi)
 * Multiplies all weighted inputs
 */
export const product = (inputs: number[], weights: number[]): number => {
  if (inputs.length !== weights.length) {
    console.error('Inputs and weights arrays must have the same length');
    return 0;
  }
  return inputs.reduce((acc, input, i) => acc * (input * weights[i]), 1);
};

/**
 * Min aggregation: min(wi * xi)
 * Returns the minimum weighted input
 */
export const min = (inputs: number[], weights: number[]): number => {
  if (inputs.length !== weights.length) {
    console.error('Inputs and weights arrays must have the same length');
    return 0;
  }
  const weightedInputs = inputs.map((input, i) => input * weights[i]);
  return Math.min(...weightedInputs);
};

/**
 * Max aggregation: max(wi * xi)
 * Returns the maximum weighted input
 */
export const max = (inputs: number[], weights: number[]): number => {
  if (inputs.length !== weights.length) {
    console.error('Inputs and weights arrays must have the same length');
    return 0;
  }
  const weightedInputs = inputs.map((input, i) => input * weights[i]);
  return Math.max(...weightedInputs);
};

/**
 * Get GIN method by name
 */
export const getGINMethod = (
  type: GINMethodType
): ((inputs: number[], weights: number[]) => number) => {
  switch (type) {
    case 'sum':
      return sum;
    case 'product':
      return product;
    case 'min':
      return min;
    case 'max':
      return max;
    default:
      return sum;
  }
};


