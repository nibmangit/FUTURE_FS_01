import { useCallback, useMemo, useState } from "react";

const mod = (n, m) => ((n % m) + m) % m;

export const useProjectCube = (projects = []) => {
  const total = Array.isArray(projects) ? projects.length : 0;
  const [stepCount, setStepCount] = useState(0);
  const [direction, setDirection] = useState(1);

  const activeIndex = total > 0 ? mod(stepCount, total) : 0;
  const activeProject = total > 0 ? projects[activeIndex] : null;

  // Negative rotationY turns the cube clockwise so the right (+90°) face swings to front (0°)
  const rotationY = -stepCount * 90;

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setStepCount((prev) => prev + 1);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setStepCount((prev) => prev - 1);
  }, [total]);

  const goTo = useCallback(
    (targetIndex) => {
      if (total <= 1) return;
      const normalizedTarget = mod(targetIndex, total);
      const currentMod = mod(stepCount, total);
      if (normalizedTarget === currentMod) return;

      // Choose shortest circular delta (-floor(total/2) .. +floor(total/2))
      let delta = normalizedTarget - currentMod;
      const half = Math.floor(total / 2);
      if (delta > half) delta -= total;
      if (delta < -half) delta += total;

      setDirection(delta >= 0 ? 1 : -1);
      setStepCount((prev) => prev + delta);
    },
    [stepCount, total]
  );

  // Maps active, next, opposite, and previous projects onto the 4 fixed cube slots
  // at the current stepCount so every slot keeps a consistent face angle (0°, 90°, 180°, 270°).
  const cubeFaces = useMemo(() => {
    if (total === 0) return [];

    const activeSlot = mod(stepCount, 4);
    const nextSlot = mod(stepCount + 1, 4);
    const oppositeSlot = mod(stepCount + 2, 4);
    const prevSlot = mod(stepCount - 1, 4);

    const slotAssignments = [
      {
        slot: activeSlot,
        projectIndex: activeIndex,
        role: "front",
      },
      {
        slot: nextSlot,
        projectIndex: mod(activeIndex + 1, total),
        role: "next",
      },
      {
        slot: oppositeSlot,
        projectIndex: mod(activeIndex + 2, total),
        role: "opposite",
      },
      {
        slot: prevSlot,
        projectIndex: mod(activeIndex - 1, total),
        role: "prev",
      },
    ];

    return slotAssignments
      .sort((a, b) => a.slot - b.slot)
      .map(({ slot, projectIndex, role }) => ({
        slot,
        angle: slot * 90,
        projectIndex,
        project: projects[projectIndex],
        role,
        isFront: role === "front",
      }));
  }, [projects, total, stepCount, activeIndex]);

  return {
    total,
    activeIndex,
    activeProject,
    stepCount,
    direction,
    rotationY,
    cubeFaces,
    goNext,
    goPrev,
    goTo,
  };
};
