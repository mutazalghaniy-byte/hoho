import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const directionOffsets = {
  up: { y: 42, x: 0, skewY: 1.2 },
  down: { y: -42, x: 0, skewY: -1.2 },
  left: { x: 48, y: 0, skewY: 0 },
  right: { x: -48, y: 0, skewY: 0 },
  none: { x: 0, y: 0, skewY: 0 },
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.65,
  amount = 0.15,
  className = "",
  withSlash = true,
}) {
  const containerRef = useRef(null);
  const offset = directionOffsets[direction] || directionOffsets.up;

  // Parallax kedalaman halus mengikuti posisi scroll layar
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <motion.div
      ref={containerRef}
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        skewY: offset.skewY,
        scale: 0.965,
        filter: "blur(6px) contrast(130%)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        skewY: 0,
        scale: 1,
        filter: "blur(0px) contrast(100%)",
      }}
      viewport={{
        once: false,
        amount,
      }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative ${className}`}
    >
      {/* Garis Kilatan Tebasan Crimson saat Section Memasuki Layar */}
      {withSlash && (
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{
            scaleX: [0, 1, 1],
            opacity: [0, 0.9, 0],
          }}
          viewport={{ once: false, amount }}
          transition={{
            duration: 0.85,
            delay: delay + 0.08,
            times: [0, 0.35, 1],
            ease: [0.16, 1, 0.3, 1],
          }}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 z-20 h-[1.5px] origin-left bg-gradient-to-r from-transparent via-[#ff2a3c] to-transparent shadow-[0_0_14px_#ff1e32]"
        />
      )}

      {/* Pembungkus Konten dengan Micro-Parallax Vertikal */}
      <motion.div style={{ y: parallaxY }}>{children}</motion.div>
    </motion.div>
  );
}