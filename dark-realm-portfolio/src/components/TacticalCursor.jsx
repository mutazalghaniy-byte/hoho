import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function TacticalCursor() {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringTarget, setIsHoveringTarget] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring physics untuk cincin luar agar terasa taktis dan responsif
  const ringX = useSpring(cursorX, { stiffness: 380, damping: 28, mass: 0.5 });
  const ringY = useSpring(cursorY, { stiffness: 380, damping: 28, mass: 0.5 });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    setIsDesktopPointer(mediaQuery.matches);

    const handleMediaChange = (e) => setIsDesktopPointer(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);

    if (!mediaQuery.matches) {
      return () => mediaQuery.removeEventListener("change", handleMediaChange);
    }

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      const interactive = target?.closest(
        "a, button, input, textarea, select, [role='button'], [data-cursor='lock']"
      );
      setIsHoveringTarget(Boolean(interactive));
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isDesktopPointer) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {/* Titik Bidik Inti (Instan) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isPressed ? 0.6 : isHoveringTarget ? 1.4 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#ff2a3c] shadow-[0_0_10px_#ff2a3c]"
      />

      {/* Cincin Reticle Taktis (Mengikuti dengan Spring) */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          width: isHoveringTarget ? 46 : 30,
          height: isHoveringTarget ? 46 : 30,
          scale: isPressed ? 0.82 : 1,
          rotate: isHoveringTarget ? 45 : 0,
          borderColor: isHoveringTarget
            ? "rgba(255, 42, 60, 0.95)"
            : "rgba(163, 19, 32, 0.75)",
          backgroundColor: isHoveringTarget
            ? "rgba(163, 19, 32, 0.12)"
            : "rgba(163, 19, 32, 0)",
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border shadow-[0_0_18px_rgba(163,19,32,0.45)]"
      >
        {/* Crosshair Ticks di 4 sisi */}
        <span className="absolute -top-1.5 h-1.5 w-[1px] bg-[#ff2a3c]" />
        <span className="absolute -bottom-1.5 h-1.5 w-[1px] bg-[#ff2a3c]" />
        <span className="absolute -left-1.5 h-[1px] w-1.5 bg-[#ff2a3c]" />
        <span className="absolute -right-1.5 h-[1px] w-1.5 bg-[#ff2a3c]" />
      </motion.div>

      {/* Label Status LOCK saat mengarah ke elemen interaktif */}
      <motion.span
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          opacity: isVisible && isHoveringTarget ? 1 : 0,
          x: 24,
          y: 22,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 font-mono text-[8px] font-bold tracking-[0.22em] text-[#ff2a3c] drop-shadow-[0_0_6px_rgba(0,0,0,0.9)]"
      >
        [LOCK]
      </motion.span>
    </div>
  );
}