/**
 * Network Context
 * Provides shared state for the neural network configuration and results
 */

import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { NetworkConfig, PropagationResult, LayerConfig } from '../utils/forwardPropagation';
import type { ActivationFunctionType } from '../utils/activationFunctions';
import type { GINMethodType } from '../utils/ginMethods';

interface NetworkContextType {
  // Configuration
  config: NetworkConfig;
  setConfig: (config: NetworkConfig) => void;
  updateLayerConfig: (layerIndex: number, layerConfig: Partial<LayerConfig>) => void;
  
  // Inputs and weights
  inputs: number[];
  setInputs: (inputs: number[]) => void;
  updateInput: (index: number, value: number) => void;
  
  weights: number[][][]; // [layer][neuron][weight]
  setWeights: (weights: number[][][]) => void;
  updateWeight: (layerIndex: number, neuronIndex: number, weightIndex: number, value: number) => void;
  
  // Results
  results: PropagationResult | null;
  setResults: (results: PropagationResult) => void;
  
  // Helper methods
  initializeWeights: () => void;
  resetNetwork: () => void;
}

const NetworkContext = createContext<NetworkContextType | undefined>(undefined);

export const useNetwork = () => {
  const context = useContext(NetworkContext);
  if (!context) {
    throw new Error('useNetwork must be used within a NetworkProvider');
  }
  return context;
};

interface NetworkProviderProps {
  children: ReactNode;
}

export const NetworkProvider: React.FC<NetworkProviderProps> = ({ children }) => {
  // Default configuration: 2 inputs, 1 hidden layer (3 neurons), 1 output
  const defaultConfig: NetworkConfig = {
    inputCount: 2,
    hiddenLayers: [
      {
        neuronCount: 3,
        activationFunction: 'sigmoid' as ActivationFunctionType,
        ginMethod: 'sum' as GINMethodType,
        threshold: 0,
        smoothing: 1,
        outputType: 'real' as 'real' | 'binary',
      },
    ],
    outputLayer: {
      neuronCount: 1,
      activationFunction: 'sigmoid' as ActivationFunctionType,
      ginMethod: 'sum' as GINMethodType,
      threshold: 0,
      smoothing: 1,
      outputType: 'real' as 'real' | 'binary',
    },
  };

  const [config, setConfig] = useState<NetworkConfig>(defaultConfig);
  const [inputs, setInputs] = useState<number[]>([0.5, 0.5]);
  const [weights, setWeights] = useState<number[][][]>([]);
  const [results, setResults] = useState<PropagationResult | null>(null);

  // Initialize weights based on current configuration
  const initializeWeights = () => {
    const newWeights: number[][][] = [];
    let previousLayerSize = config.inputCount;

    // Hidden layers
    config.hiddenLayers.forEach((layer) => {
      const layerWeights: number[][] = [];
      for (let i = 0; i < layer.neuronCount; i++) {
        // Initialize with zero weights
        const neuronWeights = Array(previousLayerSize).fill(0);
        layerWeights.push(neuronWeights);
      }
      newWeights.push(layerWeights);
      previousLayerSize = layer.neuronCount;
    });

    // Output layer
    const outputLayerWeights: number[][] = [];
    for (let i = 0; i < config.outputLayer.neuronCount; i++) {
      const neuronWeights = Array(previousLayerSize).fill(0);
      outputLayerWeights.push(neuronWeights);
    }
    newWeights.push(outputLayerWeights);

    setWeights(newWeights);
  };

  // Update a specific layer configuration
  const updateLayerConfig = (layerIndex: number, layerConfig: Partial<LayerConfig>) => {
    const newConfig = { ...config };
    
    if (layerIndex < config.hiddenLayers.length) {
      newConfig.hiddenLayers[layerIndex] = {
        ...newConfig.hiddenLayers[layerIndex],
        ...layerConfig,
      };
    } else {
      // Output layer
      newConfig.outputLayer = {
        ...newConfig.outputLayer,
        ...layerConfig,
      };
    }
    
    setConfig(newConfig);
  };

  // Update a single input value
  const updateInput = (index: number, value: number) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  // Update a single weight
  const updateWeight = (
    layerIndex: number,
    neuronIndex: number,
    weightIndex: number,
    value: number
  ) => {
    const newWeights = weights.map((layer, lIdx) =>
      lIdx === layerIndex
        ? layer.map((neuron, nIdx) =>
            nIdx === neuronIndex
              ? neuron.map((weight, wIdx) => (wIdx === weightIndex ? value : weight))
              : neuron
          )
        : layer
    );
    setWeights(newWeights);
  };

  // Reset network to default state
  const resetNetwork = () => {
    setConfig(defaultConfig);
    setInputs([0.5, 0.5]);
    setWeights([]);
    setResults(null);
  };

  const value: NetworkContextType = {
    config,
    setConfig,
    updateLayerConfig,
    inputs,
    setInputs,
    updateInput,
    weights,
    setWeights,
    updateWeight,
    results,
    setResults,
    initializeWeights,
    resetNetwork,
  };

  return <NetworkContext.Provider value={value}>{children}</NetworkContext.Provider>;
};

