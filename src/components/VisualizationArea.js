import React from "react";
import Aircraft, { ArrowMarkers } from "./Aircraft";
import { VISUALIZATION, COLORS } from "../constants/config";

/**
 * Visualization Area Component
 * Displays glide paths, ground, trees, and aircraft
 */
const VisualizationArea = ({
  aircraftPosition,
  currentGlideAngle,
  bestGlideAngle,
  currentPathEnd,
  bestPathEnd,
  currentForces,
  minDrag,
  isAnimating,
}) => {
  const { VIEW_WIDTH, VIEW_HEIGHT, START_X, START_Y } = VISUALIZATION;

  return (
    <div className="flex-1 relative bg-gradient-to-b from-sky-100 to-sky-50 overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(#64748b 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <svg
        className="w-full h-full"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Ground */}
        <rect
          x="0"
          y={VIEW_HEIGHT - 40}
          width={VIEW_WIDTH}
          height="40"
          fill={COLORS.success}
          opacity="0.2"
        />

        {/* Decorative trees */}
        <Trees />

        {/* Optimal glide path (reference line) */}
        <line
          x1={START_X}
          y1={START_Y}
          x2={bestPathEnd.x}
          y2={bestPathEnd.y}
          stroke={COLORS.bestPath}
          strokeWidth="2"
          strokeDasharray="8,4"
          opacity="0.4"
        />
        <text
          x={bestPathEnd.x + 10}
          y={bestPathEnd.y}
          fill={COLORS.bestPath}
          opacity="0.6"
          fontSize="12"
          fontWeight="bold"
        >
          Optimal Glide (75 knots)
        </text>

        {/* Current glide path */}
        <line
          x1={START_X}
          y1={START_Y}
          x2={currentPathEnd.x}
          y2={currentPathEnd.y}
          stroke={COLORS.currentPath}
          strokeWidth="2"
          strokeDasharray="4,4"
          opacity="0.6"
        />

        {/* Aircraft component */}
        <Aircraft
          position={isAnimating ? aircraftPosition : { x: START_X, y: START_Y }}
          glideAngle={currentGlideAngle}
          forces={currentForces}
          minDrag={minDrag}
        />

        {/* Arrow marker definitions */}
        <ArrowMarkers />
      </svg>

      {/* Legend overlay */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-white/50">
        <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">
          Force Types
        </h4>
        <div className="space-y-2 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: COLORS.lift }}
            ></div>
            Lift (counters gravity component)
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: COLORS.drag }}
            ></div>
            Drag (opposes motion)
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: COLORS.weight }}
            ></div>
            Weight (gravity)
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Tree Decoration Component
 * Renders multiple trees on the ground
 */
const Trees = () => {
  const treeData = [
    { x: 100, scale: 1.0 },
    { x: 250, scale: 1.2 },
    { x: 450, scale: 0.9 },
    { x: 650, scale: 1.0 },
    { x: 850, scale: 1.1 },
    { x: 1050, scale: 0.8 },
  ];

  return (
    <>
      {treeData.map((tree, index) => (
        <g
          key={index}
          transform={`translate(${tree.x}, 760) scale(${tree.scale})`}
        >
          {/* Tree trunk */}
          <rect x="-5" y="0" width="10" height="30" fill="#78350f" />
          {/* Tree leaves */}
          <polygon points="0,-40 -20,0 20,0" fill="#15803d" />
          <polygon points="0,-55 -15,-15 15,-15" fill="#16a34a" />
        </g>
      ))}
    </>
  );
};

export default VisualizationArea;
