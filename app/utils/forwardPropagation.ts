/**
 * Forward Propagation Algorithm
 * Calculates outputs through the neural network layers
 */

import { getGINMethod } from './ginMethods';
import type { GINMethodType } from './ginMethods';
import { getActivationFunction, applyOutputType } from './activationFunctions';
import type { ActivationFunctionType } from './activationFunctions';

export interface NeuronData {
  gin: number;
  activation: number;
  output: number;
}

export interface LayerConfig {
  neuronCount: number;
  activationFunction: ActivationFunctionType;
  ginMethod: GINMethodType;
  threshold: number;
  smoothing: number;
  outputType: 'binary' | 'real';
}

export interface NetworkConfig {
  inputCount: number;
  hiddenLayers: LayerConfig[];
  outputLayer: LayerConfig;
}

export interface PropagationResult {
  layers: NeuronData[][];
  finalOutputs: number[];
}

/**
 * Calculate GIN for a single neuron
 */
export const calculateGIN = (
  inputs: number[],
  weights: number[],
  ginMethod: GINMethodType
): number => {
  const ginFunc = getGINMethod(ginMethod);
  return ginFunc(inputs, weights);
};

/**
 * Calculate activation for a single neuron
 */
export const calculateActivation = (
  gin: number,
  activationFunction: ActivationFunctionType,
  threshold: number,
  smoothing: number
): number => {
  const activationFunc = getActivationFunction(activationFunction);
  return activationFunc(gin, threshold, smoothing);
};

/**
 * Perform forward propagation through the entire network
 * @param inputs Array of input values
 * @param weights 3D array: [layer][neuron][weight]
 * @param config Network configuration
 * @returns Propagation results with intermediate calculations
 */
export const forwardPropagate = (
  inputs: number[],
  weights: number[][][],
  config: NetworkConfig
): PropagationResult => {
  const layers: NeuronData[][] = [];
  let currentLayerOutputs = inputs;

  // Process all hidden layers
  config.hiddenLayers.forEach((layerConfig, layerIndex) => {
    const layerNeurons: NeuronData[] = [];
    const nextLayerOutputs: number[] = [];

    for (let neuronIndex = 0; neuronIndex < layerConfig.neuronCount; neuronIndex++) {
      // Get weights for this neuron
      const neuronWeights = weights[layerIndex]?.[neuronIndex] || 
        Array(currentLayerOutputs.length).fill(0.5);

      // Calculate GIN
      const gin = calculateGIN(
        currentLayerOutputs,
        neuronWeights,
        layerConfig.ginMethod
      );

      // Calculate activation
      const activation = calculateActivation(
        gin,
        layerConfig.activationFunction,
        layerConfig.threshold,
        layerConfig.smoothing
      );

      // Apply output type
      const output = applyOutputType(activation, layerConfig.outputType);

      layerNeurons.push({ gin, activation, output });
      nextLayerOutputs.push(output);
    }

    layers.push(layerNeurons);
    currentLayerOutputs = nextLayerOutputs;
  });

  // Process output layer
  const outputLayerConfig = config.outputLayer;
  const outputLayerNeurons: NeuronData[] = [];
  const finalOutputs: number[] = [];

  for (let neuronIndex = 0; neuronIndex < outputLayerConfig.neuronCount; neuronIndex++) {
    const neuronWeights = weights[config.hiddenLayers.length]?.[neuronIndex] || 
      Array(currentLayerOutputs.length).fill(0.5);

    const gin = calculateGIN(
      currentLayerOutputs,
      neuronWeights,
      outputLayerConfig.ginMethod
    );

    const activation = calculateActivation(
      gin,
      outputLayerConfig.activationFunction,
      outputLayerConfig.threshold,
      outputLayerConfig.smoothing
    );

    const output = applyOutputType(activation, outputLayerConfig.outputType);

    outputLayerNeurons.push({ gin, activation, output });
    finalOutputs.push(output);
  }

  layers.push(outputLayerNeurons);

  return { layers, finalOutputs };
};

