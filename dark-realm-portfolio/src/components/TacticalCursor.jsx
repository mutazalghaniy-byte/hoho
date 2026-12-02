import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "motion/react";

export default function TacticalCursor() {
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringTarget, setIsHoveringTarget] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [slashes, setSlashes] = useState([]);
  const slashAngleRef = useRef(-38);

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

    const handleMouseDown = (e) => {
      setIsPressed(true);

      // Bergantian arah tebasan (kiri-atas ke kanan-bawah, lalu sebaliknya) + variasi acak
      const baseAngle = slashAngleRef.current < 0 ? 36 : -38;
      const jitter = (Math.random() - 0.5) * 18;
      const finalAngle = baseAngle + jitter;
      slashAngleRef.current = finalAngle;

      const id = Date.now() + Math.random();
      const newSlash = {
        id,
        x: e.clientX,
        y: e.clientY,
        angle: finalAngle,
        particles: Array.from({ length: 6 }, (_, i) => ({
          id: i,
          angle: finalAngle + (Math.random() - 0.5) * 70,
          distance: 35 + Math.random() * 55,
          size: 2 + Math.random() * 2.5,
        })),
      };

      setSlashes((prev) => [...prev.slice(-4), newSlash]);

      setTimeout(() => {
        setSlashes((prev) => prev.filter((item) => item.id !== id));
      }, 650);
    };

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
      {/* Efek Sayatan Pedang Saat Klik */}
      <AnimatePresence>
        {slashes.map((slash) => (
          <div
            key={slash.id}
            style={{
              left: slash.x,
              top: slash.y,
              transform: `translate(-50%, -50%) rotate(${slash.angle}deg)`,
            }}
            className="fixed h-24 w-64"
          >
            {/* 1. Kilatan Cahaya Tebasan Utama (SVG Tapered Blade Slash) */}
            <motion.svg
              viewBox="0 0 260 60"
              initial={{ opacity: 1, scaleX: 0.15 }}
              animate={{ opacity: [1, 1, 0], scaleX: [0.15, 1.15, 1.25] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full origin-left overflow-visible drop-shadow-[0_0_14px_rgba(255,30,50,0.95)]"
            >
              <defs>
                <linearGradient
                  id={`bladeGrad-${slash.id}`}
                  x1="0%"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                >
                  <stop offset="0%" stopColor="#a31320" stopOpacity="0" />
                  <stop offset="35%" stopColor="#ff1e32" stopOpacity="0.95" />
                  <stop offset="78%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="100%" stopColor="#ff2a3c" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Bentuk bilah sayatan meruncing di kedua ujung */}
              <path
                d="M 5 30 Q 130 16 255 30 Q 130 44 5 30 Z"
                fill={`url(#bladeGrad-${slash.id})`}
              />
              {/* Inti kilau putih tajam di tengah tebasan */}
              <path
                d="M 45 30 Q 145 26 240 30 Q 145 34 45 30 Z"
                fill="#ffffff"
                opacity="0.9"
              />
            </motion.svg>

            {/* 2. Bekas Luka Irisan Merah (Afterimage Scar) */}
            <motion.div
              initial={{ opacity: 0.9, scaleX: 0.2 }}
              animate={{ opacity: 0, scaleX: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="absolute top-1/2 left-4 right-4 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#ff2a3c] to-transparent shadow-[0_0_12px_#ff1e32]"
            />

            {/* 3. Percikan Darah / Bara Api dari Titik Tebasan */}
            {slash.particles.map((p) => {
              const rad = (p.angle * Math.PI) / 180;
              const tx = Math.cos(rad) * p.distance;
              const ty = Math.sin(rad) * p.distance;
              return (
                <motion.span
                  key={p.id}
                  initial={{ x: 128, y: 48, opacity: 1, scale: 1 }}
                  animate={{
                    x: 128 + tx,
                    y: 48 + ty,
                    opacity: 0,
                    scale: 0.2,
                  }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  style={{ width: p.size, height: p.size }}
                  className="absolute top-0 left-0 rounded-full bg-[#ff2a3c] shadow-[0_0_8px_#ff2a3c]"
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>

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
          scale: isPressed ? 0.5 : isHoveringTarget ? 1.4 : 1,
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
          scale: isPressed ? 0.78 : 1,
          rotate: isPressed ? 90 : isHoveringTarget ? 45 : 0,
          borderColor: isHoveringTarget
            ? "rgba(255, 42, 60, 0.95)"
            : "rgba(163, 19, 32, 0.75)",
          backgroundColor: isHoveringTarget
            ? "rgba(163, 19, 32, 0.12)"
            : "rgba(163, 19, 32, 0)",
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border shadow-[0_0_18px_rgba(163,19,32,0.45)]"
      >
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