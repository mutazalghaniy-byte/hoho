import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  RotateCw,
  Shield,
  Flame,
  Terminal,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function RelicIdentityCard() {
  const cardRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  // Posisi kilau holografik mengikuti kursor
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Container 3D Perspective */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped((prev) => !prev)}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1200,
        }}
        title="Klik kartu untuk membalik sisi belakang"
        className="group relative h-[470px] w-full max-w-[350px] cursor-pointer select-none"
      >
        {/* Inner Flipper */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          {/* ==========================================
              SISI DEPAN KARTU (FRONT: COLLECTOR RELIC)
          ========================================== */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden border border-[#ff2a3c]/60 bg-gradient-to-b from-[#150c0e] via-[#0b090a] to-[#080808] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(163,19,32,0.28)]"
          >
            {/* Lapisan Kilau Holografik Dinamis */}
            <motion.div
              style={{
                background: useTransform(
                  [glareX, glareY],
                  ([x, y]) =>
                    `radial-gradient(circle at ${x} ${y}, rgba(255, 42, 60, 0.24), rgba(232, 226, 214, 0.08) 35%, transparent 70%)`
                ),
              }}
              className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Tekstur Garis Manga Halus */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(135deg,#E8E2D6_0px,#E8E2D6_1px,transparent_1px,transparent_14px)]" />

            {/* Header Kartu */}
            <div className="relative z-10 flex items-center justify-between border-b border-iron pb-3 font-mono text-[10px] tracking-[0.2em]">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#ff2a3c]">
                <Flame size={12} />
                RELIC // #001
              </span>
              <span className="border border-blood/60 bg-blood/15 px-2 py-0.5 text-[9px] text-bone">
                SSR • STRUGGLER
              </span>
            </div>

            {/* Bingkai Emblem / Potret Tengah */}
            <div className="relative z-10 my-3 flex flex-1 flex-col items-center justify-center overflow-hidden border border-iron bg-[#070606] p-4">
              {/* Cincin Sihir Berputar */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute h-44 w-44 rounded-full border border-dashed border-blood/45"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute h-32 w-32 rounded-full border border-[#ff2a3c]/40"
              />

              {/* Simbol Brand of Sacrifice Minimalis SVG */}
              <svg
                viewBox="0 0 80 110"
                className="relative z-10 h-24 w-auto drop-shadow-[0_0_16px_rgba(255,42,60,0.85)]"
                fill="none"
              >
                <path
                  d="M40 8 L40 102 M20 28 L60 66 M60 28 L20 66 M20 28 L40 8 L60 28 M24 62 L40 86 L56 62"
                  stroke="#ff2a3c"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="relative z-10 mt-3 font-display text-2xl font-extrabold tracking-[0.22em] text-bone">
                MUTAZ
              </span>
              <span className="relative z-10 mt-0.5 font-mono text-[9px] tracking-[0.25em] text-blood">
                DARK REALM ARCHITECT
              </span>
            </div>

            {/* Statistik Utama */}
            <div className="relative z-10 grid grid-cols-3 gap-2 border-y border-iron py-2.5 text-center font-mono">
              <div>
                <span className="block text-[8px] tracking-[0.18em] text-ash">
                  FRONTEND
                </span>
                <strong className="text-sm text-bone">94</strong>
              </div>
              <div className="border-x border-iron">
                <span className="block text-[8px] tracking-[0.18em] text-ash">
                  MOTION FX
                </span>
                <strong className="text-sm text-[#ff2a3c]">95</strong>
              </div>
              <div>
                <span className="block text-[8px] tracking-[0.18em] text-ash">
                  SYSTEMS
                </span>
                <strong className="text-sm text-bone">90</strong>
              </div>
            </div>

            {/* Footer Kartu Depan */}
            <div className="relative z-10 mt-3 flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-ash">
              <span>TELUKJAMBE // ID</span>
              <span className="inline-flex items-center gap-1 text-bone group-hover:text-[#ff2a3c] transition-colors">
                <RotateCw size={11} />
                CLICK TO FLIP
              </span>
            </div>
          </div>

          {/* ==========================================
              SISI BELAKANG KARTU (BACK: TACTICAL DOSSIER)
          ========================================== */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden border border-[#ff2a3c] bg-[#0a0708] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(255,42,60,0.35)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-iron pb-3 font-mono text-[10px] tracking-[0.2em] text-[#ff2a3c]">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal size={12} />
                  CODEX // SPECIFICATION
                </span>
                <span>2026</span>
              </div>

              <h4 className="mt-4 font-display text-lg font-bold tracking-wider text-bone">
                THE STRUGGLER&apos;S CREED
              </h4>

              <p className="mt-2.5 text-xs leading-relaxed text-ash">
                Memadukan presisi rekayasa perangkat lunak (C, C++, Python, Java,
                React) dengan estetika visual brutalist dan editing sinematik
                untuk membangun pengalaman digital yang berkarakter.
              </p>

              {/* Spesifikasi Ringkas */}
              <div className="mt-4 space-y-2 border-t border-iron/80 pt-3 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-ash">CLASS:</span>
                  <span className="text-bone">FRONTEND &amp; VISUAL CRAFTER</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ash">BASE:</span>
                  <span className="text-bone">WEST JAVA, INDONESIA</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ash">STATUS:</span>
                  <span className="text-[#ff2a3c] font-bold">OPEN FOR MISSIONS</span>
                </div>
              </div>
            </div>

            {/* Aksi Cepat dari Sisi Belakang Kartu */}
            <div className="space-y-2.5 pt-3 border-t border-iron">
              <Link
                to="/contact"
                onClick={(e) => e.stopPropagation()}
                className="flex w-full items-center justify-center gap-2 border border-blood bg-blood py-2.5 font-mono text-[10px] font-bold tracking-[0.2em] text-bone transition-colors hover:bg-transparent hover:text-[#ff2a3c]"
              >
                <Shield size={12} />
                <span>INITIATE CONTACT</span>
                <ArrowUpRight size={13} />
              </Link>

              <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-ash">
                <span className="inline-flex items-center gap-1">
                  <Sparkles size={10} className="text-blood" />
                  HOLOGRAPHIC RELIC
                </span>
                <span className="text-bone">TAP TO RETURN</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}