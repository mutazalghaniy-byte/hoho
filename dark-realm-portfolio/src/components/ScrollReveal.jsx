import { motion } from "motion/react";

const directionOffsets = {
  up: { y: 36, x: 0 },
  down: { y: -36, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
  none: { x: 0, y: 0 },
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.55,
  amount = 0.2,
  className = "",
}) {
  const offset = directionOffsets[direction] || directionOffsets.up;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        scale: 0.97,
        filter: "blur(4px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{
        once: false, // Animasi muncul lagi saat scroll ke atas maupun ke bawah
        amount,      // Memicu animasi saat 20% elemen terlihat di layar
      }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}