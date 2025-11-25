/**
 * Physics Calculation Utility Functions
 * Used to calculate various forces and angles during aircraft glide
 */

/**
 * Calculate various forces at a given speed
 * @param {number} speed - Current airspeed (knots)
 * @param {Object} constants - Physics constants object
 * @returns {Object} Object containing parasite, induced, totalDrag, lift, ldRatio
 */
export const calculateForces = (speed, constants) => {
  const { K1, K2, WEIGHT } = constants;

  const parasite = K1 * Math.pow(speed, 2);
  const induced = K2 / Math.pow(speed, 2);
  const totalDrag = parasite + induced;
  const lift = WEIGHT; // Simplified model: in shallow glide, L ≈ W
  const ldRatio = lift / totalDrag;

  return { parasite, induced, totalDrag, lift, ldRatio };
};

/**
 * Calculate glide angle based on L/D ratio
 * @param {number} ldRatio - Lift-to-drag ratio
 * @returns {number} Glide angle (radians)
 */
export const getGlideAngle = (ldRatio) => {
  return Math.atan(1 / ldRatio);
};

/**
 * Calculate glide path endpoint coordinates
 * @param {number} startX - Starting X coordinate
 * @param {number} startY - Starting Y coordinate
 * @param {number} angle - Glide angle (radians)
 * @param {number} length - Path length
 * @returns {Object} {x, y} Endpoint coordinates
 */
export const getPathEndPoint = (startX, startY, angle, length) => {
  return {
    x: startX - Math.cos(angle) * length,
    y: startY + Math.sin(angle) * length,
  };
};

/**
 * Generate array of chart data points
 * @param {number} minSpeed - Minimum speed
 * @param {number} maxSpeed - Maximum speed
 * @param {Object} constants - Physics constants
 * @returns {Array} Array of chart data points
 */
export const generateGraphData = (minSpeed, maxSpeed, constants) => {
  const data = [];
  for (let v = minSpeed; v <= maxSpeed; v += 1) {
    data.push({ speed: v, ...calculateForces(v, constants) });
  }
  return data;
};

/**
 * Calculate physics constants K1 and K2
 * Based on the condition that parasitic drag = induced drag at optimal glide speed
 * @param {number} bestGlideSpeed - Optimal glide speed
 * @param {number} weight - Aircraft weight
 * @returns {Object} {K1, K2, MIN_DRAG, PARASITE_AT_BEST, INDUCED_AT_BEST}
 */
export const calculatePhysicsConstants = (bestGlideSpeed, weight) => {
  const MIN_DRAG = weight / 5; // At optimal glide L/D = 5
  const PARASITE_AT_BEST = MIN_DRAG / 2;
  const INDUCED_AT_BEST = MIN_DRAG / 2;

  // Dp = k1 * v^2  => k1 = PARASITE_AT_BEST / bestGlideSpeed^2
  const K1 = PARASITE_AT_BEST / Math.pow(bestGlideSpeed, 2);
  // Di = k2 / v^2  => k2 = INDUCED_AT_BEST * bestGlideSpeed^2
  const K2 = INDUCED_AT_BEST * Math.pow(bestGlideSpeed, 2);

  return {
    K1,
    K2,
    WEIGHT: weight,
    MIN_DRAG,
    PARASITE_AT_BEST,
    INDUCED_AT_BEST,
  };
};
