/**
 * Activation Functions for Neural Network
 * These functions transform the aggregated input (GIN) to produce neuron output
 */

export type ActivationFunctionType = 'linear' | 'sigmoid' | 'signum' | 'tanh' | 'step';

/**
 * Linear activation function
 * f(x) = x
 */
export const linear = (x: number, threshold: number = 0, smoothing: number = 1): number => {
  return smoothing * (x - threshold);
};

/**
 * Sigmoid activation function
 * f(x) = 1 / (1 + e^(-smoothing * (x - threshold)))
 */
export const sigmoid = (x: number, threshold: number = 0, smoothing: number = 1): number => {
  return 1 / (1 + Math.exp(-smoothing * (x - threshold)));
};

/**
 * Signum (Sign) activation function
 * f(x) = -1 if x < threshold, 0 if x == threshold, 1 if x > threshold
 */
export const signum = (x: number, threshold: number = 0, smoothing: number = 1): number => {
  const adjusted = x - threshold;
  if (adjusted < 0) return -1;
  if (adjusted > 0) return 1;
  return 0;
};

/**
 * Hyperbolic tangent activation function
 * f(x) = tanh(smoothing * (x - threshold))
 */
export const tanh = (x: number, threshold: number = 0, smoothing: number = 1): number => {
  return Math.tanh(smoothing * (x - threshold));
};

/**
 * Step activation function (Heaviside)
 * f(x) = 0 if x < threshold, 1 if x >= threshold
 */
export const step = (x: number, threshold: number = 0, smoothing: number = 1): number => {
  return (x - threshold) >= 0 ? 1 : 0;
};

/**
 * Get activation function by name
 */
export const getActivationFunction = (
  type: ActivationFunctionType
): ((x: number, threshold: number, smoothing: number) => number) => {
  switch (type) {
    case 'linear':
      return linear;
    case 'sigmoid':
      return sigmoid;
    case 'signum':
      return signum;
    case 'tanh':
      return tanh;
    case 'step':
      return step;
    default:
      return linear;
  }
};

/**
 * Apply output type (binary or real)
 */
export const applyOutputType = (value: number, outputType: 'binary' | 'real'): number => {
  if (outputType === 'binary') {
    return value >= 0.5 ? 1 : 0;
  }
  return value;
};


