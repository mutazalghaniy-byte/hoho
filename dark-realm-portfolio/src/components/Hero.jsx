import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDownRight, Sparkles, Radio, RotateCw } from "lucide-react";
import { staggerContainer, inkFade } from "../animations/variants";

const risingEmbers = [
  { id: 1, left: "16%", size: 3.5, duration: 3.4, delay: 0.1 },
  { id: 2, left: "28%", size: 2.5, duration: 4.2, delay: 0.9 },
  { id: 3, left: "44%", size: 4.5, duration: 3.1, delay: 0.4 },
  { id: 4, left: "58%", size: 3, duration: 4.6, delay: 1.5 },
  { id: 5, left: "72%", size: 3.5, duration: 3.5, delay: 0.7 },
  { id: 6, left: "84%", size: 2.5, duration: 4.0, delay: 1.9 },
];

const crimsonSmokePlumes = [
  { id: 1, x: -35, y: 20, size: 150, duration: 5.5, delay: 0 },
  { id: 2, x: 40, y: -15, size: 170, duration: 6.2, delay: 1.4 },
  { id: 3, x: -15, y: 65, size: 140, duration: 4.8, delay: 2.3 },
];

const roleTitles = [
  "DEVELOPER & DARK ARCHITECT",
  "FRONTEND IRONCRAFTER",
  "MANGA-INSPIRED UI ENGINEER",
  "BRUTALIST VISUAL STORYTELLER",
];

const quoteFullText =
  "“Between shadow and iron, every interface is carved with unyielding intent.”";

