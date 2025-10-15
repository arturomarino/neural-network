# Neural Network Simulator - MLP

An interactive single-page web application for visualizing and understanding multilayer perceptron (MLP) neural networks with forward propagation.

![Neural Network Simulator](https://img.shields.io/badge/React-18+-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue) ![React Router](https://img.shields.io/badge/React_Router-7+-purple)

## 🎯 Features

### Single Page Interface
Everything in one place! Configure architecture, adjust inputs/weights, and visualize the network - all with **instant real-time updates**.

- **Dynamic Architecture**: Adjust neurons and layers with sliders, watch the graph update instantly
- **4 Control Tabs**: Architecture, Inputs, Weights, and Layer Configuration
- **Real-time Visualization**: See neuron values and connections update live
- **Detailed Results View**: Toggle to see complete calculation breakdown
- **No Navigation**: Everything accessible from one screen

### Neural Network Features

- **Configurable Architecture**: 1-10 input neurons, 1-3 hidden layers, 1-10 output neurons
- **5 Activation Functions**: Linear, Sigmoid, Signum, Tanh, Step
- **4 GIN Methods**: Sum, Product, Min, Max for input aggregation
- **Real-time Controls**: Adjust inputs (0-1) and weights (-2 to 2)
- **Layer Parameters**: Thresholds, smoothing factors, output types
- **Visual Feedback**: Color-coded neurons (pink=input, purple=hidden, cyan=output)

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:5173` - The app will load directly into the simulator!

### Production Build

```bash
npm run build
npm start
```

## 🎮 How to Use

### 1. Start the App
Open `http://localhost:5173` and you'll see the complete neural network simulator.

### 2. Configure Architecture (Architecture Tab)
- **Input Neurons**: Drag slider (1-10) → Graph updates instantly
- **Hidden Layers**: Drag slider (1-3) → Layers appear/disappear
- **Layer Neurons**: Adjust each layer (1-10) → Layer expands/shrinks
- **Output Neurons**: Drag slider (1-10) → Outputs change

### 3. Adjust Inputs (Inputs Tab)
- Set input values (0-1) with sliders
- Watch neurons light up with values
- Real-time propagation to outputs

### 4. Fine-tune Weights (Weights Tab)
- Select layer and neuron
- Adjust individual synaptic weights (-2 to 2)
- See immediate impact on calculations

### 5. Configure Layers (Layer Config Tab)
- Change activation functions
- Select GIN methods
- Adjust thresholds and smoothing
- Set output types (binary/real)

### 6. View Details (Show Details Toggle)
- Click "Show Details" in header
- See complete calculation breakdown
- GIN, activation, and output for each neuron
- All weights displayed

## 🎨 Interface Layout

```
┌──────────────────────────────────────────────────────┐
│  🧠 Neural Network Simulator                         │
│  [✓ Auto-run] [✓ Connections] [✓ Show Details] ...  │
├──────────────────────────┬───────────────────────────┤
│                          │ ┌──┬──┬──┬──────────────┐ │
│   Network Visualization  │ │Ar│In│We│Layer Config │ │
│                          │ └──┴──┴──┴──────────────┘ │
│   [Input] → [Hidden] →   │                           │
│             [Output]     │  • Input Neurons:    ▓ 2 │
│                          │  • Hidden Layers:    ▓ 1 │
│   Real-time updates!     │  • Layer 1 Neurons:  ▓ 3 │
│                          │  • Output Neurons:   ▓ 1 │
│                          │                           │
└──────────────────────────┴───────────────────────────┘
```

## 🧠 Neural Network Concepts

### Activation Functions
- **Linear**: `f(x) = smoothing × (x - threshold)`
- **Sigmoid**: `f(x) = 1 / (1 + e^(-smoothing × (x - threshold)))`
- **Signum**: `f(x) = sign(x - threshold)` (-1, 0, or 1)
- **Tanh**: `f(x) = tanh(smoothing × (x - threshold))`
- **Step**: `f(x) = 0 if x < threshold, 1 if x ≥ threshold`

### GIN (Global Input Node) Methods
- **Sum**: `Σ(wi × xi)` - Standard weighted sum
- **Product**: `Π(wi × xi)` - Multiplicative aggregation
- **Min**: `min(wi × xi)` - Minimum weighted input
- **Max**: `max(wi × xi)` - Maximum weighted input

### Forward Propagation Flow
1. **Input Layer** → Raw values
2. **Hidden Layers** → GIN calculation → Activation → Output
3. **Output Layer** → Final results

## 📁 Project Structure

```
app/
├── components/          # React components
│   ├── Neuron.tsx      # Neuron visualization
│   ├── Layer.tsx       # Layer of neurons
│   ├── NetworkVisualizer.tsx  # Network graph
│   ├── ControlsPanel.tsx      # Controls UI
│   └── ResultPanel.tsx        # Results display
├── pages/
│   └── Simulation.tsx  # Main (and only) page
├── utils/              # Neural network logic
│   ├── activationFunctions.ts
│   ├── ginMethods.ts
│   └── forwardPropagation.ts
├── context/
│   └── NetworkContext.tsx  # State management
├── routes.ts           # Single route config
├── root.tsx           # App root
└── app.css            # Global styles
```

## 🎨 UI Theme

**Dark theme optimized for extended use:**
- Background: `#0a0a0a`
- Cards: `#1a1a1a`
- Borders: `#333`
- Accent: Purple-blue gradients (`#667eea` to `#764ba2`)
- Input neurons: Pink-red gradient
- Output neurons: Cyan gradient

## 🛠️ Technologies

- React 18+ with Hooks
- TypeScript 5+
- React Router 7
- React Context API
- CSS3 with animations
- Vite build tool

## ✨ Key Features

✅ **Single Page App** - No navigation, everything in one place  
✅ **Instant Updates** - Change anything, see results immediately  
✅ **Full Control** - Every parameter is adjustable  
✅ **Real-time Visualization** - Watch the network compute  
✅ **Detailed Results** - Toggle to see all calculations  
✅ **Clean Architecture** - Modular, well-documented code  

## 🎓 Educational Value

Perfect for teaching:
- Forward propagation mechanics
- Impact of activation functions
- Weight influence on outputs
- Layer-by-layer computation
- Real-time neural network behavior

## 📊 Example Configurations

### XOR Problem
```
Inputs: 2
Hidden: 1 layer, 3 neurons (Sigmoid, Sum)
Output: 1 neuron (Sigmoid, Sum)
```

### Multi-class Classification
```
Inputs: 4
Hidden: 2 layers (6 neurons, 4 neurons)
Output: 3 neurons
```

### Function Approximation
```
Inputs: 1
Hidden: 2 layers (8 neurons, 6 neurons) with Tanh
Output: 1 neuron (Linear)
```

## 🎯 Controls Reference

### Header Controls
- **Auto-run**: Toggle automatic propagation
- **Connections**: Show/hide connection lines
- **Show Details**: Toggle detailed results view
- **Run**: Manual propagation (when auto-run off)
- **Reset Weights**: Reinitialize all weights randomly

### Architecture Tab
- Sliders for: inputs, layers, neurons per layer, outputs
- Changes reflect instantly in visualization

### Inputs Tab
- Sliders for each input neuron (0-1 range)
- Real-time value display

### Weights Tab
- Select layer and neuron
- Adjust individual weights (-2 to 2)
- See weight values

### Layer Config Tab
- Activation function selection
- GIN method selection
- Threshold adjustment
- Smoothing factor
- Output type (binary/real)

## 🚀 Getting Started Tutorial

1. **Load the app** at `http://localhost:5173`
2. **Architecture tab** → Drag "Input Neurons" to 2
3. Drag "Hidden Layers" to 1
4. Drag "Layer 1 Neurons" to 3
5. Drag "Output Neurons" to 1
6. **Inputs tab** → Adjust input values
7. Watch the network calculate in real-time!
8. **Layer Config tab** → Try different activation functions
9. **Weights tab** → Fine-tune connections
10. **Show Details** → See complete calculations

## 📝 Development

### Type Checking
```bash
npm run typecheck
```

### Code Structure
- Functional components with hooks
- TypeScript for type safety
- React Context for state
- Modular utility functions
- Clean separation of concerns

## 🎉 Benefits

1. **Learn Faster**: Immediate visual feedback
2. **Experiment Freely**: Change anything, see results
3. **Understand Deeply**: Watch calculations in real-time
4. **No Complexity**: Single page, simple workflow
5. **Professional**: Clean code, well-documented

## 📄 License

MIT License - Free for educational and personal use.

## 🧑‍🎓 Perfect For

- AI/ML university projects
- Neural network education
- Interactive demonstrations
- Research prototyping
- Learning forward propagation

---

Built with ❤️ for AI Education

**Single Page. Instant Updates. Complete Control.**
