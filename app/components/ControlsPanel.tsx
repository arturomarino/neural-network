/**
 * Controls Panel Component
 * Provides UI controls for adjusting inputs, weights, and layer parameters
 */

import React, { useState } from 'react';
import { useNetwork } from '../context/NetworkContext';
import type { ActivationFunctionType } from '../utils/activationFunctions';
import type { GINMethodType } from '../utils/ginMethods';
import './ControlsPanel.css';

interface ControlsPanelProps {
  mode?: 'inputs' | 'weights' | 'config';
}

export const ControlsPanel: React.FC<ControlsPanelProps> = ({ mode = 'inputs' }) => {
  const { config, inputs, weights, updateInput, updateWeight, updateLayerConfig } = useNetwork();
  const [selectedLayer, setSelectedLayer] = useState(0);
  const [selectedNeuron, setSelectedNeuron] = useState(0);

  const activationFunctions: ActivationFunctionType[] = ['linear', 'sigmoid', 'signum', 'tanh', 'step'];
  const ginMethods: GINMethodType[] = ['sum', 'product', 'min', 'max'];

  // Get current layer config
  const currentLayerConfig = selectedLayer < config.hiddenLayers.length
    ? config.hiddenLayers[selectedLayer]
    : config.outputLayer;

  return (
    <div className="controls-panel">
      <div className="controls-content">
        {mode === 'inputs' && (
          <div className="inputs-controls">
            <h3>Input Values</h3>
            {inputs.map((input, index) => (
              <div key={index} className="control-group">
                <label>Input {index + 1}</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={input}
                  onChange={(e) => updateInput(index, parseFloat(e.target.value))}
                />
                <span className="control-value">{input.toFixed(3)}</span>
              </div>
            ))}
          </div>
        )}

        {mode === 'weights' && (
          <div className="weights-controls">
            <h3>Synaptic Weights</h3>
            
            <div className="layer-selector">
              <label>Layer:</label>
              <select
                value={selectedLayer}
                onChange={(e) => {
                  setSelectedLayer(parseInt(e.target.value));
                  setSelectedNeuron(0);
                }}
              >
                {config.hiddenLayers.map((_, index) => (
                  <option key={index} value={index}>
                    Hidden Layer {index + 1}
                  </option>
                ))}
                <option value={config.hiddenLayers.length}>Output Layer</option>
              </select>
            </div>

            <div className="neuron-selector">
              <label>Neuron:</label>
              <select
                value={selectedNeuron}
                onChange={(e) => setSelectedNeuron(parseInt(e.target.value))}
              >
                {Array(currentLayerConfig.neuronCount)
                  .fill(0)
                  .map((_, index) => (
                    <option key={index} value={index}>
                      Neuron {index + 1}
                    </option>
                  ))}
              </select>
            </div>

            {weights[selectedLayer]?.[selectedNeuron] && (
              <div className="weights-list">
                {weights[selectedLayer][selectedNeuron].map((weight, index) => (
                  <div key={index} className="control-group">
                    <label>Weight({selectedNeuron + 1};{index + 1})</label>
                    <input
                      type="range"
                      min="-2"
                      max="2"
                      step="0.01"
                      value={weight}
                      onChange={(e) =>
                        updateWeight(selectedLayer, selectedNeuron, index, parseFloat(e.target.value))
                      }
                    />
                    <span className="control-value">{weight.toFixed(3)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {mode === 'config' && (
          <div className="config-controls">
            <h3>Layer Configuration</h3>
            
            <div className="layer-selector">
              <label>Layer:</label>
              <select
                value={selectedLayer}
                onChange={(e) => setSelectedLayer(parseInt(e.target.value))}
              >
                {config.hiddenLayers.map((_, index) => (
                  <option key={index} value={index}>
                    Hidden Layer {index + 1}
                  </option>
                ))}
                <option value={config.hiddenLayers.length}>Output Layer</option>
              </select>
            </div>

            <div className="config-group">
              <label>Activation Function</label>
              <select
                value={currentLayerConfig.activationFunction}
                onChange={(e) =>
                  updateLayerConfig(selectedLayer, {
                    activationFunction: e.target.value as ActivationFunctionType,
                  })
                }
              >
                {activationFunctions.map((func) => (
                  <option key={func} value={func}>
                    {func.charAt(0).toUpperCase() + func.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="config-group">
              <label>GIN Method</label>
              <select
                value={currentLayerConfig.ginMethod}
                onChange={(e) =>
                  updateLayerConfig(selectedLayer, {
                    ginMethod: e.target.value as GINMethodType,
                  })
                }
              >
                {ginMethods.map((method) => (
                  <option key={method} value={method}>
                    {method.charAt(0).toUpperCase() + method.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="config-group">
              <label>Threshold</label>
              <input
                type="number"
                step="0.1"
                value={currentLayerConfig.threshold}
                onChange={(e) =>
                  updateLayerConfig(selectedLayer, {
                    threshold: parseFloat(e.target.value),
                  })
                }
              />
            </div>

            <div className="config-group">
              <label>Smoothing Factor</label>
              <input
                type="number"
                step="0.1"
                value={currentLayerConfig.smoothing}
                onChange={(e) =>
                  updateLayerConfig(selectedLayer, {
                    smoothing: parseFloat(e.target.value),
                  })
                }
              />
            </div>

            <div className="config-group">
              <label>Output Type</label>
              <select
                value={currentLayerConfig.outputType}
                onChange={(e) =>
                  updateLayerConfig(selectedLayer, {
                    outputType: e.target.value as 'binary' | 'real',
                  })
                }
              >
                <option value="real">Real</option>
                <option value="binary">Binary</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

