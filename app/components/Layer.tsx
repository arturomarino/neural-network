/**
 * Layer Component
 * Displays a layer of neurons with configuration controls
 */

import React from 'react';
import { Neuron } from './Neuron';
import type { NeuronData, LayerConfig } from '../utils/forwardPropagation';
import './Layer.css';

interface LayerProps {
  neurons: NeuronData[] | number[];
  isInput?: boolean;
  isOutput?: boolean;
  layerIndex: number;
  layerConfig?: LayerConfig;
  onNeuronClick?: (neuronIndex: number) => void;
}

export const Layer: React.FC<LayerProps> = ({
  neurons,
  isInput = false,
  isOutput = false,
  layerIndex,
  layerConfig,
  onNeuronClick,
}) => {
  return (
    <div className="layer">
      <div className="layer-title">
        {isInput && 'Input Layer'}
        {!isInput && !isOutput && `Hidden Layer ${layerIndex}`}
        {isOutput && 'Output Layer'}
      </div>
      
      {layerConfig && !isInput && (
        <div className="layer-info">
          <span>Act: {layerConfig.activationFunction}</span>
          <span>GIN: {layerConfig.ginMethod}</span>
        </div>
      )}
      
      <div className="layer-neurons">
        {neurons.map((neuron, index) => {
          if (typeof neuron === 'number') {
            // Input layer
            return (
              <Neuron
                key={index}
                value={neuron}
                isInput={true}
                label={`I${index + 1}`}
                onClick={() => onNeuronClick?.(index)}
              />
            );
          } else {
            // Hidden or output layer
            return (
              <Neuron
                key={index}
                gin={neuron.gin}
                activation={neuron.activation}
                output={neuron.output}
                isOutput={isOutput}
                label={isOutput ? `O${index + 1}` : `H${layerIndex}-${index + 1}`}
                onClick={() => onNeuronClick?.(index)}
              />
            );
          }
        })}
      </div>
    </div>
  );
};

