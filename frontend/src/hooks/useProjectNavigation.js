
import { useCallback, useEffect, useState } from "react";

const useProjectNavigation = (projects = []) => {
  const totalProjects = projects.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // Keep the active index valid if the project list changes.
  useEffect(() => {
    setActiveIndex((current) =>
      totalProjects > 0 ? current % totalProjects : 0
    );
  }, [totalProjects]);

  // Move to the next project, wrapping around at the end.
  const next = useCallback(() => {
    if (totalProjects <= 1) return;

    setActiveIndex((current) => (current + 1) % totalProjects);
    setDirection(1);
  }, [totalProjects]);

  // Move to the previous project, wrapping around at the beginning.
  const previous = useCallback(() => {
    if (totalProjects <= 1) return;

    setActiveIndex(
      (current) => (current - 1 + totalProjects) % totalProjects
    );

    setDirection(-1);
  }, [totalProjects]);

  // Navigate directly to a selected project.
  // Direction follows the shortest path through the sequence.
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

      const forwardDistance =
        (targetIndex - activeIndex + totalProjects) % totalProjects;

      const backwardDistance =
        (activeIndex - targetIndex + totalProjects) % totalProjects;

      setDirection(
        forwardDistance <= backwardDistance ? 1 : -1
      );

      setActiveIndex(targetIndex);
    },
    [activeIndex, totalProjects]
  );

  return {
    activeIndex,
    activeProject: projects[activeIndex] || null,
    direction,
    totalProjects,
    next,
    previous,
    goTo,
  };
};

export default useProjectNavigation;
