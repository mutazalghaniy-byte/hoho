import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Compass,
  ChevronDown,
  ExternalLink,
  Shield,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";

const educationJourney = [
  {
    id: "sd-03",
    code: "01",
    stage: "CHAPTER I // ELEMENTARY ORIGIN",
    level: "SEKOLAH DASAR",
    institution: "SDN 03 BARU",
    shortLabel: "01. SDN 03",
    pinLabel: "SDN 03 Pasar Rebo",
    district: "Pasar Rebo, Jakarta Timur",
    address:
      "MVG3+3G6, Jl. Gotong Royong, RT.6/RW.9, Baru, Kec. Ps. Rebo, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13780",
    coordsText: "06° 19′ 29″ S // 106° 51′ 14″ E",
    kmDistance: 0,
    tags: ["Fondasi Logika", "Jakarta Timur", "Titik Awal"],
    description:
      "Titik awal perjalanan ditempa di selatan Jakarta Timur—membangun fondasi rasa ingin tahu, kedisiplinan dasar, dan ketekunan langkah pertama.",
    pin: { x: 186, y: 318 },
    viewBox: "152 290 68 56",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=SDN+Baru+03+Pagi+Pasar+Rebo+Jakarta+Timur",
  },
  {
    id: "smp-193",
    code: "02",
    stage: "CHAPTER II // JUNIOR HIGH",
    level: "SEKOLAH MENENGAH PERTAMA",
    institution: "SMPN 193 JAKARTA",
    shortLabel: "02. SMPN 193",
    pinLabel: "SMPN 193 Cakung",
    district: "Ujung Menteng, Cakung",
    address:
      "Jl. Irigasi No.3, RT.1/RW.1, Ujung Menteng, Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13960",
    coordsText: "06° 10′ 52″ S // 106° 57′ 38″ E",
    kmDistance: 16,
    tags: ["Eksplorasi Sistem", "Ujung Menteng", "Cakung"],
    description:
      "Bergerak ke timur laut menuju Cakung—fase mengasah pola pikir terstruktur, pengenalan dunia komputasi, dan pembentukan karakter mandiri.",
    pin: { x: 196, y: 311 },
    viewBox: "164 285 64 52",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=SMPN+193+Jakarta+Ujung+Menteng+Cakung",
  },
  {
    id: "sma-102",
    code: "03",
    stage: "CHAPTER III // SENIOR HIGH",
    level: "SEKOLAH MENENGAH ATAS",
    institution: "SMAN 102 JAKARTA",
    shortLabel: "03. SMAN 102",
    pinLabel: "SMAN 102 Cakung Tim.",
    district: "Cakung Timur, Jakarta Timur",
    address:
      "Jl. Pasar Sulton, RT.9/RW.6, Cakung Tim., Kec. Cakung, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13910",
    coordsText: "06° 10′ 15″ S // 106° 57′ 04″ E",
    kmDistance: 18,
    tags: ["Analisis Tajam", "Cakung Timur", "Visi Kreatif"],
    description:
      "Mempertajam ketajaman analisis dan visi kreatif di Cakung Timur sebelum melangkah keluar melintasi batas ibu kota menuju tanah Jawa Barat.",
    pin: { x: 194, y: 307 },
    viewBox: "165 283 58 48",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=SMAN+102+Jakarta+Cakung+Timur",
  },
  {
    id: "unsika",
    code: "04",
    stage: "CHAPTER IV // HIGHER REALM",
    level: "PERGURUAN TINGGI",
    institution: "UNIVERSITAS SINGAPERBANGSA KARAWANG",
    shortLabel: "04. UNSIKA",
    pinLabel: "UNSIKA Karawang",
    district: "Telukjambe Timur, Karawang",
    address:
      "Jl. HS.Ronggo Waluyo, Puseurjaya, Telukjambe Timur, Karawang, Jawa Barat 41361",
    coordsText: "06° 19′ 35″ S // 107° 18′ 22″ E",
    kmDistance: 54,
    tags: ["Rekayasa Kode", "Telukjambe Timur", "Karawang"],
    description:
      "Menyeberang ke Karawang, Jawa Barat—menempa keahlian rekayasa perangkat lunak, arsitektur antarmuka brutalist, dan cerita visual.",
    pin: { x: 216, y: 317 },
    viewBox: "182 289 68 56",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Universitas+Singaperbangsa+Karawang+UNSIKA",
  },
];

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789//°′″";

