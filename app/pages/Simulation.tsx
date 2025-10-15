/**
 * Simulation Page
 * Real-time neural network visualization and control
 */

import React, { useEffect, useState } from 'react';
import { useNetwork } from '../context/NetworkContext';
import { NetworkVisualizer } from '../components/NetworkVisualizer';
import { ControlsPanel } from '../components/ControlsPanel';
import { forwardPropagate } from '../utils/forwardPropagation';
import './Simulation.css';

export default function Simulation() {
  const { config, inputs, weights, setResults, initializeWeights, setConfig, setInputs } = useNetwork();
  const [activeTab, setActiveTab] = useState<'architecture' | 'inputs' | 'weights' | 'config'>('architecture');

  // Initialize weights if not already initialized
  useEffect(() => {
    if (weights.length === 0) {
      initializeWeights();
    }
  }, []);

  // Run forward propagation automatically when inputs or weights change
  useEffect(() => {
    if (weights.length > 0) {
      runPropagation();
    }
  }, [inputs, weights, config]);

  const runPropagation = () => {
    if (weights.length === 0) {
      console.error('Weights not initialized');
      return;
    }
    
    try {
      const results = forwardPropagate(inputs, weights, config);
      setResults(results);
    } catch (error) {
      console.error('Error during forward propagation:', error);
    }
  };

  const handleReinitializeWeights = () => {
    initializeWeights();
  };

  // Architecture configuration handlers
  const handleInputCountChange = (count: number) => {
    if (count < 1 || count > 10) return;
    setConfig({
      ...config,
      inputCount: count,
    });
    setInputs(Array(count).fill(0.5));
  };

  const handleHiddenLayersCountChange = (count: number) => {
    if (count < 1 || count > 3) return;
    
    const newHiddenLayers = [...config.hiddenLayers];
    
    if (count > newHiddenLayers.length) {
      while (newHiddenLayers.length < count) {
        newHiddenLayers.push({
          neuronCount: 3,
          activationFunction: 'sigmoid',
          ginMethod: 'sum',
          threshold: 0,
          smoothing: 1,
          outputType: 'real',
        });
      }
    } else {
      newHiddenLayers.splice(count);
    }
    
    setConfig({
      ...config,
      hiddenLayers: newHiddenLayers,
    });
  };

  const handleLayerNeuronCountChange = (layerIndex: number, count: number) => {
    if (count < 1 || count > 10) return;
    
    const newHiddenLayers = [...config.hiddenLayers];
    newHiddenLayers[layerIndex] = {
      ...newHiddenLayers[layerIndex],
      neuronCount: count,
    };
    
    setConfig({
      ...config,
      hiddenLayers: newHiddenLayers,
    });
  };

  const handleOutputCountChange = (count: number) => {
    if (count < 1 || count > 10) return;
    setConfig({
      ...config,
      outputLayer: {
        ...config.outputLayer,
        neuronCount: count,
      },
    });
  };

  return (
    <div className="simulation-page">
      <div className="simulation-header">
        <div className="header-left">
          <h1>🧠 Neural Network Simulator</h1>
          <p>Configure and visualize your MLP in real-time</p>
        </div>
        <div className="header-controls">
          <button onClick={handleReinitializeWeights} className="btn-reinit">
            Reset Weights
          </button>
        </div>
      </div>

      <div className="simulation-content">
        {/* Left Panel - Network Visualization */}
        <div className="visualization-panel">
          <NetworkVisualizer showConnections={true} />
        </div>

        {/* Right Panel - Controls */}
        <div className="controls-sidebar">
          <div className="control-tabs">
            <button
              className={activeTab === 'architecture' ? 'active' : ''}
              onClick={() => setActiveTab('architecture')}
            >
              Architecture
            </button>
            <button
              className={activeTab === 'inputs' ? 'active' : ''}
              onClick={() => setActiveTab('inputs')}
            >
              Inputs
            </button>
            <button
              className={activeTab === 'weights' ? 'active' : ''}
              onClick={() => setActiveTab('weights')}
            >
              Weights
            </button>
            <button
              className={activeTab === 'config' ? 'active' : ''}
              onClick={() => setActiveTab('config')}
            >
              Layer Config
            </button>
          </div>

          <div className="control-content">
            {activeTab === 'architecture' && (
              <div className="architecture-controls">
                <h3>Network Architecture</h3>
                
                <div className="control-group-vert">
                  <label>Input Neurons (1-10)</label>
                  <div className="control-inline">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={config.inputCount}
                      onChange={(e) => handleInputCountChange(parseInt(e.target.value))}
                    />
                    <span className="control-value">{config.inputCount}</span>
                  </div>
                </div>

                <div className="control-group-vert">
                  <label>Hidden Layers (1-3)</label>
                  <div className="control-inline">
                    <input
                      type="range"
                      min="1"
                      max="3"
                      value={config.hiddenLayers.length}
                      onChange={(e) => handleHiddenLayersCountChange(parseInt(e.target.value))}
                    />
                    <span className="control-value">{config.hiddenLayers.length}</span>
                  </div>
                </div>

                {config.hiddenLayers.map((layer, index) => (
                  <div key={index} className="control-group-vert">
                    <label>Hidden Layer {index + 1} Neurons</label>
                    <div className="control-inline">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={layer.neuronCount}
                        onChange={(e) => handleLayerNeuronCountChange(index, parseInt(e.target.value))}
                      />
                      <span className="control-value">{layer.neuronCount}</span>
                    </div>
                  </div>
                ))}

                <div className="control-group-vert">
                  <label>Output Neurons (1-10)</label>
                  <div className="control-inline">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={config.outputLayer.neuronCount}
                      onChange={(e) => handleOutputCountChange(parseInt(e.target.value))}
                    />
                    <span className="control-value">{config.outputLayer.neuronCount}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab !== 'architecture' && (
              <ControlsPanel mode={activeTab as 'inputs' | 'weights' | 'config'} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

