import { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Code2,
  Film,
  Cpu,
  Flame,
  Sparkles,
  RotateCcw,
  Crosshair,
  ShieldAlert,
} from "lucide-react";

// Ikon Logo Kustom SVG untuk tiap Bahasa & Software Editing
function SkillLogoIcon({ name }) {
  switch (name) {
    case "C":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <polygon points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5" stroke="#ff2a3c" strokeWidth="2" fill="#1a090b" />
          <path d="M23 13.5A6.5 6.5 0 1 0 23 22.5" stroke="#E8E2D6" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "C++":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <polygon points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5" stroke="#ff2a3c" strokeWidth="2" fill="#1a090b" />
          <path d="M18.5 13.5A5.5 5.5 0 1 0 18.5 22.5" stroke="#E8E2D6" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22.5 18h4M24.5 16v4M27.5 18h3M29 16.5v3" stroke="#ff2a3c" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "PYTHON":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path d="M18 6c-4.5 0-5 2-5 4.5V14h6v1.5H10.5C8 15.5 6 17.5 6 20.5s2 5 4.5 5H13v-3c0-2.5 2-4.5 4.5-4.5h5c2 0 3.5-1.5 3.5-3.5V10.5C26 8 23.5 6 18 6Z" stroke="#E8E2D6" strokeWidth="2" fill="#1a090b" />
          <path d="M18 30c4.5 0 5-2 5-4.5V22h-6v-1.5h8.5c2.5 0 4.5-2 4.5-5s-2-5-4.5-5H23v3c0 2.5-2 4.5-4.5 4.5h-5c-2 0-3.5 1.5-3.5 3.5v4C10 28 12.5 30 18 30Z" stroke="#ff2a3c" strokeWidth="2" />
          <circle cx="15.5" cy="10" r="1.2" fill="#ff2a3c" />
          <circle cx="20.5" cy="26" r="1.2" fill="#E8E2D6" />
        </svg>
      );
    case "JSX":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <ellipse cx="18" cy="18" rx="13" ry="5" stroke="#ff2a3c" strokeWidth="1.7" />
          <ellipse cx="18" cy="18" rx="13" ry="5" transform="rotate(60 18 18)" stroke="#E8E2D6" strokeWidth="1.7" />
          <ellipse cx="18" cy="18" rx="13" ry="5" transform="rotate(120 18 18)" stroke="#ff2a3c" strokeWidth="1.7" />
          <circle cx="18" cy="18" r="2.5" fill="#E8E2D6" />
        </svg>
      );
    case "JAVA":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path d="M11 18h12v5a6 6 0 0 1-12 0v-5Z" stroke="#E8E2D6" strokeWidth="2" fill="#1a090b" />
          <path d="M23 19h2.5a2.5 2.5 0 0 1 0 5H23" stroke="#ff2a3c" strokeWidth="2" />
          <path d="M14 13c0-2 2-2.5 2-4.5M19 13c0-2 2-2.5 2-4.5" stroke="#ff2a3c" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9 31h16" stroke="#E8E2D6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "CAPCUT":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path d="M7 11l22 14M29 11L7 25" stroke="#E8E2D6" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M7 11h8M7 25h8M21 11h8M21 25h8" stroke="#ff2a3c" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "ALIGHT MOTION":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <circle cx="18" cy="18" r="12" stroke="#ff2a3c" strokeWidth="2" fill="#1a090b" />
          <path d="M18 9l7 17H11l7-17Z" stroke="#E8E2D6" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="18" cy="20" r="2" fill="#ff2a3c" />
        </svg>
      );
    case "FIGMA":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path d="M14 7h4v7h-4a3.5 3.5 0 0 1 0-7Z" stroke="#E8E2D6" strokeWidth="1.9" />
          <path d="M18 7h4a3.5 3.5 0 0 1 0 7h-4V7Z" stroke="#ff2a3c" strokeWidth="1.9" />
          <path d="M14 14h4v7h-4a3.5 3.5 0 0 1 0-7Z" stroke="#ff2a3c" strokeWidth="1.9" />
          <circle cx="21.5" cy="17.5" r="3.5" stroke="#E8E2D6" strokeWidth="1.9" />
          <path d="M14 21h4v3.5a3.5 3.5 0 1 1-4-3.5Z" stroke="#E8E2D6" strokeWidth="1.9" />
        </svg>
      );
    case "CANVA":
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <circle cx="18" cy="18" r="12" stroke="#E8E2D6" strokeWidth="2" fill="#1a090b" />
          <path d="M22.5 14.5a5.5 5.5 0 1 0 0 7" stroke="#ff2a3c" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <polygon points="18,5 30,18 18,31 6,18" stroke="#ff2a3c" strokeWidth="2" fill="#1a090b" />
          <circle cx="18" cy="18" r="3" fill="#E8E2D6" />
        </svg>
      );
  }
}

