import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const onOver = (e) => {
      const target = e.target.closest("a, button, [data-cursor='hover']");
      setHovered(Boolean(target));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:block h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-blood"
        animate={{
          x: pos.x,
          y: pos.y,
          rotate: hovered ? 45 : 0,
          scale: hovered ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 900, damping: 40, mass: 0.2 }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[70] hidden md:block h-8 w-8 -translate-x-1/2 -translate-y-1/2 border border-bone/30"
        animate={{
          x: pos.x,
          y: pos.y,
          scale: hovered ? 1.45 : 1,
          borderColor: hovered ? "#A31320" : "rgba(232, 226, 214, 0.3)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28, mass: 0.5 }}
      />
    </>
  );
}