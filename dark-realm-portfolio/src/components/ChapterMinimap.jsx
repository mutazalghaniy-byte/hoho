import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

const CHAPTERS = [
  { id: "home", code: "01", label: "REALM" },
  { id: "skills", code: "02", label: "ARSENAL" },
  { id: "projects", code: "03", label: "CHRONICLES" },
];

export default function ChapterMinimap() {
  const [activeId, setActiveId] = useState("home");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.38;

      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const section = document.getElementById(CHAPTERS[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveId(CHAPTERS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToChapter = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Chapter navigation minimap"
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-start gap-4 select-none"
    >
      {/* Header Kecil Minimap */}
      <span className="font-mono text-[8px] tracking-[0.28em] text-ash/70">
        RADAR // CH
      </span>

      {/* Jalur Vertikal & Titik Bab */}
      <div className="relative flex flex-col gap-7 pl-3">
        {/* Garis Latar Belakang */}
        <div className="absolute top-1.5 bottom-1.5 left-[5px] w-[1px] bg-iron" />

        {/* Garis Progres Scroll Merah */}
        <motion.div
          style={{ scaleY: smoothProgress, transformOrigin: "top" }}
          className="absolute top-1.5 bottom-1.5 left-[5px] w-[1.5px] bg-gradient-to-b from-blood via-[#ff2a3c] to-blood shadow-[0_0_8px_#ff2a3c]"
        />

        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;

          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollToChapter(chapter.id)}
              className="group relative flex cursor-pointer items-center gap-3 text-left focus:outline-none"
            >
              {/* Indikator Titik / Simbol Brand of Sacrifice */}
              <div className="relative -ml-3 flex h-4 w-4 items-center justify-center">
                {isActive ? (
                  <motion.div
                    layoutId="activeBrandSigil"
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className="flex h-5 w-5 items-center justify-center border border-[#ff2a3c] bg-[#160709] shadow-[0_0_12px_rgba(255,42,60,0.85)]"
                  >
                    {/* Mini Brand of Sacrifice SVG */}
                    <svg viewBox="0 0 24 32" className="h-3.5 w-auto" fill="none">
                      <path
                        d="M12 2 L12 30 M6 8 L18 19 M18 8 L6 19 M6 8 L12 2 L18 8 M7 18 L12 25 L17 18"
                        stroke="#ff2a3c"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                ) : (
                  <span className="h-2 w-2 rotate-45 border border-ash/60 bg-obsidian transition-colors group-hover:border-blood group-hover:bg-blood/40" />
                )}
              </div>

              {/* Label Nomor & Nama Bab */}
              <div className="flex flex-col">
                <span
                  className={`font-mono text-[9px] tracking-[0.2em] transition-colors ${
                    isActive
                      ? "font-bold text-[#ff2a3c]"
                      : "text-ash/60 group-hover:text-bone"
                  }`}
                >
                  {chapter.code}
                </span>
                <span
                  className={`font-mono text-[9px] tracking-[0.22em] transition-all duration-300 ${
                    isActive
                      ? "translate-x-0.5 font-bold text-bone opacity-100"
                      : "text-ash/50 opacity-0 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {chapter.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}