const ARSENAL_FILTERS = [
  { id: "ALL", label: "ALL ARSENAL (03)" },
  { id: "CODE", label: "LANGUAGES // 01" },
  { id: "VISUAL", label: "EDITING & UI // 02" },
  { id: "ARCH", label: "ARCHITECTURE // 03" },
];

const forgedArsenal = [
  {
    id: "01",
    category: "CODE",
    code: "SYS // LOW-LEVEL & CORE",
    icon: Code2,
    title: "PROGRAMMING LANGUAGES",
    subtitle: "Raw logic forged from bare metal to reactive interfaces.",
    description:
      "Mastering memory-level precision with C and C++, versatile scripting in Python, object-oriented architecture in Java, and declarative UI composition with JSX.",
    mastery: "92%",
    masteryNum: 92,
    combatRole: "SYSTEMS & LOGIC ENGINE",
    arsenal: [
      { name: "C", tag: "SYSTEMS", level: "90%" },
      { name: "C++", tag: "ENGINE", level: "88%" },
      { name: "PYTHON", tag: "SCRIPTING", level: "93%" },
      { name: "JSX", tag: "REACT UI", level: "95%" },
      { name: "JAVA", tag: "OOP CORE", level: "89%" },
    ],
  },
  {
    id: "02",
    category: "VISUAL",
    code: "VIS // MOTION & DESIGN",
    icon: Film,
    title: "VISUAL EDITING & UI",
    subtitle: "Carving dark aesthetics, kinetic cuts, and sharp layouts.",
    description:
      "Crafting high-impact video edits, keyframe motion graphics, brutalist interface prototypes, and editorial visual assets across mobile and desktop suites.",
    mastery: "95%",
    masteryNum: 95,
    combatRole: "KINETIC VFX & INTERFACE",
    arsenal: [
      { name: "CAPCUT", tag: "VIDEO CUT", level: "96%" },
      { name: "ALIGHT MOTION", tag: "KEYFRAME VFX", level: "94%" },
      { name: "FIGMA", tag: "UI / UX", level: "92%" },
      { name: "CANVA", tag: "EDITORIAL", level: "95%" },
    ],
  },
  {
    id: "03",
    category: "ARCH",
    code: "ARC // FRONTEND CRAFT",
    icon: Cpu,
    title: "DARK REALM ARCHITECTURE",
    subtitle: "Brutalist precision & manga-inspired motion systems.",
    description:
      "Combining clean component engineering, responsive grid discipline, and tactile micro-interactions built to endure across every screen.",
    mastery: "90%",
    masteryNum: 90,
    combatRole: "SPA & MOTION PHYSICS",
    arsenal: [
      { name: "REACT", tag: "SPA", level: "93%" },
      { name: "TAILWIND CSS", tag: "STYLING", level: "95%" },
      { name: "FRAMER MOTION", tag: "PHYSICS", level: "89%" },
      { name: "GIT", tag: "VERSION", level: "88%" },
    ],
  },
];