function ScrambleText({ text, delay = 0, className = "" }) {
  const [output, setOutput] = useState(text);

  const runScramble = useCallback(() => {
    let frame = 0;
    const totalFrames = Math.max(12, Math.min(26, text.length));

    const interval = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const scrambled = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "•" || char === "/") return char;
          if (idx < revealedCount) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setOutput(scrambled);

      if (frame >= totalFrames) {
        setOutput(text);
        clearInterval(interval);
      }
    }, 24);

    return () => clearInterval(interval);
  }, [text]);

  useEffect(() => {
    const timer = setTimeout(() => {
      runScramble();
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [text, delay, runScramble]);

  return <span className={className}>{output}</span>;
}

function AnimatedWords({ text, baseDelay = 0.08 }) {
  return (
    <span className="inline-flex flex-wrap gap-x-2.5 gap-y-1">
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden">
          <motion.span
            initial={{ y: "105%", opacity: 0, filter: "blur(5px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.45,
              delay: baseDelay + index * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function AnimatedCounter({ value }) {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    let frameId;
    const start = displayValue;
    const end = value;
    const duration = 550;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <span>{displayValue}</span>;
}

const cardVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    rotateY: direction >= 0 ? 6 : -6,
    scale: 0.96,
    filter: "blur(6px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.48,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -48 : 48,
    rotateY: direction >= 0 ? -6 : 6,
    scale: 0.96,
    filter: "blur(6px)",
    transition: {
      duration: 0.32,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function EducationPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleSelectStage = (newIdx) => {
    if (
      newIdx === activeIndex ||
      newIdx < 0 ||
      newIdx >= educationJourney.length
    ) {
      return;
    }
    setDirection(newIdx > activeIndex ? 1 : -1);
    setDropdownOpen(false);
    setIsTransitioning(true);
    setActiveIndex(newIdx);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 380);
  };

  const currentStop = educationJourney[activeIndex];

  const activeViewBox = isTransitioning
    ? "105 245 190 155"
    : currentStop.viewBox;

  const buildArcPath = (from, to) => {
    const midX = (from.x + to.x) / 2;
    const midY = Math.min(from.y, to.y) - 6;
    return `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`;
  };

  return (
    <MainLayout>
      <section className="relative -mx-4 sm:-mx-8 md:-mx-12 -mt-24 md:-mt-28 min-h-screen border-b border-iron bg-[#060608] text-bone overflow-x-clip">
        <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-12">
          {/* ===================================================================
              KOLOM KIRI (6 KOLOM): PETA INDONESIA FULL DENGAN DEEP ZOOM
          =================================================================== */}
          <div className="relative h-[380px] sm:h-[440px] lg:h-auto lg:min-h-screen lg:col-span-6 border-b lg:border-b-0 lg:border-r border-iron bg-[#070709] overflow-hidden">
            {/* Grid Kartografi & Cahaya Latar */}
            <div className="pointer-events-none absolute inset-0 opacity-25 bg-[radial-gradient(#4d4444_1px,transparent_1px)] [background-size:20px_20px]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(163,19,32,0.24),transparent_68%)]" />

            {/* HUD Kiri Atas di Dalam Area Peta */}
            <div className="absolute top-24 left-4 sm:left-8 z-20 flex flex-col gap-2">
              <Link
                to="/"
                className="inline-flex w-fit items-center gap-2 border border-iron bg-obsidian/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-ash hover:border-blood hover:text-bone backdrop-blur-md transition-colors"
              >
                <ArrowLeft size={12} className="text-blood" />
                <span>REALM</span>
              </Link>

              <div className="flex items-baseline gap-2 bg-obsidian/85 px-3 py-1 border-l-2 border-[#ff2a3c] backdrop-blur-xs">
                <span className="font-display text-2xl sm:text-4xl font-extrabold text-bone drop-shadow-[0_0_16px_rgba(163,19,32,0.75)]">
                  <AnimatedCounter value={currentStop.kmDistance} />
                </span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#ff2a3c]">
                  km traversed
                </span>
              </div>
            </div>

            {/* KANVAS PETA INDONESIA SVG */}
            <motion.svg
              initial={{ viewBox: educationJourney[0].viewBox }}
              animate={{ viewBox: activeViewBox }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              preserveAspectRatio="xMidYMid meet"
              className="h-full w-full block"
              fill="none"
            >
              {/* Bayangan Offset Brutalist Kepulauan Indonesia */}
              <g transform="translate(1.8, 2.8)" fill="#30080d">
                <path d="M45,162 L68,178 L92,208 L118,238 L146,268 L166,292 L154,304 L128,284 L100,254 L72,222 L48,188 L38,170 Z" />
                <path d="M174,306 L208,304 L232,309 L264,314 L302,319 L338,322 L352,331 L332,338 L292,334 L252,329 L216,324 L184,320 L170,313 Z" />
                <path d="M242,196 L292,174 L330,186 L344,218 L326,254 L290,265 L252,258 L234,232 Z" />
                <path d="M372,200 L416,194 L422,203 L392,210 L405,233 L425,230 L419,242 L399,242 L404,267 L390,270 L384,248 L373,267 L363,261 L372,232 Z" />
                <path d="M532,220 L562,216 L582,232 L632,238 L662,254 L662,292 L624,289 L596,274 L566,257 L544,242 Z" />
              </g>

              {/* DARATAN KEPULAUAN INDONESIA */}
              <g
                fill="#221e20"
                stroke="#b8ada6"
                strokeWidth="0.9"
                strokeLinejoin="round"
              >
                <path d="M45,162 L68,178 L92,208 L118,238 L146,268 L166,292 L154,304 L128,284 L100,254 L72,222 L48,188 L38,170 Z" />
                <circle cx="158" cy="246" r="3.5" />
                <path d="M174,268 L187,272 L184,282 L171,278 Z" />
                <circle cx="198" cy="280" r="4" />
                <path d="M174,306 L208,304 L232,309 L264,314 L302,319 L338,322 L352,331 L332,338 L292,334 L252,329 L216,324 L184,320 L170,313 Z" />
                <path d="M356,331 L370,331 L369,338 L355,337 Z" />
                <path d="M376,332 L394,332 L393,339 L375,338 Z" />
                <path d="M400,333 L438,333 L436,341 L398,340 Z" />
                <path d="M446,339 L482,330 L486,339 L450,348 Z" />
                <path d="M242,196 L292,174 L330,186 L344,218 L326,254 L290,265 L252,258 L234,232 Z" />
                <path d="M372,200 L416,194 L422,203 L392,210 L405,233 L425,230 L419,242 L399,242 L404,267 L390,270 L384,248 L373,267 L363,261 L372,232 Z" />
                <path d="M460,195 L476,190 L475,213 L461,211 Z" />
                <path d="M456,240 L485,238 L486,248 L457,248 Z" />
                <path d="M532,220 L562,216 L582,232 L632,238 L662,254 L662,292 L624,289 L596,274 L566,257 L544,242 Z" />
              </g>

              {/* Garis Batas Wilayah DKI Jakarta & Jawa Barat */}
              <g
                stroke="#A31320"
                strokeOpacity="0.45"
                strokeWidth="0.45"
                strokeDasharray="1.5 1.5"
                fill="none"
              >
                <path d="M182,305 L202,305 L202,322 L182,321 Z" />
                <path d="M202,306 L228,308 L226,325 L202,322 Z" />
              </g>

              {/* Ornamen Pegunungan Manga */}
              <g stroke="#6b615d" strokeWidth="0.45" fill="#121010">
                <polygon points="92,222 96,215 100,222" />
                <polygon points="118,252 122,245 126,252" />
                <polygon points="184,316 186,312 188,316" />
                <polygon points="210,322 213,317 216,322" />
                <polygon points="240,321 244,315 248,321" />
                <polygon points="282,325 286,319 290,325" />
              </g>

              {/* Label Wilayah Geografis */}
              <text
                x="184"
                y="326"
                fill="#7d7470"
                fontSize="2.8"
                fontFamily="monospace"
                letterSpacing="0.8"
              >
                DKI JAKARTA
              </text>
              <text
                x="208"
                y="327"
                fill="#7d7470"
                fontSize="2.8"
                fontFamily="monospace"
                letterSpacing="0.8"
              >
                KARAWANG
              </text>
              <text
                x="196"
                y="296"
                fill="#5e5552"
                fontSize="3.2"
                fontFamily="serif"
                fontStyle="italic"
              >
                Java Sea
              </text>
              <text
                x="176"
                y="336"
                fill="#5e5552"
                fontSize="3.2"
                fontFamily="serif"
                fontStyle="italic"
              >
                Indian Ocean
              </text>

              {/* Garis Lintasan Melengkung */}
              {educationJourney.map((stop, idx) => {
                if (idx === 0 || idx > activeIndex) return null;
                const previous = educationJourney[idx - 1];
                return (
                  <path
                    key={`arc-${stop.id}`}
                    d={buildArcPath(previous.pin, stop.pin)}
                    stroke="#ff2a3c"
                    strokeWidth="0.85"
                    strokeDasharray="1.8 1.2"
                    fill="none"
                  />
                );
              })}

              {/* Titik Lokasi */}
              {educationJourney.map((stop, idx) => {
                if (idx > activeIndex) return null;
                const isCurrent = idx === activeIndex;

                return (
                  <g
                    key={stop.id}
                    transform={`translate(${stop.pin.x}, ${stop.pin.y})`}
                    onClick={() => handleSelectStage(idx)}
                    className="cursor-pointer"
                  >
                    {isCurrent && (
                      <>
                        <circle
                          r="3.2"
                          fill="none"
                          stroke="#ff2a3c"
                          strokeWidth="0.6"
                        >
                          <animate
                            attributeName="r"
                            from="1.5"
                            to="10"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            from="0.95"
                            to="0"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle
                          r="4.8"
                          fill="rgba(255, 42, 60, 0.18)"
                          stroke="#ff2a3c"
                          strokeWidth="0.35"
                        />
                      </>
                    )}

                    <circle
                      r={isCurrent ? 1.6 : 1.0}
                      fill={isCurrent ? "#ff2a3c" : "#E8E2D6"}
                      stroke="#050505"
                      strokeWidth="0.45"
                    />

                    {isCurrent && (
                      <g transform="translate(-23, -13.5)">
                        <rect
                          width="46"
                          height="8"
                          fill="#090909"
                          stroke="#ff2a3c"
                          strokeWidth="0.5"
                        />
                        <text
                          x="23"
                          y="5.3"
                          textAnchor="middle"
                          fill="#E8E2D6"
                          fontSize="2.8"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {stop.pinLabel}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Penanda Diamond Merah Bergerak */}
              <motion.g
                initial={false}
                animate={{
                  x: currentStop.pin.x,
                  y: currentStop.pin.y,
                }}
                transition={{
                  duration: 0.85,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <polygon
                  points="0,-3.2 1.6,0 0,3.2 -1.6,0"
                  fill="#ff2a3c"
                  stroke="#ffffff"
                  strokeWidth="0.35"
                />
              </motion.g>
            </motion.svg>

            {/* Indikator Target Lokasi di Bawah Peta */}
            <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5 z-20 flex items-center justify-between border border-iron/90 bg-obsidian/90 px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] backdrop-blur-md">
              <span className="inline-flex items-center gap-2 text-[#ff2a3c] font-bold">
                <span className="h-2 w-2 rounded-full bg-[#ff2a3c] animate-ping" />
                <ScrambleText
                  text={`TARGET LOCK: ${currentStop.pinLabel.toUpperCase()}`}
                  delay={0.05}
                />
              </span>
              <span className="hidden sm:inline text-ash">
                <ScrambleText text={currentStop.coordsText} delay={0.1} />
              </span>
            </div>
          </div>

          {/* ===================================================================
              KOLOM KANAN (6 KOLOM): 1 KARTU PENDIDIKAN + TOMBOL NAVIGASI
          =================================================================== */}
          <div className="relative flex lg:col-span-6 flex-col justify-between bg-[#080708] px-4 sm:px-8 md:px-12 lg:px-14 pt-8 lg:pt-28 pb-10">
            {/* Baris Atas: Judul Section & Dropdown Lompat Tahap */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <motion.span
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-blood"
                >
                  <span className="h-1.5 w-1.5 bg-blood animate-ping" />
                  <ScrambleText text="CHRONICLE // EDUCATION" delay={0.05} />
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-bone uppercase"
                >
                  EDUCATION{" "}
                  <motion.span
                    animate={{
                      textShadow: [
                        "0 0 8px rgba(163,19,32,0.4)",
                        "0 0 22px rgba(255,42,60,0.9)",
                        "0 0 8px rgba(163,19,32,0.4)",
                      ],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="text-blood"
                  >
                    ODYSSEY
                  </motion.span>
                </motion.h1>
              </div>

              {/* Dropdown Navigasi Cepat */}
              <div className="relative z-30">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex cursor-pointer items-center gap-2 border border-iron bg-obsidian px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-bone hover:border-blood transition-colors"
                >
                  <Compass size={13} className="text-blood" />
                  <span>{currentStop.shortLabel}</span>
                  <ChevronDown
                    size={13}
                    className={`text-blood transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="absolute right-0 mt-2 w-60 border border-iron bg-obsidian p-1.5 shadow-2xl"
                    >
                      {educationJourney.map((stop, idx) => (
                        <button
                          key={stop.id}
                          type="button"
                          onClick={() => handleSelectStage(idx)}
                          className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left font-mono text-[10px] tracking-[0.15em] transition-colors ${
                            idx === activeIndex
                              ? "bg-blood/25 text-[#ff2a3c] font-bold"
                              : "text-bone/80 hover:bg-charcoal hover:text-bone"
                          }`}
                        >
                          <span>
                            {stop.shortLabel} • {stop.district.split(",")[0]}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* KARTU TUNGGAL DENGAN ANIMASI 3D TILT, SCANLINE, & STAGGER TEXT */}
            <div className="my-6 [perspective:1200px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.article
                  key={currentStop.id}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  whileHover={{
                    y: -3,
                    boxShadow: "0 0 50px rgba(255,42,60,0.36)",
                    transition: { duration: 0.25 },
                  }}
                  className="relative overflow-hidden border border-[#ff2a3c]/80 bg-[#0d0809] p-5 sm:p-8 shadow-[0_0_40px_rgba(163,19,32,0.28)]"
                >
                  {/* Efek Sapuan Scanline Merah saat Kartu Muncul */}
                  <motion.div
                    initial={{ top: "-10%", opacity: 0.85 }}
                    animate={{ top: "110%", opacity: 0 }}
                    transition={{ duration: 0.85, ease: "easeOut" }}
                    className="pointer-events-none absolute left-0 right-0 h-12 bg-gradient-to-b from-transparent via-[#ff2a3c]/20 to-transparent"
                  />

                  {/* Aksen Garis Siku Brutalist Pojok Kiri Atas */}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-24 origin-left bg-[#ff2a3c]"
                  />

                  <span className="pointer-events-none absolute top-3 right-4 font-mono text-[10px] tracking-[0.2em] text-blood font-bold">
                    0{activeIndex + 1} / 0{educationJourney.length}
                  </span>

                  {/* Emblem & Level */}
                  <motion.div
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.06 }}
                    className="flex items-center gap-4"
                  >
                    <motion.div
                      animate={{
                        boxShadow: [
                          "0 0 14px rgba(255,42,60,0.4)",
                          "0 0 26px rgba(255,42,60,0.8)",
                          "0 0 14px rgba(255,42,60,0.4)",
                        ],
                      }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-full border-2 border-[#ff2a3c] bg-blood/20"
                    >
                      <Shield size={20} className="text-[#ff2a3c]" />
                      <span className="absolute -bottom-1.5 border border-blood bg-obsidian px-1.5 font-mono text-[9px] font-bold text-bone">
                        {currentStop.code}
                      </span>
                    </motion.div>

                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.2em] text-ash">
                        <ScrambleText
                          text={`${currentStop.level} • ${currentStop.district}`}
                          delay={0.08}
                        />
                      </span>
                      <span className="mt-0.5 inline-block font-display text-xs sm:text-sm font-bold tracking-[0.18em] text-[#ff2a3c]">
                        <ScrambleText text={currentStop.stage} delay={0.12} />
                      </span>
                    </div>
                  </motion.div>

                  {/* Nama Institusi dengan Animasi Per-Kata */}
                  <h2 className="mt-5 font-display text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-bone uppercase leading-snug">
                    <AnimatedWords
                      text={currentStop.institution}
                      baseDelay={0.12}
                    />
                  </h2>

                  {/* Deskripsi dengan Fade & Blur Reveal */}
                  <motion.p
                    initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.42, delay: 0.2 }}
                    className="mt-3 text-sm leading-relaxed text-bone/80"
                  >
                    {currentStop.description}
                  </motion.p>

                  {/* Atribut dengan Staggered Pop */}
                  <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.15em] text-ash">
                    {currentStop.tags.map((tag, tIdx) => (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.26 + tIdx * 0.06,
                        }}
                        className="inline-flex items-center gap-1.5"
                      >
                        <span className="text-[#ff2a3c]">♦</span>
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Alamat Lengkap */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.32 }}
                    className="mt-5 border-t border-iron/80 pt-4"
                  >
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        size={15}
                        className="mt-0.5 shrink-0 text-[#ff2a3c]"
                      />
                      <p className="text-xs leading-relaxed text-bone/95">
                        {currentStop.address}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={currentStop.mapQuery}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-blood bg-blood/15 px-4 py-2 font-mono text-[10px] font-bold tracking-[0.18em] text-bone hover:bg-blood hover:shadow-[0_0_20px_rgba(163,19,32,0.7)] transition-all"
                      >
                        <span>PIN LOCATION</span>
                        <ExternalLink size={12} />
                      </a>

                      <span className="font-mono text-[9px] tracking-[0.16em] text-ash">
                        <ScrambleText
                          text={currentStop.coordsText}
                          delay={0.25}
                        />
                      </span>
                    </div>
                  </motion.div>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* KONTROL TOMBOL NAVIGASI ANTAR TEMPAT */}
            <div className="space-y-4 border-t border-iron/70 pt-5">
              {/* Baris Tombol Tahap Langsung (SD / SMP / SMA / KULIAH) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {educationJourney.map((stop, idx) => (
                  <motion.button
                    key={stop.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleSelectStage(idx)}
                    className={`cursor-pointer border py-2 px-2 font-mono text-[10px] tracking-[0.14em] transition-all ${
                      idx === activeIndex
                        ? "border-[#ff2a3c] bg-blood/25 text-bone font-bold shadow-[0_0_15px_rgba(163,19,32,0.45)]"
                        : "border-iron bg-obsidian/70 text-ash hover:border-blood/60 hover:text-bone"
                    }`}
                  >
                    {stop.shortLabel}
                  </motion.button>
                ))}
              </div>

              {/* Tombol Prev & Next Utama */}
              <div className="flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  whileTap={activeIndex === 0 ? {} : { scale: 0.96 }}
                  onClick={() => handleSelectStage(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  className={`inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-[11px] font-bold tracking-[0.18em] transition-all ${
                    activeIndex === 0
                      ? "cursor-not-allowed border-iron/50 bg-obsidian/40 text-iron"
                      : "cursor-pointer border-iron bg-obsidian text-bone hover:border-blood hover:bg-charcoal"
                  }`}
                >
                  <ArrowLeft size={14} className="text-blood" />
                  <span>PREVIOUS</span>
                </motion.button>

                <span className="font-mono text-[10px] tracking-[0.22em] text-ash">
                  STAGE 0{activeIndex + 1} OF 0{educationJourney.length}
                </span>

                <motion.button
                  type="button"
                  whileTap={
                    activeIndex === educationJourney.length - 1
                      ? {}
                      : { scale: 0.96 }
                  }
                  onClick={() => handleSelectStage(activeIndex + 1)}
                  disabled={activeIndex === educationJourney.length - 1}
                  className={`inline-flex items-center gap-2 border px-5 py-2.5 font-mono text-[11px] font-bold tracking-[0.18em] transition-all ${
                    activeIndex === educationJourney.length - 1
                      ? "cursor-not-allowed border-iron/50 bg-obsidian/40 text-iron"
                      : "cursor-pointer border-[#ff2a3c] bg-blood/25 text-bone shadow-[0_0_20px_rgba(163,19,32,0.5)] hover:bg-blood"
                  }`}
                >
                  <span>NEXT STAGE</span>
                  <ArrowRight size={14} />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}