export default function Hero() {
  const panelRef = useRef(null);

  // State untuk membalik Kartu Tarot (Depan: Pedang 3D, Belakang: Foto Anda)
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // State untuk Typewriter Role (Mengetik & Menghapus Bergantian)
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [isDeletingRole, setIsDeletingRole] = useState(false);

  // State untuk Typewriter Quote (Mengetik Kutipan)
  const [typedQuote, setTypedQuote] = useState("");

  // State Jam Lokal WIB (UTC+7)
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const formatter = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setLocalTime(formatter.format(new Date()));
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  useEffect(() => {
    const currentRole = roleTitles[roleIndex];
    const typingSpeed = isDeletingRole ? 32 : 65;

    const timer = setTimeout(() => {
      if (!isDeletingRole) {
        if (typedRole.length < currentRole.length) {
          setTypedRole(currentRole.slice(0, typedRole.length + 1));
        } else {
          setTimeout(() => setIsDeletingRole(true), 1800);
        }
      } else {
        if (typedRole.length > 0) {
          setTypedRole(currentRole.slice(0, typedRole.length - 1));
        } else {
          setIsDeletingRole(false);
          setRoleIndex((prev) => (prev + 1) % roleTitles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedRole, isDeletingRole, roleIndex]);

  useEffect(() => {
    const startDelay = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        i += 1;
        setTypedQuote(quoteFullText.slice(0, i));
        if (i >= quoteFullText.length) {
          clearInterval(interval);
        }
      }, 28);
      return () => clearInterval(interval);
    }, 650);

    return () => clearTimeout(startDelay);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  // Efek 3D Parallax & Tilt Pedang Dragon Slayer (Sisi Depan)
  const eclipseX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const eclipseY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const swordX = useTransform(smoothX, [-0.5, 0.5], [22, -22]);
  const swordY = useTransform(smoothY, [-0.5, 0.5], [16, -16]);
  const swordRotateY = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const swordRotateX = useTransform(smoothY, [-0.5, 0.5], [18, -18]);
  const swordRotateZ = useTransform(smoothX, [-0.5, 0.5], [-16, -8]);
  const panelRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const panelRotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handlePanelMouseMove = (e) => {
    if (!panelRef.current || isCardFlipped) return;
    const rect = panelRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePanelMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleFlipCard = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsCardFlipped((prev) => !prev);
  };

  const titleLine1 = "FORGING IN".split("");
  const titleEclipse = "ECLIPSE.".split("");

  return (
    <section
      id="home"
      className="relative border-b border-iron overflow-hidden"
    >
      {/* Ambient Eclipse Crimson Aura */}
      <motion.div
        animate={{
          opacity: [0.16, 0.3, 0.16],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[540px] w-[540px] rounded-full bg-blood blur-[165px]"
        aria-hidden="true"
      />

      {/* Diagonal Manga Speed Lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[repeating-linear-gradient(135deg,#E8E2D6_0px,#E8E2D6_1px,transparent_1px,transparent_40px)]"
        aria-hidden="true"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 md:px-14 pt-32 pb-20 md:pt-36 md:pb-28"
      >
        {/* Top Manga Editorial Metadata Strip */}
        <motion.div
          variants={inkFade}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-iron bg-charcoal/50 px-4 py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-ash"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 bg-blood animate-ping" />
            CHRONICLE // VOL. 01 — THE STRUGGLER
          </span>
          <motion.span
            animate={{ opacity: [0.7, 1, 0.5, 1, 0.7] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-blood font-bold"
          >
            36° 12′ 08″ N // INTERSTICE REALM
          </motion.span>
          <span className="hidden sm:inline-flex items-center gap-2 text-bone/80">
            <Radio size={12} className="text-blood animate-pulse" />
            WIB {localTime || "00:00:00"} // EDITION 2026
          </span>
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Animated Typography & CTA */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* 1. TYPEWRITER BADGE */}
              <motion.div
                variants={inkFade}
                className="mb-6 inline-flex min-h-[34px] items-center gap-2.5 border border-iron bg-charcoal px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-bone shadow-[0_0_20px_rgba(163,19,32,0.18)]"
              >
                <span className="h-2 w-2 bg-blood animate-pulse" />
                <span>{typedRole}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
                  className="inline-block h-3.5 w-[2px] bg-[#ff2a3c]"
                  aria-hidden="true"
                />
              </motion.div>

              {/* 2. STAGGERED SLASH-IN HEADING + BERSERK GLITCH PULSE */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-[4.5rem] font-extrabold leading-[1.04] tracking-tight text-bone uppercase">
                <span className="block overflow-hidden">
                  {titleLine1.map((char, idx) => (
                    <motion.span
                      key={`l1-${idx}`}
                      initial={{ opacity: 0, y: 38, rotateX: -75 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.035,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </span>

                <span className="block mt-1">
                  <motion.span
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
                    className="inline-block mr-3 sm:mr-4"
                  >
                    THE
                  </motion.span>

                  <motion.span
                    animate={{
                      textShadow: [
                        "0 0 18px rgba(163,19,32,0.55)",
                        "0 0 36px rgba(255,30,50,0.95)",
                        "0 0 18px rgba(163,19,32,0.55)",
                      ],
                      x: [0, -1.5, 1.5, 0],
                    }}
                    transition={{
                      textShadow: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
                      x: { duration: 0.25, repeat: Infinity, repeatDelay: 4.5 },
                    }}
                    className="relative inline-block text-blood"
                  >
                    {titleEclipse.map((char, idx) => (
                      <motion.span
                        key={`ec-${idx}`}
                        initial={{ opacity: 0, y: -32, scale: 1.3 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          delay: 0.48 + idx * 0.045,
                          duration: 0.4,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    ))}

                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        delay: 0.85,
                        duration: 0.85,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute -bottom-1.5 left-0 h-[2.5px] w-full origin-left bg-gradient-to-r from-blood via-[#ff2a3c] to-transparent shadow-[0_0_12px_#A31320]"
                      aria-hidden="true"
                    />
                  </motion.span>
                </span>
              </h1>

              {/* 3. TYPEWRITER QUOTE */}
              <motion.p
                initial={{ opacity: 0, borderColor: "rgba(163,19,32,0)" }}
                animate={{ opacity: 1, borderColor: "#A31320" }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="mt-6 min-h-[3.6rem] border-l-2 border-blood pl-4 font-heading italic text-xl sm:text-2xl text-bone/95 max-w-lg"
              >
                {typedQuote}
                {typedQuote.length < quoteFullText.length && (
                  <span className="ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-[#ff2a3c] animate-pulse" />
                )}
              </motion.p>

              {/* 4. BLUR-TO-SHARP & SHIMMER HIGHLIGHT BIO */}
              <motion.p
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.95, duration: 0.75, ease: "easeOut" }}
                className="mt-4 text-sm sm:text-base leading-relaxed text-ash max-w-md"
              >
                I&apos;m{" "}
                <motion.strong
                  animate={{
                    color: ["#e8e2d6", "#ff3b4e", "#e8e2d6"],
                  }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="font-semibold text-bone underline decoration-blood/70 underline-offset-4"
                >
                  Mutaz
                </motion.strong>{" "}
                — a frontend engineer and visual storyteller crafting brutalist,
                manga-inspired digital experiences built to endure.
              </motion.p>
            </div>

            {/* Action Buttons + Bottom Spec Strip */}
            <div className="mt-9 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.15, duration: 0.55 }}
                className="flex flex-wrap items-center gap-4"
              >
                <a
                  href="#mountain"
                  className="group relative inline-flex items-center gap-3 overflow-hidden border border-blood bg-blood px-6 py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-bone transition-all hover:bg-transparent hover:shadow-[0_0_32px_rgba(163,19,32,0.65)]"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                  <span>ENTER THE CHRONICLES</span>
                  <ArrowDownRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </a>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 border border-iron bg-charcoal px-6 py-3.5 font-mono text-xs tracking-[0.2em] text-bone/85 transition-colors hover:border-blood hover:text-bone"
                >
                  <span>READ PROLOGUE</span>
                </Link>
              </motion.div>

              <motion.div
                variants={inkFade}
                className="flex items-center justify-between border-t border-iron/70 pt-4 font-mono text-[10px] tracking-[0.22em] text-ash"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles size={12} className="text-blood" />
                  STEEL // REACT + MOTION
                </span>
                <motion.span
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  className="text-bone/70"
                >
                  SCROLL TO DESCEND ↓
                </motion.span>
              </motion.div>
            </div>
          </div>

          {/* Right Column: KARTU TAROT FLIP (DEPAN: PEDANG 3D | BELAKANG: FOTO PROFIL TAROT) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              ref={panelRef}
              onMouseMove={handlePanelMouseMove}
              onMouseLeave={handlePanelMouseLeave}
              onClick={handleFlipCard}
              style={{
                rotateX: isCardFlipped ? 0 : panelRotateX,
                rotateY: isCardFlipped ? 0 : panelRotateY,
                transformPerspective: 1200,
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{
                opacity: 1,
                y: [30, 0, 10, -4, 2, 0],
              }}
              transition={{
                opacity: { duration: 0.5 },
                y: { duration: 0.85, times: [0, 0.45, 0.55, 0.7, 0.85, 1] },
              }}
              title="Klik kartu untuk membalik Tarot (Pedang 3D / Potret)"
              className="relative w-full max-w-[400px] h-[540px] cursor-pointer select-none [perspective:1600px]"
            >
              {/* Inner Rotating Tarot Wrapper */}
              <motion.div
                animate={{ rotateY: isCardFlipped ? 180 : 0 }}
                transition={{
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-full w-full"
              >
                {/* =========================================================
                    SISI DEPAN KARTU TAROT (0°): PEDANG DRAGON SLAYER 3D
                ========================================================= */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="manga-panel absolute inset-0 flex flex-col justify-between overflow-hidden border-2 border-iron bg-[#070606] shadow-[0_25px_60px_rgba(0,0,0,0.95)] hover:border-blood/80 transition-colors"
                >
                  {/* Bingkai Dalam Kartu Tarot */}
                  <div className="pointer-events-none absolute inset-2 border border-blood/35 z-20" />

                  {/* Header Kartu Tarot Depan */}
                  <div className="relative z-20 flex items-center justify-between border-b border-iron bg-obsidian/95 px-4 py-2.5 font-mono text-[10px] tracking-[0.22em] text-ash">
                    <span className="text-bone">ARCANA I // DRAGON SLAYER</span>
                    <span className="inline-flex items-center gap-1 text-blood font-bold">
                      <RotateCw size={11} />
                      FLIP
                    </span>
                  </div>

                  {/* Artwork Pedang 3D */}
                  <div className="relative flex-1 flex items-center justify-center bg-[#060505] overflow-hidden [perspective:1200px]">
                    <img
                      src="/images/hero-manga.jpg"
                      alt="Dark fantasy manga illustration"
                      className="absolute inset-0 h-full w-full object-cover opacity-40 grayscale contrast-125 mix-blend-luminosity"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    <div className="absolute inset-0 manga-screentone opacity-40 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/80 pointer-events-none" />

                    {/* Asap Merah */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      {crimsonSmokePlumes.map((smoke) => (
                        <motion.div
                          key={smoke.id}
                          style={{ width: smoke.size, height: smoke.size }}
                          animate={{
                            x: [smoke.x, smoke.x + 28, smoke.x - 20, smoke.x],
                            y: [smoke.y + 30, smoke.y - 45, smoke.y - 80],
                            scale: [0.85, 1.35, 1.6],
                            opacity: [0.15, 0.5, 0],
                          }}
                          transition={{
                            duration: smoke.duration,
                            delay: smoke.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute rounded-full bg-radial from-[#ff1e32]/45 via-[#A31320]/25 to-transparent blur-2xl mix-blend-screen"
                        />
                      ))}
                    </div>

                    {/* Bara Api Merah */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden">
                      {risingEmbers.map((ember) => (
                        <motion.span
                          key={ember.id}
                          style={{
                            left: ember.left,
                            width: ember.size,
                            height: ember.size,
                          }}
                          animate={{
                            y: [440, -40],
                            x: [0, 14, -12, 8],
                            opacity: [0, 1, 0.8, 0],
                          }}
                          transition={{
                            duration: ember.duration,
                            delay: ember.delay,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                          className="absolute bottom-0 rounded-full bg-[#ff2a3c] shadow-[0_0_10px_#ff1e32]"
                        />
                      ))}
                    </div>

                    {/* Lingkaran Sihir Merah */}
                    <motion.div
                      style={{ x: eclipseX, y: eclipseY }}
                      className="pointer-events-none absolute flex items-center justify-center"
                    >
                      <motion.div
                        animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.45, 0.85, 0.45] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                        className="h-64 w-64 rounded-full bg-[#A31320]/30 blur-2xl"
                      />

                      <motion.svg
                        animate={{ rotate: 360 }}
                        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                        viewBox="0 0 240 240"
                        className="absolute h-72 w-72 text-[#ff1e32]/65 drop-shadow-[0_0_14px_rgba(255,30,50,0.85)]"
                        fill="none"
                      >
                        <circle cx="120" cy="120" r="112" stroke="currentColor" strokeWidth="1" strokeDasharray="6 4" />
                        <circle cx="120" cy="120" r="98" stroke="currentColor" strokeWidth="1.5" />
                        <polygon points="120,22 205,168 35,168" stroke="currentColor" strokeWidth="1" opacity="0.65" />
                        <polygon points="120,218 205,72 35,72" stroke="currentColor" strokeWidth="1" opacity="0.65" />
                        <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 6" />
                      </motion.svg>

                      <motion.div
                        animate={{ rotate: -360, scale: [1, 1.06, 1] }}
                        transition={{
                          rotate: { duration: 16, repeat: Infinity, ease: "linear" },
                          scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                        }}
                        className="absolute h-48 w-48 rounded-full border border-[#ff2a3c]/60 shadow-[0_0_30px_rgba(163,19,32,0.7),inset_0_0_25px_rgba(163,19,32,0.55)]"
                      />
                    </motion.div>

                    {/* Pedang Dragon Slayer 3D + Petir Merah */}
                    <motion.div
                      initial={{ y: -340, scale: 1.25, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{
                        delay: 0.18,
                        duration: 0.34,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{
                        x: swordX,
                        y: swordY,
                        rotateX: swordRotateX,
                        rotateY: swordRotateY,
                        rotateZ: swordRotateZ,
                        transformStyle: "preserve-3d",
                      }}
                      className="relative z-10 flex items-center justify-center"
                    >
                      {/* Petir Merah 1 */}
                      <motion.svg
                        animate={{
                          opacity: [0, 1, 0.2, 0.95, 0, 0, 0.85, 0],
                          scale: [0.96, 1.03, 0.98, 1.02, 1],
                        }}
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          repeatDelay: 0.8,
                          ease: "easeInOut",
                        }}
                        viewBox="0 0 180 380"
                        className="pointer-events-none absolute -inset-4 h-[350px] w-auto drop-shadow-[0_0_12px_#ff1e32]"
                        fill="none"
                      >
                        <path
                          d="M62 78 L36 112 L54 128 L28 168 L52 184 L32 232 L58 258 L38 302"
                          stroke="#ff1e32"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M62 78 L36 112 L54 128 L28 168 L52 184 L32 232 L58 258 L38 302"
                          stroke="#ffd6da"
                          strokeWidth="0.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </motion.svg>

                      {/* Petir Merah 2 */}
                      <motion.svg
                        animate={{
                          opacity: [0, 0, 0.95, 0.1, 1, 0],
                        }}
                        transition={{
                          duration: 2.1,
                          delay: 1.1,
                          repeat: Infinity,
                          repeatDelay: 1.2,
                          ease: "easeInOut",
                        }}
                        viewBox="0 0 180 380"
                        className="pointer-events-none absolute -inset-4 h-[350px] w-auto drop-shadow-[0_0_14px_#ff1e32]"
                        fill="none"
                      >
                        <path
                          d="M118 96 L146 134 L126 150 L152 194 L124 218 L148 268 L116 314"
                          stroke="#ff1e32"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M118 96 L146 134 L126 150 L152 194 L124 218 L148 268 L116 314"
                          stroke="#ffffff"
                          strokeWidth="0.8"
                        />
                      </motion.svg>

                      {/* SVG Pedang Dragon Slayer 3D */}
                      <motion.svg
                        animate={{ y: [-4, 4, -4] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="h-[340px] w-auto drop-shadow-[14px_22px_26px_rgba(0,0,0,0.98)]"
                        viewBox="0 0 180 420"
                        fill="none"
                      >
                        <defs>
                          <linearGradient id="darkIronCore" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#141313" />
                            <stop offset="45%" stopColor="#262424" />
                            <stop offset="55%" stopColor="#171616" />
                            <stop offset="100%" stopColor="#0d0c0c" />
                          </linearGradient>

                          <linearGradient id="silverEdgeLeft" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f2eee6" />
                            <stop offset="65%" stopColor="#a8a29a" />
                            <stop offset="100%" stopColor="#524e4a" />
                          </linearGradient>

                          <linearGradient id="silverEdgeRight" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#3d3a38" />
                            <stop offset="55%" stopColor="#948e87" />
                            <stop offset="100%" stopColor="#d9d3c7" />
                          </linearGradient>

                          <pattern id="forgedGrain" width="4" height="4" patternUnits="userSpaceOnUse">
                            <circle cx="1" cy="1" r="0.7" fill="#ffffff" fillOpacity="0.08" />
                            <circle cx="3" cy="3" r="0.6" fill="#000000" fillOpacity="0.35" />
                          </pattern>
                        </defs>

                        {/* Pommel */}
                        <polygon points="78,10 102,10 108,26 72,26" fill="#5e5a56" stroke="#090909" strokeWidth="2" />
                        <polygon points="72,26 108,26 100,34 80,34" fill="#2b2928" />

                        {/* Gagang Lilitan Kain */}
                        <rect x="82" y="34" width="16" height="58" fill="#8f8982" stroke="#090909" strokeWidth="2" />
                        <path
                          d="M82 42 L98 48 M82 52 L98 58 M82 62 L98 68 M82 72 L98 78 M82 82 L98 88"
                          stroke="#1c1a19"
                          strokeWidth="2.5"
                        />

                        {/* Kain Perban Berkibar */}
                        <motion.path
                          animate={{
                            d: [
                              "M98 44 Q122 36 134 48 Q118 54 98 52 Z",
                              "M98 44 Q126 44 138 56 Q120 60 98 52 Z",
                              "M98 44 Q122 36 134 48 Q118 54 98 52 Z",
                            ],
                          }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                          fill="#d8d2c7"
                          stroke="#090909"
                          strokeWidth="1.5"
                        />
                        <motion.path
                          animate={{
                            d: [
                              "M98 50 Q118 54 128 66 Q112 66 98 56 Z",
                              "M98 50 Q122 60 132 72 Q114 70 98 56 Z",
                              "M98 50 Q118 54 128 66 Q112 66 98 56 Z",
                            ],
                          }}
                          transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                          fill="#b8b1a6"
                          stroke="#090909"
                          strokeWidth="1.5"
                        />

                        {/* Ketebalan 3D Pedang */}
                        <polygon
                          points="126,96 134,102 134,344 96,404 90,398 126,340"
                          fill="#141313"
                          stroke="#090909"
                          strokeWidth="1.5"
                        />

                        {/* Bevel Tajam Kiri */}
                        <polygon
                          points="54,96 67,102 67,338 90,398 54,340"
                          fill="url(#silverEdgeLeft)"
                          stroke="#090909"
                          strokeWidth="2"
                        />

                        {/* Tengah Besi Hitam Tempa */}
                        <polygon
                          points="67,102 113,102 113,338 90,398 67,338"
                          fill="url(#darkIronCore)"
                        />
                        <polygon
                          points="67,102 113,102 113,338 90,398 67,338"
                          fill="url(#forgedGrain)"
                        />

                        {/* Bevel Tajam Kanan */}
                        <polygon
                          points="113,102 126,96 126,340 90,398 113,338"
                          fill="url(#silverEdgeRight)"
                          stroke="#090909"
                          strokeWidth="2"
                        />

                        {/* Garis Punggung Tengah */}
                        <line x1="90" y1="112" x2="90" y2="396" stroke="#474340" strokeWidth="1.8" />

                        {/* Kerah Setengah Lingkaran */}
                        <path
                          d="M66 92 H114 V102 C114 116 66 116 66 102 Z"
                          fill="#78736d"
                          stroke="#090909"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M74 96 H106 V101 C106 109 74 109 74 101 Z"
                          fill="#2b2928"
                        />
                        <circle cx="90" cy="103" r="4" fill="#090909" stroke="#b5afa6" strokeWidth="1.5" />

                        {/* Percikan Darah Crimson */}
                        <path
                          d="M72 285 Q82 310 75 335 Q85 352 88 378 Q94 345 104 328 Q96 306 106 290 Q92 308 86 294 Z"
                          fill="#8c0d18"
                          opacity="0.9"
                        />
                        <path
                          d="M62 325 Q72 342 84 374 Q70 354 60 338 Z"
                          fill="#a31320"
                          opacity="0.85"
                        />
                      </motion.svg>
                    </motion.div>
                  </div>

                  {/* Footer Kartu Tarot Depan */}
                  <div className="relative z-20 flex items-center justify-between border-t border-iron bg-obsidian/95 px-4 py-2.5 font-mono text-[10px] tracking-[0.22em] text-ash">
                    <span>I // CURSED BLADE</span>
                    <span className="text-blood font-bold">CLICK TO REVEAL</span>
                  </div>
                </div>

                {/* =========================================================
                    SISI BELAKANG KARTU TAROT (180°): POTRET ANDA (FLAT & ELEGAN)
                ========================================================= */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 flex flex-col justify-between overflow-hidden border-2 border-[#d4af37]/70 bg-[#0b0909] p-3.5 shadow-[0_0_55px_rgba(163,19,32,0.55)]"
                >
                  {/* Ornamen Sudut Kartu Tarot Gothic */}
                  <div className="pointer-events-none absolute inset-2.5 border border-[#d4af37]/45 z-20" />
                  <div className="pointer-events-none absolute inset-4 border border-blood/45 z-20" />

                  {/* Header Angka Romawi Kartu Tarot */}
                  <div className="relative z-20 flex items-center justify-between border-b border-[#d4af37]/30 bg-obsidian/90 px-4 py-2 font-mono text-[10px] tracking-[0.25em]">
                    <span className="text-[#d4af37] font-bold">0 // THE STRUGGLER</span>
                    <span className="inline-flex items-center gap-1 text-blood font-bold">
                      <RotateCw size={11} />
                      BLADE
                    </span>
                  </div>

                  {/* Bingkai Utama Foto Anda (Flat / Tanpa Miring 3D) */}
                  <div className="relative my-2 flex-1 overflow-hidden border border-[#d4af37]/40 bg-[#120d0d]">
                    {/* Ganti /images/mutaz-tarot.jpg dengan foto terbaik Anda */}
                    <img
                      src="/images/mutaz-tarot.jpg"
                      alt="Mutaz — The Struggler Tarot Portrait"
                      className="h-full w-full object-cover object-center contrast-110"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />

                    {/* Placeholder elegan jika foto belum ditaruh di public/images/mutaz-tarot.jpg */}
                    <div className="pointer-events-none absolute inset-0 -z-10 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#17090b] via-[#0d0a0a] to-[#17090b]">
                      <svg viewBox="0 0 24 36" className="h-14 w-auto text-blood/70 mb-3" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v32M12 2 5 11l7 7 7-7-7-9ZM12 18l-7 7 7 9 7-9-7-7Z" />
                      </svg>
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#d4af37]">
                        PORTRAIT SLOT
                      </span>
                      <span className="mt-1 font-mono text-[9px] tracking-[0.15em] text-ash">
                        public/images/mutaz-tarot.jpg
                      </span>
                    </div>

                    {/* Vignette & Lingkaran Halo Tarot di Belakang Kepala */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090707] via-transparent to-[#090707]/45" />
                    <div className="pointer-events-none absolute top-5 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full border border-[#d4af37]/35 shadow-[0_0_30px_rgba(212,175,55,0.2)]" />

                    {/* Emblem Brand of Sacrifice di Bawah Tengah Bingkai */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex h-9 w-9 items-center justify-center rotate-45 border border-[#d4af37]/80 bg-obsidian/95 shadow-[0_0_16px_rgba(163,19,32,0.85)]">
                      <svg
                        viewBox="0 0 24 36"
                        className="h-5 w-auto -rotate-45 text-[#ff2a3c]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                      >
                        <path d="M12 2v32M12 2 5 11l7 7 7-7-7-9ZM12 18l-7 7 7 9 7-9-7-7Z" />
                      </svg>
                    </div>
                  </div>

                  {/* Pelat Nama Tarot Klasik di Bawah */}
                  <div className="relative z-20 border-t border-[#d4af37]/35 bg-obsidian/95 px-4 py-2.5 text-center">
                    <p className="font-display text-base font-extrabold tracking-[0.28em] text-[#f3e6c8]">
                      MUTAZ
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] tracking-[0.24em] text-blood font-bold">
                      ARCHITECT OF SHADOW &amp; IRON
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}