const marqueeRow1 = [
  "C LANGUAGE",
  "C++",
  "PYTHON",
  "JSX",
  "JAVA",
  "REACT",
  "TAILWIND",
];

const marqueeRow2 = [
  "CAPCUT",
  "ALIGHT MOTION",
  "FIGMA",
  "CANVA",
  "MOTION GRAPHICS",
  "DARK UI",
];

const headerWords = ["WEAPONS", "OF", "THE", "CRAFT"];
const subtitleFullText =
  "A forged toolkit of programming languages & visual editing suites.";

function ArsenalCard({ skill, index, isSelected, onSelect }) {
  const cardRef = useRef(null);
  const [isActivated, setIsActivated] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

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

  const handleCardClick = () => {
    setIsActivated((prev) => !prev);
    onSelect(skill);
  };

  const IconComponent = skill.icon;

  // Duplikasi item agar animasi logo looping mulus tanpa putus
  const loopingItems = [...skill.arsenal, ...skill.arsenal, ...skill.arsenal];

  return (
    <motion.article
      layout
      ref={cardRef}
      onClick={handleCardClick}
      onMouseEnter={() => onSelect(skill)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
      title="Klik kartu untuk melihat animasi looping logo skill"
      className={`manga-panel group relative flex min-h-[430px] cursor-pointer flex-col justify-between overflow-hidden border p-7 sm:p-8 transition-colors duration-300 select-none ${
        isActivated || isSelected
          ? "border-[#ff2a3c] bg-[#0a0607] shadow-[0_0_35px_rgba(163,19,32,0.38)]"
          : "border-iron bg-obsidian hover:border-blood"
      }`}
    >
      {/* Top Crimson Hover Slash */}
      <span
        className={`pointer-events-none absolute top-0 left-0 h-[2.5px] bg-gradient-to-r from-blood via-[#ff2a3c] to-transparent shadow-[0_0_12px_#A31320] transition-all duration-500 ${
          isActivated || isSelected ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />

      {/* Rotating Arcane Sigil Watermark */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full border border-dashed border-blood/30 opacity-50 group-hover:border-[#ff2a3c]/70 group-hover:opacity-95 transition-opacity"
      />

      {/* Card Top Metadata Bar */}
      <div className="relative z-20 mb-6 flex items-center justify-between border-b border-iron pb-3.5 font-mono text-xs tracking-[0.2em]">
        <span className="inline-flex items-center gap-2 text-blood font-bold">
          <span className="h-1.5 w-1.5 bg-blood animate-pulse" />
          {skill.id}
        </span>
        <span className="text-[10px] text-bone/75 border border-iron/80 bg-charcoal/80 px-2 py-0.5">
          {isActivated ? "CLICK: DETAILS" : "CLICK: LOOP LOGOS"}
        </span>
      </div>

      {/* Mode Switch: Deskripsi Normal vs Looping Logo Showcase */}
      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {!isActivated ? (
            <motion.div
              key="details-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="flex flex-1 flex-col justify-between"
            >
              <div>
                {/* Icon + Animated Title */}
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-iron bg-charcoal text-blood transition-all duration-300 group-hover:border-blood group-hover:bg-blood/15 group-hover:shadow-[0_0_16px_rgba(163,19,32,0.5)]">
                    <IconComponent size={18} />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-wider text-bone group-hover:text-white transition-colors">
                    {skill.title}
                  </h3>
                </div>

                <p className="font-heading italic text-lg text-bone/90 mb-3">
                  {skill.subtitle}
                </p>

                <p className="text-sm leading-relaxed text-ash mb-6">
                  {skill.description}
                </p>
              </div>

              <div className="space-y-5">
                {/* Animated Forging Power Bar */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-ash">
                    <span className="flex items-center gap-1">
                      <Flame size={11} className="text-blood" />
                      WEAPON MASTERY
                    </span>
                    <span className="text-blood font-bold">{skill.mastery}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden bg-charcoal border border-iron/80">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.mastery }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.25 + index * 0.12,
                        duration: 1.0,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="h-full bg-gradient-to-r from-blood via-[#ff2a3c] to-blood shadow-[0_0_10px_#A31320]"
                    />
                  </div>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-iron/70">
                  {skill.arsenal.map((item) => (
                    <span
                      key={item.name}
                      className="border border-iron bg-charcoal px-2.5 py-1 font-mono text-[10px] tracking-[0.15em] text-bone transition-colors group-hover:border-blood/50"
                    >
                      <strong className="text-bone">{item.name}</strong>
                      <span className="ml-1 text-[8px] text-blood">//{item.tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="looping-logos-view"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.32 }}
              className="relative flex flex-1 flex-col items-center justify-between py-2"
            >
              {/* Header Mode Looping */}
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.24em] text-[#ff2a3c]">
                  <Sparkles size={11} className="animate-spin" />
                  RELIC STREAM ACTIVE
                </span>
                <h4 className="mt-1 font-display text-base font-bold tracking-widest text-bone">
                  {skill.title}
                </h4>
              </div>

              {/* Arena Looping Logo Berjalan (Seamless Infinite Loop) */}
              <div className="relative my-4 w-full overflow-hidden border-y border-blood/40 bg-obsidian/90 py-5">
                {/* Gradient Fade Kiri & Kanan */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0a0607] to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0a0607] to-transparent" />

                {/* Jalur Logo Looping Terus-Menerus */}
                <motion.div
                  animate={{ x: ["0%", "-33.333%"] }}
                  transition={{
                    duration: skill.arsenal.length * 2.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex w-max items-center gap-4 px-2"
                >
                  {loopingItems.map((item, idx) => (
                    <motion.div
                      key={`${item.name}-${idx}`}
                      animate={{ y: [0, -4, 0] }}
                      transition={{
                        duration: 2.2,
                        delay: (idx % skill.arsenal.length) * 0.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-2 border border-blood/60 bg-charcoal/95 p-2 shadow-[0_0_18px_rgba(163,19,32,0.25)]"
                    >
                      <SkillLogoIcon name={item.name} />
                      <span className="text-center font-mono text-[9px] font-bold tracking-[0.14em] text-bone leading-tight">
                        {item.name}
                      </span>
                      <span className="font-mono text-[7px] tracking-[0.18em] text-blood">
                        {item.tag}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Footer Mode Looping */}
              <div className="flex w-full items-center justify-between pt-2 font-mono text-[10px] tracking-[0.18em] text-ash">
                <span>{skill.arsenal.length} RELICS EQUIPPED</span>
                <span className="inline-flex items-center gap-1 text-blood font-bold">
                  <RotateCcw size={11} />
                  TAP TO RETURN
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function Skills() {
  const [typedSubtitle, setTypedSubtitle] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [inspectedSkill, setInspectedSkill] = useState(forgedArsenal[0]);

  // Efek Ketik (Typewriter) untuk Subjudul Section
  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      setTypedSubtitle(subtitleFullText.slice(0, idx));
      if (idx >= subtitleFullText.length) {
        clearInterval(interval);
      }
    }, 34);
    return () => clearInterval(interval);
  }, []);

  const visibleArsenal =
    activeFilter === "ALL"
      ? forgedArsenal
      : forgedArsenal.filter((item) => item.category === activeFilter);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const matched =
      filterId === "ALL"
        ? forgedArsenal
        : forgedArsenal.filter((item) => item.category === filterId);
    if (matched.length > 0 && !matched.some((m) => m.id === inspectedSkill.id)) {
      setInspectedSkill(matched[0]);
    }
  };

  return (
    <section
      id="skills"
      className="relative border-b border-iron py-20 md:py-28 bg-charcoal/30 overflow-hidden"
    >
      {/* Background Ambient Crimson Glow */}
      <motion.div
        animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-blood/20 blur-[160px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 md:px-14">
        {/* Section Title + Interactive Filter Tabs */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-blood"
            >
              <span className="h-1.5 w-1.5 bg-blood animate-ping" />
              CHAPTER 02 // THE ARSENAL
            </motion.span>

            {/* Judul Utama Muncul per Kata */}
            <h2 className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-bone uppercase">
              {headerWords.map((word, idx) => (
                <span key={word + idx} className="inline-block overflow-hidden">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.08 + idx * 0.09,
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block ${
                      word === "CRAFT"
                        ? "text-blood drop-shadow-[0_0_22px_rgba(163,19,32,0.75)]"
                        : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>

            {/* Subjudul dengan Efek Ketik + Kursor Merah */}
            <p className="mt-2 min-h-[1.8rem] font-heading italic text-lg sm:text-xl text-ash">
              {typedSubtitle}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
                className="ml-1 inline-block h-4 w-[2px] translate-y-0.5 bg-[#ff2a3c]"
              />
            </p>
          </div>

          {/* Filter Kategori Arsenal */}
          <div
            role="tablist"
            aria-label="Filter kategori senjata"
            className="flex flex-wrap gap-2"
          >
            {ARSENAL_FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`cursor-pointer border px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] transition-all duration-300 ${
                    active
                      ? "border-[#ff2a3c] bg-blood/25 text-bone shadow-[0_0_20px_rgba(163,19,32,0.45)]"
                      : "border-iron bg-obsidian/90 text-ash hover:border-blood/60 hover:text-bone"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dual-Direction Kinetic Skill Ticker */}
        <div className="mb-10 space-y-2.5 border-y border-iron bg-obsidian/90 py-3.5 overflow-hidden select-none">
          <div className="flex overflow-hidden">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="flex shrink-0 items-center gap-6 pr-6"
            >
              {[...marqueeRow1, ...marqueeRow1].map((item, idx) => (
                <span
                  key={`r1-${idx}`}
                  className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-bone/85"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-blood" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="flex overflow-hidden">
            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="flex shrink-0 items-center gap-6 pr-6"
            >
              {[...marqueeRow2, ...marqueeRow2].map((item, idx) => (
                <span
                  key={`r2-${idx}`}
                  className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-ash"
                >
                  <span className="text-blood">✦</span>
                  {item}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Tactical Weapon Telemetry Strip (Sinkron dengan kartu yang di-hover / diklik) */}
        <div className="mb-8 border border-[#ff2a3c]/50 bg-obsidian/95 p-5 sm:p-6 shadow-[0_0_30px_rgba(0,0,0,0.65)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={inspectedSkill.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.22em] text-blood">
                  <span className="inline-flex items-center gap-1.5">
                    <Crosshair size={12} />
                    TELEMETRY LOCK // {inspectedSkill.id}
                  </span>
                  <span className="text-iron">|</span>
                  <span className="text-ash">{inspectedSkill.combatRole}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-bone">
                  {inspectedSkill.title}{" "}
                  <span className="font-mono text-sm text-[#ff2a3c]">
                    [{inspectedSkill.mastery}]
                  </span>
                </h3>
              </div>

              {/* Rincian Bar Penguasaan Per-Relic */}
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                {inspectedSkill.arsenal.map((relic) => (
                  <div
                    key={relic.name}
                    className="flex items-center gap-2.5 border border-iron bg-charcoal/80 px-3 py-2"
                  >
                    <ShieldAlert size={12} className="shrink-0 text-blood" />
                    <div>
                      <span className="block font-mono text-[10px] font-bold tracking-[0.14em] text-bone">
                        {relic.name}
                      </span>
                      <span className="block font-mono text-[9px] text-[#ff2a3c]">
                        SYNC {relic.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Arsenal Grid */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-7 ${
            visibleArsenal.length === 1
              ? "lg:grid-cols-1 max-w-2xl mx-auto"
              : "lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleArsenal.map((skill, index) => (
              <ArsenalCard
                key={skill.id}
                skill={skill}
                index={index}
                isSelected={inspectedSkill.id === skill.id}
                onSelect={setInspectedSkill}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}