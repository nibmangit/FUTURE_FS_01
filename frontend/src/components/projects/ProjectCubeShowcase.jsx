import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ProjectFaceCard from "./ProjectFaceCard";

const DRAG_THRESHOLD_PX = 6;
const DEFAULT_AUTO_ROTATE_SPEED = 8; // degrees per second

const ProjectCubeShowcase = ({
  projects = [],
  activeIndex = 0,
  activeProject,
  rotationY = 0,
  cubeFaces = [],
  autoRotate = true,
  autoRotateSpeed = DEFAULT_AUTO_ROTATE_SPEED,
  onOpen,
  onGoTo,
  onNext,
  onPrev,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const dragStartRef = useRef(null);
  const wheelAccumRef = useRef(0);
  const wheelLockRef = useRef(0);

  const [stageWidth, setStageWidth] = useState(1120);
  const [dragAngle, setDragAngle] = useState(0);
  const [autoAngle, setAutoAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const updateWidth = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0) {
        setStageWidth(rect.width);
      }
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext?.();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onNext, onPrev]);

  useEffect(() => {
    if (
      !autoRotate ||
      shouldReduceMotion ||
      projects.length <= 1 ||
      isPaused ||
      isDragging
    ) {
      return;
    }

    let frameId;
    let lastTime = performance.now();

    const tick = (now) => {
      const deltaSeconds = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (document.visibilityState === "visible") {
        setAutoAngle((prev) => (prev - autoRotateSpeed * deltaSeconds) % 360);
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [
    autoRotate,
    autoRotateSpeed,
    shouldReduceMotion,
    projects.length,
    isPaused,
    isDragging,
  ]);

  if (!Array.isArray(projects) || projects.length === 0) return null;

  const currentProject = activeProject || projects[activeIndex] || projects[0];

  if (shouldReduceMotion || projects.length === 1) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <div className="h-[410px] w-full sm:h-[440px] lg:h-[520px]">
          <ProjectFaceCard
            project={currentProject}
            index={activeIndex}
            isFront
            onOpen={onOpen}
          />
        </div>
      </div>
    );
  }

  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;

  const faceWidth = isMobile
    ? Math.max(Math.round(stageWidth * 0.9), 280)
    : isTablet
    ? Math.min(Math.round(stageWidth * 0.82), 780)
    : Math.min(Math.round(stageWidth * 0.86), 1040);

  const halfWidth = Math.round(faceWidth / 2);
  const restingPeekAngle = isMobile ? 6 : 14;
  const perspectivePx = isMobile ? 1400 : isTablet ? 1550 : 1800;

  const handlePointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("a, button")) return;

    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
      captured: false,
    };
  };

  const handlePointerMove = (event) => {
    const start = dragStartRef.current;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (!start.captured && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
      start.captured = true;
      event.currentTarget.setPointerCapture?.(start.pointerId);
      setIsDragging(true);
    }

    if (start.captured) {
      const liveDegrees = Math.max(-75, Math.min(75, (dx / faceWidth) * 90));
      setDragAngle(liveDegrees);
    }
  };

  const finishDrag = (event) => {
    const start = dragStartRef.current;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const wasDrag = start.captured || Math.hypot(dx, dy) > DRAG_THRESHOLD_PX;

    if (
      start.captured &&
      start.pointerId !== undefined &&
      event.currentTarget.hasPointerCapture?.(start.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(start.pointerId);
    }

    dragStartRef.current = null;
    setIsDragging(false);
    setDragAngle(0);

    if (wasDrag && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        onNext?.();
      } else {
        onPrev?.();
      }
    }
  };

  const handleWheel = (event) => {
    const absX = Math.abs(event.deltaX);
    const absY = Math.abs(event.deltaY);

    if (absX < 12 || absX <= absY) return;

    event.preventDefault();

    const now = Date.now();
    if (now - wheelLockRef.current < 420) return;

    wheelAccumRef.current += event.deltaX;

    if (Math.abs(wheelAccumRef.current) >= 45) {
      const goingNext = wheelAccumRef.current > 0;
      wheelAccumRef.current = 0;
      wheelLockRef.current = now;

      if (goingNext) onNext?.();
      else onPrev?.();
    }
  };

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false);
    }
  };

  const targetRotateY = rotationY + restingPeekAngle + autoAngle + dragAngle;

  return (
    <div
      ref={stageRef}
      onWheel={handleWheel}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={handleBlur}
      className="relative mx-auto w-full max-w-6xl select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-1/2 -z-10 h-60 -translate-y-1/2 rounded-full bg-gradient-to-r from-amber-500/15 via-sky-400/10 to-amber-500/15 blur-3xl sm:inset-x-10 sm:h-80"
      />

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`relative mx-auto flex h-[410px] w-full items-center justify-center overflow-x-clip py-3 sm:h-[440px] sm:py-5 lg:h-[520px] lg:py-6 ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          perspective: `${perspectivePx}px`,
          touchAction: "pan-y",
        }}
      >
        <motion.div
          animate={{
            z: -halfWidth,
            rotateY: targetRotateY,
          }}
          transition={
            isDragging
              ? { type: "tween", duration: 0.04, ease: "linear" }
              : {
                  type: "spring",
                  stiffness: 135,
                  damping: 22,
                  mass: 1.05,
                }
          }
          style={{
            position: "relative",
            width: `${faceWidth}px`,
            height: "100%",
            transformStyle: "preserve-3d",
          }}
        >
          {cubeFaces.map((face) => {
            const isNextPeek = face.role === "next";
            const isInteractiveSide = face.isFront || isNextPeek;

            return (
              <div
                key={`slot-${face.slot}`}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: `${faceWidth}px`,
                  height: "100%",
                  transform: `rotateY(${face.angle}deg) translateZ(${halfWidth}px)`,
                  backfaceVisibility: "hidden",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="relative h-full w-full">
                  <ProjectFaceCard
                    project={face.project}
                    index={face.projectIndex}
                    isFront={face.isFront}
                    onOpen={onOpen}
                    onSelectFace={onGoTo}
                  />

                  {!face.isFront && (
                    <div
                      onClick={() => onGoTo?.(face.projectIndex)}
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-2xl bg-zinc-950/35 transition-opacity duration-300 sm:rounded-3xl ${
                        isInteractiveSide
                          ? "cursor-pointer hover:bg-zinc-950/15"
                          : "pointer-events-none bg-zinc-950/60"
                      }`}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-5 flex flex-col items-center justify-between gap-3 px-1 sm:mt-6 sm:flex-row sm:gap-4">
        <div className="order-2 text-xs font-medium text-gray-400 sm:order-1 sm:text-sm">
          <span className="font-semibold text-amber-400">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>{" "}
          <span className="text-gray-500">/</span>{" "}
          <span>{String(projects.length).padStart(2, "0")}</span>
        </div>

        <div
          role="tablist"
          aria-label="Select project"
          className="order-1 flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:order-2"
        >
          {projects.map((proj, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={proj.id ?? idx}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Go to project ${idx + 1}: ${proj.title}`}
                onClick={() => onGoTo?.(idx)}
                className={`h-2 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isCurrent
                    ? "w-6 bg-amber-400"
                    : "w-2 bg-zinc-700 hover:bg-amber-400/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectCubeShowcase;
