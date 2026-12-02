import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Sparkles } from "lucide-react";
import RelicIdentityCard from "./RelicIdentityCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const panelVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const textColumnVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const inkRevealVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const badgeFullText = "IRON MINDED // CODE DRIVEN";
const mainHeaderWords = ["THE", "CREATOR", "BEHIND", "THE", "IRON"];

export default function About() {
  const frameRef = useRef(null);
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [isLockedGuts, setIsLockedGuts] = useState(false);
  const [typedTag, setTypedTag] = useState("");

  useEffect(() => {
    const startDelay = setTimeout(() => {
      let idx = 0;
      const interval = setInterval(() => {
        idx += 1;
        setTypedTag(badgeFullText.slice(0, idx));
        if (idx >= badgeFullText.length) {
          clearInterval(interval);
        }
      }, 42);
      return () => clearInterval(interval);
    }, 350);

    return () => clearTimeout(startDelay);
  }, []);

  const handleMouseMove = (e) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorPos({ x, y });
  };

  const showFullGuts = isLockedGuts;

  return (
    <section
      id="about"
      className="relative border-b border-iron py-10 md:py-16 overflow-hidden"
    >
      {/* Ambient Eclipse Glow */}
      <motion.div
        animate={{
          opacity: [0.12, 0.24, 0.12],
          scale: [1, 1.07, 1],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/3 right-1/4 h-[420px] w-[420px] rounded-full bg-blood/20 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Breadcrumb & Back Link */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-iron bg-charcoal/50 px-4 py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-ash"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-bone/80 hover:text-blood transition-colors"
          >
            <ArrowLeft
              size={13}
              className="text-blood transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>RETURN TO REALM</span>
          </Link>
          <motion.span
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="text-blood font-bold"
          >
            PROLOGUE // ARCHIVE 01
          </motion.span>
        </motion.div>

        {/* Section Header */}
        <div className="mb-12">
          <motion.span
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-blood"
          >
            <span className="h-1.5 w-1.5 bg-blood animate-ping" />
            CHAPTER 01 // THE STRUGGLER
          </motion.span>

          <h2 className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-bone uppercase">
            {mainHeaderWords.map((word, idx) => (
              <span key={word + idx} className="inline-block overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.1 + idx * 0.08,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${
                    word === "IRON"
                      ? "text-blood drop-shadow-[0_0_20px_rgba(163,19,32,0.65)]"
                      : ""
                  }`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.55 }}
            className="mt-2 font-heading italic text-lg sm:text-xl text-ash"
          >
            Discipline, stark contrast, and relentless iteration.
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
        >
          {/* Interactive Manga Portrait Frame */}
          <motion.div
            variants={panelVariants}
            className="manga-panel lg:col-span-5 overflow-hidden select-none"
          >
            <div className="flex items-center justify-between border-b border-iron bg-obsidian px-4 py-2.5 font-mono text-[10px] tracking-[0.2em] text-ash">
              <span>
                {isHovered || showFullGuts
                  ? "BERSERK STATE // BLACK SWORDSMAN"
                  : "ARCHIVE // REALITY FORM"}
              </span>
              <span className="text-blood font-bold">
                {isHovered || showFullGuts ? "BRAND ACTIVE" : "HOVER TO REVEAL"}
              </span>
            </div>

            <div
              ref={frameRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onMouseMove={handleMouseMove}
              onClick={() => setIsLockedGuts((prev) => !prev)}
              title="Sentuh dengan kursor atau klik untuk berubah menjadi Guts"
              className="group relative aspect-[3/4] bg-obsidian overflow-hidden cursor-crosshair"
            >
              <img
                src="/images/mutaz.jpeg"
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallback) {
                    e.currentTarget.dataset.fallback = "true";
                    e.currentTarget.src = "/mutaz.jpeg";
                  }
                }}
                alt="Mutaz Creator Portrait"
                className="absolute inset-0 h-full w-full object-cover object-[50%_72%] scale-[1.03] transition-none"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/30" />

              <div
                style={{
                  clipPath: showFullGuts
                    ? "circle(150% at 50% 50%)"
                    : isHovered
                    ? `circle(135px at ${cursorPos.x}% ${cursorPos.y}%)`
                    : "circle(0px at 50% 50%)",
                  transition: isHovered
                    ? "clip-path 0.08s ease-out"
                    : "clip-path 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="pointer-events-none absolute inset-0 z-10"
              >
                <img
                  src="/images/guts.jpg"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = "true";
                      e.currentTarget.src = "/guts.jpg";
                    }
                  }}
                  alt="Guts The Black Swordsman"
                  className="h-full w-full object-cover object-[50%_72%] scale-[1.03] contrast-125"
                />
                <div className="absolute inset-0 manga-screentone opacity-25 mix-blend-overlay" />
                <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(163,19,32,0.85)]" />
              </div>

              {isHovered && !showFullGuts && (
                <div
                  style={{
                    left: `${cursorPos.x}%`,
                    top: `${cursorPos.y}%`,
                  }}
                  className="pointer-events-none absolute z-20 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ff2438] shadow-[0_0_28px_#A31320,inset_0_0_20px_rgba(163,19,32,0.75)]"
                />
              )}

              <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between border border-iron/90 bg-obsidian/85 px-3.5 py-2 backdrop-blur-xs">
                <div>
                  <span className="block font-mono text-[9px] tracking-[0.28em] text-blood">
                    {isHovered || showFullGuts ? "THE STRUGGLER" : "BRANDED CREATOR"}
                  </span>
                  <strong className="font-display text-sm tracking-[0.2em] text-bone">
                    {isHovered || showFullGuts ? "GUTS // MUTAZ" : "MUTAZ"}
                  </strong>
                </div>
                <span className="font-mono text-[9px] tracking-[0.18em] text-ash border border-iron px-2 py-1">
                  {showFullGuts ? "CLICK: RESTORE" : "CLICK: FULL ECLIPSE"}
                </span>
              </div>
            </div>

            <div className="border-t border-iron bg-obsidian px-4 py-2.5 font-mono text-[10px] tracking-[0.2em] text-ash flex justify-between">
              <span>FIG. 01 — DUALITY OF IRON</span>
              <span className="text-bone/70">EST. 2004</span>
            </div>
          </motion.div>

          {/* Editorial Bio */}
          <motion.div
            variants={textColumnVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 lg:pl-8 space-y-6"
          >
            <motion.div
              variants={inkRevealVariants}
              className="inline-flex min-h-[24px] items-center border-l-2 border-blood pl-3 font-mono text-xs tracking-[0.22em] text-blood"
            >
              <span>{typedTag}</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
                className="ml-1 inline-block h-3.5 w-[2px] bg-[#ff2a3c]"
              />
            </motion.div>

            <motion.h3
              variants={inkRevealVariants}
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-bone"
            >
              Building digital worlds for the{" "}
              <motion.span
                animate={{
                  textShadow: [
                    "0 0 10px rgba(163,19,32,0.3)",
                    "0 0 24px rgba(255,36,56,0.85)",
                    "0 0 10px rgba(163,19,32,0.3)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative inline-block italic text-blood"
              >
                relentless &amp; curious.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: 0.85,
                    duration: 0.85,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-blood via-[#ff2a3c] to-transparent"
                  aria-hidden="true"
                />
              </motion.span>
            </motion.h3>

            <motion.p
              variants={inkRevealVariants}
              className="text-base leading-relaxed text-bone/80"
            >
              Every memorable digital product carries atmosphere. Inspired by{" "}
              <span className="text-bone font-medium border-b border-blood/50">
                dark fantasy manga panel composition
              </span>{" "}
              and brutalist architecture, I strip away decorative noise to let
              typography, contrast, and purposeful motion speak.
            </motion.p>

            <motion.p
              variants={inkRevealVariants}
              className="text-base leading-relaxed text-ash"
            >
              From initial wireframe sketches to production React systems, I
              focus on tactile micro-interactions, resilient layouts, and clean
              engineering that holds firm across every device.
            </motion.p>

            <motion.div
              variants={inkRevealVariants}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-iron"
            >
              <motion.div
                whileHover={{ y: -4, borderColor: "#A31320" }}
                transition={{ duration: 0.25 }}
                className="border border-iron bg-charcoal p-4 transition-colors"
              >
                <span className="block font-mono text-[10px] tracking-[0.2em] text-ash">
                  DISCIPLINE
                </span>
                <span className="mt-1 block font-display text-lg font-bold text-bone">
                  FRONTEND
                </span>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, borderColor: "#A31320" }}
                transition={{ duration: 0.25 }}
                className="border border-iron bg-charcoal p-4 transition-colors"
              >
                <span className="block font-mono text-[10px] tracking-[0.2em] text-ash">
                  AESTHETIC
                </span>
                <span className="mt-1 block font-display text-lg font-bold text-bone">
                  BRUTALISM
                </span>
              </motion.div>

              <motion.div
                whileHover={{ y: -4, borderColor: "#ff2a3c" }}
                transition={{ duration: 0.25 }}
                className="col-span-2 sm:col-span-1 border border-iron bg-charcoal p-4 transition-colors"
              >
                <span className="block font-mono text-[10px] tracking-[0.2em] text-ash">
                  STATUS
                </span>
                <motion.span
                  animate={{ opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="mt-1 flex items-center gap-2 font-display text-lg font-bold text-blood"
                >
                  <span className="h-2 w-2 rounded-full bg-[#ff2a3c] shadow-[0_0_8px_#ff1e32]" />
                  AVAILABLE
                </motion.span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Collector Relic Inspector Section */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 border-t border-iron pt-14"
        >
          <div className="mb-10 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-blood">
              <Sparkles size={12} />
              ARCHIVE ARTIFACT // INTERACTIVE DOSSIER
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-wide text-bone uppercase">
              STRUGGLER <span className="text-blood">RELIC CARD</span>
            </h3>
            <p className="mt-2 max-w-md font-heading italic text-base sm:text-lg text-ash">
              Gerakkan kursor untuk memantulkan kilau holografik atau klik kartu
              untuk memeriksa spesifikasi di sisi belakang.
            </p>
          </div>

          <RelicIdentityCard />
        </motion.div>
      </div>
    </section>
  );
}