/**
 * Neuron Component
 * Displays a single neuron with its GIN, activation, and output values
 */

import React from 'react';
import './Neuron.css';

interface NeuronProps {
  value?: number;
  gin?: number;
  activation?: number;
  output?: number;
  isInput?: boolean;
  isOutput?: boolean;
  label?: string;
  onClick?: () => void;
  isHighlighted?: boolean;
}

export const Neuron: React.FC<NeuronProps> = ({
  value,
  gin,
  activation,
  output,
  isInput = false,
  isOutput = false,
  label,
  onClick,
  isHighlighted = false,
}) => {
  const displayValue = isInput ? value : output;
  
  return (
    <div
      className={`neuron ${isInput ? 'neuron-input' : ''} ${isOutput ? 'neuron-output' : ''} ${
        isHighlighted ? 'neuron-highlighted' : ''
      }`}
      onClick={onClick}
      title={
        isInput
          ? `Input: ${value?.toFixed(3)}`
          : `GIN: ${gin?.toFixed(3)} | Activation: ${activation?.toFixed(3)} | Output: ${output?.toFixed(3)}`
      }
    >
      <div className="neuron-circle">
        <span className="neuron-value">{displayValue?.toFixed(2)}</span>
      </div>
      {label && <div className="neuron-label">{label}</div>}
    </div>
  );
};


