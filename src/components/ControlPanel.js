import React from "react";
import { Play, Pause, RotateCcw, Info } from "lucide-react";
import DragPolarChart from "./DragPolarChart";
import StatsDisplay from "./StatsDisplay";
import { PHYSICS } from "../constants/config";

/**
 * Control Panel Component
 * Contains speed controls, statistics, charts, and action buttons
 */
const ControlPanel = ({
  speed,
  setSpeed,
  isAnimating,
  currentForces,
  currentGlideAngle,
  graphData,
  onStart,
  onReset,
}) => {
  const { MIN_SPEED, MAX_SPEED, BEST_GLIDE_SPEED } = PHYSICS;
  const isAtBestSpeed = speed === BEST_GLIDE_SPEED;

  return (
    <div className="w-[480px] flex-shrink-0 bg-white border-r border-slate-200 flex flex-col h-full shadow-lg z-10">
      {/* Title area */}
      <div className="p-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <h1 className="text-2xl font-bold tracking-tight">Glide Path</h1>
        <p className="text-slate-400 text-sm mt-1">Physics Simulator</p>
      </div>

      {/* Main content area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Speed control */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <label className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Airspeed
            </label>
            <span className="text-2xl font-mono font-bold text-blue-600">
              {speed} <span className="text-sm text-slate-400">knots</span>
            </span>
          </div>

          <input
            type="range"
            min={MIN_SPEED}
            max={MAX_SPEED}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-blue-700 transition-all"
            disabled={isAnimating}
          />

          <div className="flex justify-between text-xs text-slate-400 font-mono">
            <span>{MIN_SPEED} knots</span>
            <span className="text-blue-600 font-bold">
              {BEST_GLIDE_SPEED} knots
            </span>
            <span>{MAX_SPEED} knots</span>
          </div>

          {/* Optimal speed indicator */}
          {isAtBestSpeed && (
            <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-2 rounded-md text-sm font-medium border border-emerald-200 animate-pulse">
              <Info size={16} /> Optimal glide speed
            </div>
          )}
        </div>

        {/* Drag polar chart */}
        <DragPolarChart
          graphData={graphData}
          currentSpeed={speed}
          currentForces={currentForces}
          minSpeed={MIN_SPEED}
          maxSpeed={MAX_SPEED}
        />

        {/* Statistics */}
        <StatsDisplay
          ldRatio={currentForces.ldRatio}
          glideAngle={currentGlideAngle}
        />
      </div>

      {/* Bottom action buttons */}
      <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
        <button
          onClick={onStart}
          disabled={isAnimating}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
        >
          {isAnimating ? <Pause size={20} /> : <Play size={20} />}
          {isAnimating ? "Simulating..." : "Start Simulation"}
        </button>

        <button
          onClick={onReset}
          className="w-full bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-xl border border-slate-200 flex items-center justify-center gap-2 transition-all hover:shadow-md active:scale-[0.98]"
        >
          <RotateCcw size={20} /> Reset
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
