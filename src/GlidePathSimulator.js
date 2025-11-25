import React, { useState, useMemo } from "react";
import ControlPanel from "./components/ControlPanel";
import VisualizationArea from "./components/VisualizationArea";
import useAnimation from "./hooks/useAnimation";
import {
  calculateForces,
  getGlideAngle,
  getPathEndPoint,
  generateGraphData,
  calculatePhysicsConstants,
} from "./utils/physics";
import { PHYSICS, VISUALIZATION } from "./constants/config";

/**
 * Main Glide Path Simulator Component
 * Coordinates all sub-components and manages application state
 */
const GlidePathSimulator = () => {
  // State management
  const [speed, setSpeed] = useState(PHYSICS.BEST_GLIDE_SPEED);

  // Calculate physics constants (computed once)
  const physicsConstants = useMemo(
    () => calculatePhysicsConstants(PHYSICS.BEST_GLIDE_SPEED, PHYSICS.WEIGHT),
    []
  );

  // Calculate forces at current speed (optimized with useMemo)
  const currentForces = useMemo(
    () => calculateForces(speed, physicsConstants),
    [speed, physicsConstants]
  );

  // Calculate forces at optimal speed
  const bestForces = useMemo(
    () => calculateForces(PHYSICS.BEST_GLIDE_SPEED, physicsConstants),
    [physicsConstants]
  );

  // Calculate glide angles
  const currentGlideAngle = useMemo(
    () => getGlideAngle(currentForces.ldRatio),
    [currentForces.ldRatio]
  );

  const bestGlideAngle = useMemo(
    () => getGlideAngle(bestForces.ldRatio),
    [bestForces.ldRatio]
  );

  // Calculate path endpoints
  const currentPathEnd = useMemo(
    () =>
      getPathEndPoint(
        VISUALIZATION.START_X,
        VISUALIZATION.START_Y,
        currentGlideAngle,
        VISUALIZATION.PATH_LENGTH
      ),
    [currentGlideAngle]
  );

  const bestPathEnd = useMemo(
    () =>
      getPathEndPoint(
        VISUALIZATION.START_X,
        VISUALIZATION.START_Y,
        bestGlideAngle,
        VISUALIZATION.PATH_LENGTH
      ),
    [bestGlideAngle]
  );

  // Generate chart data (optimized with useMemo)
  const graphData = useMemo(
    () =>
      generateGraphData(PHYSICS.MIN_SPEED, PHYSICS.MAX_SPEED, physicsConstants),
    [physicsConstants]
  );

  // Use animation hook
  const { isAnimating, aircraftPosition, handleStart, handleReset } =
    useAnimation(currentPathEnd);

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden">
      {/* Left control panel */}
      <ControlPanel
        speed={speed}
        setSpeed={setSpeed}
        isAnimating={isAnimating}
        currentForces={currentForces}
        currentGlideAngle={currentGlideAngle}
        graphData={graphData}
        onStart={handleStart}
        onReset={handleReset}
      />

      {/* Right visualization area */}
      <VisualizationArea
        aircraftPosition={aircraftPosition}
        currentGlideAngle={currentGlideAngle}
        bestGlideAngle={bestGlideAngle}
        currentPathEnd={currentPathEnd}
        bestPathEnd={bestPathEnd}
        currentForces={currentForces}
        minDrag={physicsConstants.MIN_DRAG}
        isAnimating={isAnimating}
      />
    </div>
  );
};

export default GlidePathSimulator;
