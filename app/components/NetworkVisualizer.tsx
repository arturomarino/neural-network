/**
 * Network Visualizer Component
 * Displays the entire neural network with connections between layers
 */

import React, { useEffect, useRef } from 'react';
import { Layer } from './Layer';
import { useNetwork } from '../context/NetworkContext';
import './NetworkVisualizer.css';

interface NetworkVisualizerProps {
  showConnections?: boolean;
}

export const NetworkVisualizer: React.FC<NetworkVisualizerProps> = ({
  showConnections = false,
}) => {
  const { config, inputs, results, weights } = useNetwork();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Draw connections between neurons
  useEffect(() => {
    if (!showConnections || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const container = containerRef.current;
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Get all neuron elements
    const neurons = container.querySelectorAll('.neuron-circle');
    const layers = container.querySelectorAll('.layer');

    // Draw connections
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;

    layers.forEach((layer, layerIndex) => {
      if (layerIndex === layers.length - 1) return; // Skip last layer

      const currentNeurons = layer.querySelectorAll('.neuron-circle');
      const nextLayer = layers[layerIndex + 1];
      const nextNeurons = nextLayer.querySelectorAll('.neuron-circle');

      currentNeurons.forEach((currentNeuron) => {
        const currentRect = currentNeuron.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        nextNeurons.forEach((nextNeuron, nextIndex) => {
          const nextRect = nextNeuron.getBoundingClientRect();

          const x1 = currentRect.left + currentRect.width / 2 - containerRect.left;
          const y1 = currentRect.top + currentRect.height / 2 - containerRect.top;
          const x2 = nextRect.left + nextRect.width / 2 - containerRect.left;
          const y2 = nextRect.top + nextRect.height / 2 - containerRect.top;

          // Color based on weight value if available
          if (weights[layerIndex]?.[nextIndex]) {
            const weight = weights[layerIndex][nextIndex][0] || 0;
            const color = weight >= 0 ? `rgba(102, 126, 234, 1)` : `rgba(245, 87, 108, 1)`;
            ctx.strokeStyle = color;
          }

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        });
      });
    });
  }, [showConnections, inputs, results, weights, config]);

  return (
    <div className="network-visualizer" ref={containerRef}>
      {showConnections && <canvas ref={canvasRef} className="connections-canvas" />}
      
      <div className="network-layers">
        {/* Input Layer */}
        <Layer
          neurons={inputs}
          isInput={true}
          layerIndex={0}
        />

        {/* Hidden Layers */}
        {results?.layers.slice(0, -1).map((layerNeurons, index) => (
          <Layer
            key={`hidden-${index}`}
            neurons={layerNeurons}
            layerIndex={index + 1}
            layerConfig={config.hiddenLayers[index]}
          />
        ))}

        {/* Output Layer */}
        {results && results.layers.length > 0 && (
          <Layer
            neurons={results.layers[results.layers.length - 1]}
            isOutput={true}
            layerIndex={config.hiddenLayers.length + 1}
            layerConfig={config.outputLayer}
          />
        )}
      </div>
    </div>
  );
};


