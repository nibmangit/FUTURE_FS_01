import { useCallback, useEffect, useState } from "react";

const useProjectNavigation = (projects = []) => {
  const totalProjects = projects.length;
  const stepAngle = totalProjects > 0 ? 360 / totalProjects : 0;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [rotationY, setRotationY] = useState(0);

  // Keep activeIndex valid if the project list changes.
  useEffect(() => {
    setActiveIndex((current) =>
      totalProjects > 0 ? current % totalProjects : 0
    );
  }, [totalProjects]);

  // Forward: 01 -> 02 -> ... -> 11 -> 01 (rotates continuously in -Y)
  const next = useCallback(() => {
    if (totalProjects <= 1) return;

    setDirection(1);
    setRotationY((prev) => prev - stepAngle);
    setActiveIndex((current) => (current + 1) % totalProjects);
  }, [totalProjects, stepAngle]);

  // Backward: 01 -> 11 -> ... -> 02 -> 01 (rotates continuously in +Y)
  const previous = useCallback(() => {
    if (totalProjects <= 1) return;

    setDirection(-1);
    setRotationY((prev) => prev + stepAngle);
    setActiveIndex((current) => (current - 1 + totalProjects) % totalProjects);
  }, [totalProjects, stepAngle]);

  // Direct jump via shortest circular path around the N faces.
  const goTo = useCallback(
    (targetIndex) => {
      if (
        !Number.isInteger(targetIndex) ||
        targetIndex < 0 ||
        targetIndex >= totalProjects ||
        targetIndex === activeIndex
      ) {
        return;
      }

      const forwardSteps =
        (targetIndex - activeIndex + totalProjects) % totalProjects;
      const backwardSteps =
        (activeIndex - targetIndex + totalProjects) % totalProjects;

      if (forwardSteps <= backwardSteps) {
        setDirection(1);
        setRotationY((prev) => prev - forwardSteps * stepAngle);
      } else {
        setDirection(-1);
        setRotationY((prev) => prev + backwardSteps * stepAngle);
      }

      setActiveIndex(targetIndex);
    },
    [activeIndex, totalProjects, stepAngle]
  );

  return {
    activeIndex,
    activeProject: projects[activeIndex] || null,
    direction,
    rotationY,
    stepAngle,
    totalProjects,
    next,
    previous,
    goTo,
  };
};

export default useProjectNavigation;
