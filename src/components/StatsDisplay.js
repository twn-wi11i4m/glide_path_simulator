import React from "react";
import { PHYSICS } from "../constants/config";

/**
 * Statistics Display Component
 * Displays L/D ratio and glide angle cards
 */
const StatsDisplay = ({ ldRatio, glideAngle }) => {
  const glideAngleDegrees = ((glideAngle * 180) / Math.PI).toFixed(1);
  const isOptimal = ldRatio >= PHYSICS.BEST_LD_RATIO - 0.1;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div
        className={`p-3 rounded-lg border transition-all ${
          isOptimal
            ? "bg-emerald-50 border-emerald-200"
            : "bg-slate-50 border-slate-100"
        }`}
      >
        <div className="text-xs text-slate-500 uppercase font-bold">
          L/D Ratio
        </div>
        <div
          className={`text-xl font-mono font-bold ${
            isOptimal ? "text-emerald-600" : "text-slate-800"
          }`}
        >
          {ldRatio.toFixed(1)}
        </div>
        {isOptimal && (
          <div className="text-[10px] text-emerald-600 font-medium mt-1">
            ✓ Optimal
          </div>
        )}
      </div>

      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
        <div className="text-xs text-slate-500 uppercase font-bold">
          Glide Angle
        </div>
        <div className="text-xl font-mono font-bold text-slate-800">
          {glideAngleDegrees}°
        </div>
        <div className="text-[10px] text-slate-400 font-medium mt-1">
          {glideAngleDegrees < 12 ? "Shallow Glide" : "Steep Glide"}
        </div>
      </div>
    </div>
  );
};

export default StatsDisplay;
