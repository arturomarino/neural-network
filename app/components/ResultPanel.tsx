/**
 * Result Panel Component
 * Displays detailed calculation results for each layer and neuron
 */

import React from 'react';
import { useNetwork } from '../context/NetworkContext';
import './ResultPanel.css';

export const ResultPanel: React.FC = () => {
  const { config, inputs, weights, results } = useNetwork();

  if (!results) {
    return (
      <div className="result-panel">
        <div className="no-results">
          No results yet. Run forward propagation to see calculations.
        </div>
      </div>
    );
  }

  return (
    <div className="result-panel">
      <h2>Detailed Results</h2>

      {/* Input Layer */}
      <div className="result-section">
        <h3>Input Layer</h3>
        <div className="result-grid">
          {inputs.map((input, index) => (
            <div key={index} className="result-card">
              <div className="result-header">Input {index + 1}</div>
              <div className="result-value">Value: {input.toFixed(4)}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden Layers */}
      {config.hiddenLayers.map((layerConfig, layerIndex) => (
        <div key={layerIndex} className="result-section">
          <h3>Hidden Layer {layerIndex + 1}</h3>
          <div className="layer-config-summary">
            <span>Activation: {layerConfig.activationFunction}</span>
            <span>GIN: {layerConfig.ginMethod}</span>
            <span>Threshold: {layerConfig.threshold}</span>
            <span>Smoothing: {layerConfig.smoothing}</span>
            <span>Output: {layerConfig.outputType}</span>
          </div>
          <div className="result-grid">
            {results.layers[layerIndex]?.map((neuron, neuronIndex) => (
              <div key={neuronIndex} className="result-card">
                <div className="result-header">Neuron {neuronIndex + 1}</div>
                <div className="result-details">
                  <div className="result-row">
                    <span className="label">Weights:</span>
                    <span className="value">
                      [{weights[layerIndex]?.[neuronIndex]?.map(w => w.toFixed(2)).join(', ')}]
                    </span>
                  </div>
                  <div className="result-row">
                    <span className="label">GIN:</span>
                    <span className="value">{neuron.gin.toFixed(4)}</span>
                  </div>
                  <div className="result-row">
                    <span className="label">Activation:</span>
                    <span className="value">{neuron.activation.toFixed(4)}</span>
                  </div>
                  <div className="result-row highlight">
                    <span className="label">Output:</span>
                    <span className="value">{neuron.output.toFixed(4)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Output Layer */}
      <div className="result-section">
        <h3>Output Layer</h3>
        <div className="layer-config-summary">
          <span>Activation: {config.outputLayer.activationFunction}</span>
          <span>GIN: {config.outputLayer.ginMethod}</span>
          <span>Threshold: {config.outputLayer.threshold}</span>
          <span>Smoothing: {config.outputLayer.smoothing}</span>
          <span>Output: {config.outputLayer.outputType}</span>
        </div>
        <div className="result-grid">
          {results.layers[results.layers.length - 1]?.map((neuron, neuronIndex) => (
            <div key={neuronIndex} className="result-card output-card">
              <div className="result-header">Output {neuronIndex + 1}</div>
              <div className="result-details">
                <div className="result-row">
                  <span className="label">Weights:</span>
                  <span className="value">
                    [{weights[config.hiddenLayers.length]?.[neuronIndex]?.map(w => w.toFixed(2)).join(', ')}]
                  </span>
                </div>
                <div className="result-row">
                  <span className="label">GIN:</span>
                  <span className="value">{neuron.gin.toFixed(4)}</span>
                </div>
                <div className="result-row">
                  <span className="label">Activation:</span>
                  <span className="value">{neuron.activation.toFixed(4)}</span>
                </div>
                <div className="result-row highlight">
                  <span className="label">Final Output:</span>
                  <span className="value">{neuron.output.toFixed(4)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Final Summary */}
      <div className="result-section final-summary">
        <h3>Final Network Output</h3>
        <div className="final-outputs">
          {results.finalOutputs.map((output, index) => (
            <div key={index} className="final-output-value">
              <span className="output-label">Output {index + 1}:</span>
              <span className="output-number">{output.toFixed(6)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


