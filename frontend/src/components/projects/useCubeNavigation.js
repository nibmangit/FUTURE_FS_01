
import { useCallback, useEffect, useRef, useState } from "react";
import { PROJECT_CUBE_CONFIG } from "../../config/projectCube.config";

const useCubeNavigation = (projectCount) => {
  const config = PROJECT_CUBE_CONFIG;

  const [activeIndex, setActiveIndex] = useState(
    config.behavior.initialIndex
  );

  const [rotationAngle, setRotationAngle] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const directionRef = useRef(1);
  const animationLock = useRef(false);
  const animationTimer = useRef(null);

  const move = useCallback(
    (requestedDirection) => {
      if (animationLock.current || projectCount <= 1) return;

      let nextDirection = directionRef.current;

      let nextIndex =
        activeIndex + nextDirection * requestedDirection;

      // Reverse direction when reaching either endpoint.
      if (nextIndex >= projectCount || nextIndex < 0) {
        if (
          (nextIndex >= projectCount && config.behavior.reverseAtEnd) ||
          (nextIndex < 0 && config.behavior.reverseAtStart)
        ) {
          nextDirection *= -1;
          nextIndex =
            activeIndex + nextDirection * requestedDirection;
        } else if (config.behavior.infiniteLoop) {
          nextIndex =
            nextIndex >= projectCount ? 0 : projectCount - 1;
        } else {
          return;
        }
      }

      const actualMovement = nextIndex - activeIndex;

      animationLock.current = true;
      setIsAnimating(true);

      directionRef.current = nextDirection;
      setDirection(nextDirection);

      setActiveIndex(nextIndex);

      setRotationAngle(
        (previousAngle) =>
          previousAngle +
          actualMovement * config.geometry.rotationStep
      );

      animationTimer.current = setTimeout(() => {
        animationLock.current = false;
        setIsAnimating(false);
      }, config.animation.duration);
    },
    [activeIndex, projectCount, config]
  );

  const next = useCallback(() => {
    move(1);
  }, [move]);

  const previous = useCallback(() => {
    move(-1);
  }, [move]);

  useEffect(() => {
    return () => {
      if (animationTimer.current) {
        clearTimeout(animationTimer.current);
      }
    };
  }, []);

  return {
    activeIndex,
    rotationAngle,
    direction,
    isAnimating,
    next,
    previous,
  };
};

export default useCubeNavigation;
