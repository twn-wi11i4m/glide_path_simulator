import React from "react";
import { COLORS } from "../constants/config";

/**
 * Aircraft and Force Vector Component
 * Displays aircraft icon and three force vectors (lift, drag, weight)
 */
const Aircraft = ({ position, glideAngle, forces, minDrag }) => {
  const { x, y } = position;
  const angleDegrees = (-glideAngle * 180) / Math.PI;

  // Calculate drag vector length (based on ratio of current drag to minimum drag)
  const dragVectorLength = 30 + (forces.totalDrag / minDrag) * 20;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Rotate aircraft and some force vectors to match glide angle */}
      <g transform={`rotate(${angleDegrees})`}>
        {/* Aircraft SVG image */}
        <image
          href="/aircraft.svg"
          x="-40"
          y="-20"
          width="80"
          height="40"
          className="transition-transform duration-300"
        />

        {/* Lift: perpendicular to flight path, upward */}
        <g className="transition-all duration-300">
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="-60"
            stroke={COLORS.lift}
            strokeWidth="3"
            markerEnd="url(#arrow-lift)"
          />
          <text
            x="5"
            y="-50"
            fill={COLORS.lift}
            fontSize="12"
            fontWeight="bold"
          >
            Lift
          </text>
        </g>

        {/* Drag: along flight path, backward */}
        <g className="transition-all duration-300">
          <line
            x1="0"
            y1="0"
            x2={dragVectorLength}
            y2="0"
            stroke={COLORS.drag}
            strokeWidth="3"
            markerEnd="url(#arrow-drag)"
          />
          <text
            x={dragVectorLength + 5}
            y="15"
            fill={COLORS.drag}
            fontSize="12"
            fontWeight="bold"
          >
            Drag
          </text>
        </g>

        {/* Weight: vertically downward (needs counter-rotation to stay vertical) */}
        <g transform={`rotate(${(glideAngle * 180) / Math.PI})`}>
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="60"
            stroke={COLORS.weight}
            strokeWidth="3"
            markerEnd="url(#arrow-weight)"
          />
          <text
            x="5"
            y="50"
            fill={COLORS.weight}
            fontSize="12"
            fontWeight="bold"
          >
            Weight
          </text>
        </g>
      </g>
    </g>
  );
};

/**
 * Arrow Marker Definition Component
 * Provides arrow styles for SVG lines
 */
export const ArrowMarkers = () => (
  <defs>
    <marker
      id="arrow-lift"
      markerWidth="10"
      markerHeight="10"
      refX="9"
      refY="3"
      orient="auto"
    >
      <path d="M0,0 L0,6 L9,3 z" fill={COLORS.lift} />
    </marker>
    <marker
      id="arrow-drag"
      markerWidth="10"
      markerHeight="10"
      refX="9"
      refY="3"
      orient="auto"
    >
      <path d="M0,0 L0,6 L9,3 z" fill={COLORS.drag} />
    </marker>
    <marker
      id="arrow-weight"
      markerWidth="10"
      markerHeight="10"
      refX="9"
      refY="3"
      orient="auto"
    >
      <path d="M0,0 L0,6 L9,3 z" fill={COLORS.weight} />
    </marker>
  </defs>
);

export default Aircraft;
