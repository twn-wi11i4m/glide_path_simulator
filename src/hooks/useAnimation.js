import { useState, useEffect, useRef } from "react";
import { ANIMATION, VISUALIZATION } from "../constants/config";

/**
 * Custom Hook: Manages aircraft animation state and control
 * @param {Object} pathEndPoint - Path endpoint coordinates {x, y}
 * @returns {Object} Animation state and control functions
 */
const useAnimation = (pathEndPoint) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [aircraftPosition, setAircraftPosition] = useState({
    x: VISUALIZATION.START_X,
    y: VISUALIZATION.START_Y,
  });

  const animationRef = useRef(null);
  const startTimeRef = useRef(null);

  // Animation loop
  useEffect(() => {
    if (isAnimating) {
      const animate = (timestamp) => {
        if (!startTimeRef.current) {
          startTimeRef.current = timestamp;
        }

        const elapsed = timestamp - startTimeRef.current;
        const progress = Math.min(elapsed / ANIMATION.DURATION, 1);

        // Linear interpolation to calculate current position
        const x =
          VISUALIZATION.START_X +
          (pathEndPoint.x - VISUALIZATION.START_X) * progress;
        const y =
          VISUALIZATION.START_Y +
          (pathEndPoint.y - VISUALIZATION.START_Y) * progress;

        setAircraftPosition({ x, y });

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          setIsAnimating(false);
          startTimeRef.current = null;
        }
      };

      animationRef.current = requestAnimationFrame(animate);

      // Cleanup function
      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }
  }, [isAnimating, pathEndPoint]);

  /**
   * Start animation
   */
  const handleStart = () => {
    setIsAnimating(true);
    setAircraftPosition({
      x: VISUALIZATION.START_X,
      y: VISUALIZATION.START_Y,
    });
    startTimeRef.current = null;
  };

  /**
   * Reset animation
   */
  const handleReset = () => {
    setIsAnimating(false);
    setAircraftPosition({
      x: VISUALIZATION.START_X,
      y: VISUALIZATION.START_Y,
    });
    startTimeRef.current = null;

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  return {
    isAnimating,
    aircraftPosition,
    handleStart,
    handleReset,
  };
};

export default useAnimation;
