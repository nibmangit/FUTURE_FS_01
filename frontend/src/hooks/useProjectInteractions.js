
import { useCallback, useEffect, useRef } from "react";

const SWIPE_THRESHOLD = 50;
const WHEEL_THRESHOLD = 45;
const WHEEL_COOLDOWN = 700;

const useProjectInteractions = ({
  next,
  previous,
  enabled = true,
}) => {
  const containerRef = useRef(null);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const lastWheelTime = useRef(0);

  // Keyboard navigation: left and right arrow keys.
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event) => {
      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (
          target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(
            target.tagName
          )
        )
      ) {
        return;
      }

      const container = containerRef.current;

      if (!container) return;

      const rect = container.getBoundingClientRect();
      const isVisible =
        rect.top < window.innerHeight && rect.bottom > 0;

      if (!isVisible) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previous();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [enabled, next, previous]);

  // Mobile touch start.
  const onTouchStart = useCallback((event) => {
    const touch = event.touches[0];

    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  }, []);

  // Mobile touch end.
  const onTouchEnd = useCallback(
    (event) => {
      if (
        touchStartX.current === null ||
        touchStartY.current === null
      ) {
        return;
      }

      const touch = event.changedTouches[0];

      const deltaX = touch.clientX - touchStartX.current;
      const deltaY = touch.clientY - touchStartY.current;

      touchStartX.current = null;
      touchStartY.current = null;

      // Only navigate when the gesture is clearly horizontal.
      if (
        Math.abs(deltaX) < SWIPE_THRESHOLD ||
        Math.abs(deltaX) <= Math.abs(deltaY)
      ) {
        return;
      }

      if (deltaX < 0) {
        next();
      } else {
        previous();
      }
    },
    [next, previous]
  );

  // Horizontal trackpad navigation only.
  const onWheel = useCallback(
    (event) => {
      const deltaX = event.deltaX;
      const deltaY = event.deltaY;

      // Ignore ordinary vertical mouse-wheel scrolling.
      if (
        Math.abs(deltaX) < WHEEL_THRESHOLD ||
        Math.abs(deltaX) <= Math.abs(deltaY)
      ) {
        return;
      }

      const now = Date.now();

      if (now - lastWheelTime.current < WHEEL_COOLDOWN) {
        return;
      }

      lastWheelTime.current = now;

      if (deltaX > 0) {
        next();
      } else {
        previous();
      }
    },
    [next, previous]
  );

  return {
    containerRef,
    onTouchStart,
    onTouchEnd,
    onWheel,
  };
};

export default useProjectInteractions;
