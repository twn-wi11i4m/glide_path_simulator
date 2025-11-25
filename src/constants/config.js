/**
 * Application Configuration Constants
 * Centralized management of all physics parameters, UI dimensions, colors, etc.
 */

// ==================== Physics Constants ====================
export const PHYSICS = {
  BEST_GLIDE_SPEED: 75, // Optimal glide speed (knots)
  MIN_SPEED: 50, // Minimum speed (knots)
  MAX_SPEED: 100, // Maximum speed (knots)
  WEIGHT: 1000, // Aircraft weight (arbitrary units)
  BEST_LD_RATIO: 5, // Optimal L/D ratio
};

// ==================== Visualization Area Dimensions ====================
export const VISUALIZATION = {
  VIEW_WIDTH: 1200, // SVG view width
  VIEW_HEIGHT: 800, // SVG view height
  START_X: 1100, // Aircraft starting X coordinate
  START_Y: 100, // Aircraft starting Y coordinate
  PATH_LENGTH: 1000, // Glide path length
};

// ==================== Chart Configuration ====================
export const CHART = {
  GRAPH_WIDTH: 300, // Chart width
  GRAPH_HEIGHT: 180, // Chart height
  PADDING: 30, // Chart padding
  MAX_GRAPH_DRAG: 400, // Maximum drag axis value (for scaling)
};

// ==================== Animation Configuration ====================
export const ANIMATION = {
  DURATION: 5000, // Animation duration (milliseconds)
};

// ==================== Color Scheme ====================
export const COLORS = {
  // Primary colors
  primary: "#3b82f6", // Blue
  success: "#10b981", // Green
  danger: "#ef4444", // Red
  warning: "#f97316", // Orange

  // Force vector colors
  lift: "#10b981", // Lift - Green
  drag: "#ef4444", // Drag - Red
  weight: "#f97316", // Weight - Orange

  // Path colors
  bestPath: "#ef4444", // Optimal path - Red
  currentPath: "#3b82f6", // Current path - Blue

  // Drag breakdown colors
  parasiteDrag: "#ef4444", // Parasitic drag - Red
  inducedDrag: "#f97316", // Induced drag - Orange
  totalDrag: "#3b82f6", // Total drag - Blue

  // UI colors
  background: "#f8fafc", // Background color
  panel: "#ffffff", // Panel white
  border: "#e2e8f0", // Border color
  text: {
    primary: "#1e293b", // Primary text
    secondary: "#64748b", // Secondary text
    muted: "#94a3b8", // Muted text
  },
};

// ==================== UI Dimensions ====================
export const UI = {
  CONTROL_PANEL_WIDTH: 480, // Control panel width (px)
  BORDER_RADIUS: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
  },
  SPACING: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
};
