import React, { useMemo } from "react";
import { CHART, COLORS } from "../constants/config";

/**
 * Drag Polar Chart Component
 * Displays parasitic drag, induced drag, total drag, and lift curves
 */
const DragPolarChart = ({
  graphData,
  currentSpeed,
  currentForces,
  minSpeed,
  maxSpeed,
}) => {
  const { GRAPH_WIDTH, GRAPH_HEIGHT, PADDING, MAX_GRAPH_DRAG } = CHART;

  // Scaling functions - optimized with useMemo
  const scaleX = useMemo(
    () => (v) => {
      return (
        PADDING +
        ((v - minSpeed) / (maxSpeed - minSpeed)) * (GRAPH_WIDTH - 2 * PADDING)
      );
    },
    [minSpeed, maxSpeed, GRAPH_WIDTH, PADDING]
  );

  const scaleY = useMemo(
    () => (force) => {
      return (
        GRAPH_HEIGHT -
        PADDING -
        (force / MAX_GRAPH_DRAG) * (GRAPH_HEIGHT - 2 * PADDING)
      );
    },
    [GRAPH_HEIGHT, PADDING, MAX_GRAPH_DRAG]
  );

  // SVG path generator
  const createPath = (data, key) => {
    return data
      .map(
        (d, i) => `${i === 0 ? "M" : "L"} ${scaleX(d.speed)} ${scaleY(d[key])}`
      )
      .join(" ");
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
        Drag Curve & Lift Curve
      </h3>
      <div className="relative bg-white border border-slate-200 rounded-xl p-2 shadow-sm hover:shadow-md transition-shadow">
        <svg viewBox={`0 0 ${GRAPH_WIDTH} ${GRAPH_HEIGHT}`} className="w-full">
          {/* Grid and axes */}
          <line
            x1={PADDING}
            y1={GRAPH_HEIGHT - PADDING}
            x2={GRAPH_WIDTH - PADDING}
            y2={GRAPH_HEIGHT - PADDING}
            stroke={COLORS.border}
            strokeWidth="1"
          />
          <line
            x1={PADDING}
            y1={PADDING}
            x2={PADDING}
            y2={GRAPH_HEIGHT - PADDING}
            stroke={COLORS.border}
            strokeWidth="1"
          />

          {/* Axis labels */}
          <text
            x={GRAPH_WIDTH / 2}
            y={GRAPH_HEIGHT - 5}
            textAnchor="middle"
            fontSize="10"
            fill={COLORS.text.secondary}
          >
            Airspeed (knots)
          </text>
          <text
            x={10}
            y={GRAPH_HEIGHT / 2}
            transform={`rotate(-90, 10, ${GRAPH_HEIGHT / 2})`}
            textAnchor="middle"
            fontSize="10"
            fill={COLORS.text.secondary}
          >
            Force
          </text>

          {/* Drag curves */}
          <path
            d={createPath(graphData, "parasite")}
            fill="none"
            stroke={COLORS.parasiteDrag}
            strokeWidth="2"
            strokeDasharray="3,3"
          />
          <path
            d={createPath(graphData, "induced")}
            fill="none"
            stroke={COLORS.inducedDrag}
            strokeWidth="2"
            strokeDasharray="3,3"
          />
          <path
            d={createPath(graphData, "totalDrag")}
            fill="none"
            stroke={COLORS.totalDrag}
            strokeWidth="3"
          />

          {/* Lift line (constant, shown at top) */}
          <line
            x1={PADDING}
            y1={30}
            x2={GRAPH_WIDTH - PADDING}
            y2={30}
            stroke={COLORS.lift}
            strokeWidth="2"
          />
          <text
            x={GRAPH_WIDTH - PADDING}
            y={25}
            textAnchor="end"
            fontSize="10"
            fill={COLORS.lift}
          >
            Lift (approx. constant)
          </text>

          {/* Current speed marker */}
          <line
            x1={scaleX(currentSpeed)}
            y1={PADDING}
            x2={scaleX(currentSpeed)}
            y2={GRAPH_HEIGHT - PADDING}
            stroke={COLORS.text.muted}
            strokeWidth="1"
            strokeDasharray="2,2"
          />
          <circle
            cx={scaleX(currentSpeed)}
            cy={scaleY(currentForces.totalDrag)}
            r="4"
            fill={COLORS.totalDrag}
            stroke="white"
            strokeWidth="2"
          />
          <circle
            cx={scaleX(currentSpeed)}
            cy={scaleY(currentForces.parasite)}
            r="3"
            fill={COLORS.parasiteDrag}
          />
          <circle
            cx={scaleX(currentSpeed)}
            cy={scaleY(currentForces.induced)}
            r="3"
            fill={COLORS.inducedDrag}
          />
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-2 justify-center">
          <div className="flex items-center gap-1 text-[10px] text-slate-600">
            <div className="w-3 h-1 bg-blue-500 rounded-full"></div> Total Drag
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-600">
            <div className="w-3 h-1 bg-red-500 rounded-full border border-dashed"></div>{" "}
            Parasitic
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-600">
            <div className="w-3 h-1 bg-orange-500 rounded-full border border-dashed"></div>{" "}
            Induced
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-600">
            <div className="w-3 h-1 bg-green-500 rounded-full"></div> Lift
          </div>
        </div>
      </div>
    </div>
  );
};

export default DragPolarChart;
