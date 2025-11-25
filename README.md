# Glide Path Simulator

An interactive physics simulator for aircraft glide paths, designed to demonstrate and understand why maintaining optimal glide speed is crucial when the engine fails.

![Glide Path Simulator](https://img.shields.io/badge/React-18.2.0-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.0-38bdf8)

## 🎯 Demonstration Purpose

This simulator is designed to help pilots and aviation enthusiasts **visually understand** the physics of gliding flight:

- **Why is there an "optimal glide speed"?** Visualize the lift-to-drag (L/D) ratio curve, showing where drag is minimized at a specific speed.
- **Impact of speed deviation**: Demonstrate how flying too fast or too slow leads to steeper glide angles and shorter glide distances.
- **Force interactions**: Real-time display of how lift, drag, and gravity interact at different speeds.

## ✨ Features

### 1. Interactive Control Panel

- **Speed slider** (50-100 knots): Adjust flight speed in real-time
- **L/D ratio display**: Current lift-to-drag ratio and glide angle
- **Drag breakdown chart**:
  - Parasitic Drag (Parasitic Drag) - Increases with speed
  - Induced Drag (Induced Drag) - Decreases with speed
  - Total Drag (Total Drag) - Sum of both
  - Lift (Lift) - Approximately constant

### 2. Glide Path Visualization

- **Optimal glide path** (red dashed line): Ideal path at 75 knots (L/D = 5)
- **Current glide path** (blue dashed line): Changes dynamically based on selected speed
- **Force vector display**:
  - 🟢 Lift - Vertical upward, perpendicular to flight path
  - 🔴 Drag - Backward along flight path
  - 🟠 Weight - Always downward

### 3. Animation Demonstration

- Aircraft flies along glide path from top-right to bottom-left
- Force vectors rotate with aircraft, maintaining correct physical orientation
- Decorative trees enhance visual realism

## 🔬 Physics Model

### Drag Calculation

```
Parasitic Drag (Dp) = k1 × v²
Induced Drag (Di) = k2 / v²
Total Drag (D) = Dp + Di
```

### L/D Ratio and Glide Angle

```
L/D Ratio = Lift / Total Drag
Glide Angle θ = arctan(1 / L/D)
```

### Parameter Settings

- **Optimal glide speed**: 75 knots
- **Maximum L/D ratio**: 5 (at optimal speed)
- **Glide angle**: Approximately 11° (at optimal speed)

## 🚀 Quick Start

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Build Production Version

```bash
npm run build
```

## 🎮 Usage Instructions

1. **Adjust Speed**: Use the slider in the left control panel to select different flight speeds (50-100 knots)
2. **Observe Changes**:
   - Watch how L/D ratio and glide angle change
   - Observe changes in the drag breakdown chart
   - Note the difference between current path (blue) and optimal path (red)
3. **Start Simulation**: Click "Start Simulation" button to watch the aircraft animate along the glide path
4. **Reset**: Click "Reset" button to reset the animation

### Best Practice Tips

- Set speed to **75 knots** to see optimal glide configuration (green indicator will appear)
- Try **50 knots** (too slow) or **100 knots** (too fast) to see suboptimal glide paths
- Observe where parasitic drag and induced drag cross in the drag chart

## 📚 Learning Points

Through this simulator, you will understand:

1. **Optimal glide speed is not arbitrary**: It's the result of balancing parasitic and induced drag
2. **Too slow**: Induced drag increases dramatically (requiring higher angle of attack to generate lift)
3. **Too fast**: Parasitic drag increases dramatically (air resistance proportional to speed squared)
4. **Sweet spot**: Both drags equal, total drag minimum, L/D ratio maximum

---

**Warning**: This simulator uses a simplified physics model for educational purposes. Actual aircraft performance is influenced by many more factors (air density, weight, wing configuration, etc.).
