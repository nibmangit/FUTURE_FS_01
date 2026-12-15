import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const handlePointerMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") {
        setIsHovered(false);
        return;
      }

      const interactive =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        Boolean(target.closest(".cursor-pointer, button, a"));

      setIsHovered(interactive);
    };

    const handlePointerDown = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsClicked(true);
    };

    const handlePointerUp = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsClicked(false);
    };

    const handleDragStart = (e) => {
      if (e.target?.tagName === "IMG") {
        e.preventDefault();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("dragstart", handleDragStart);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return (
    <>
      {/* 1. Center Dot (8px x 8px -> -4px offset) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full mix-blend-screen"
        style={{ marginLeft: -4, marginTop: -4 }}
        animate={{
          x: mousePos.x,
          y: mousePos.y,
          backgroundColor: isHovered ? "#facc15" : "#3b82f6",
          scale: isClicked ? 0.5 : isHovered ? 1.2 : 1,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.12 }}
      />

      {/* 2. Outer Ring (36px x 36px -> -18px offset) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-9 w-9 rounded-full border"
        style={{ marginLeft: -18, marginTop: -18 }}
        animate={{
          x: mousePos.x,
          y: mousePos.y,
          scale: isClicked ? 0.8 : isHovered ? 1.8 : 1,
          backgroundColor: isHovered
            ? "rgba(250, 204, 21, 0.08)"
            : "transparent",
          borderColor: isHovered
            ? "rgba(250, 204, 21, 0.8)"
            : "rgba(59, 130, 246, 0.4)",
        }}
        transition={{
          type: "spring",
          stiffness: isClicked ? 400 : 250,
          damping: 22,
          mass: 0.45,
        }}
      />
    </>
  );
};

export default CustomCursor;
