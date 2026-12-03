import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const leftNav = [
  { num: "I", label: "ABOUT", to: "/about" },
  { num: "II", label: "EDUCATION", to: "/education" },
  { num: "III", label: "ORGANIZATION", to: "/organization" },
];

const rightNav = [
  { num: "IV", label: "JOURNEY", to: "/#projects" },
  { num: "V", label: "CONTACT", to: "/contact" },
];

const allNav = [...leftNav, ...rightNav];

const collisionSparks = [
  { id: 1, x: [0, -45], y: [0, -35] },
  { id: 2, x: [0, 45], y: [0, -35] },
  { id: 3, x: [0, -40], y: [0, 38] },
  { id: 4, x: [0, 40], y: [0, 38] },
  { id: 5, x: [0, 0], y: [0, -48] },
  { id: 6, x: [0, 0], y: [0, 48] },
  { id: 7, x: [0, -52], y: [0, 0] },
  { id: 8, x: [0, 52], y: [0, 0] },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 90);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const isCollapsed = isScrolled && !isHovered && !menuOpen;

  const isActiveNav = (to) => {
    if (to === "/contact") {
      return (
        location.pathname === "/contact" || location.pathname === "/contack"
      );
    }
    if (to === "/organization") {
      return (
        location.pathname === "/organization" ||
        location.pathname === "/organisasi"
      );
    }
    if (to === "/#projects") {
      return location.pathname === "/" && location.hash === "#projects";
    }
    return location.pathname === to;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center pointer-events-none px-4 pt-3 md:pt-5">
      <motion.div
        layout
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        transition={{
          layout: { type: "spring", stiffness: 450, damping: 32 },
        }}
        className={`pointer-events-auto relative flex items-center justify-center transition-colors duration-300 ${
          isCollapsed
            ? "overflow-visible border border-[#A31320] bg-[#090909]/40 p-4 backdrop-blur-md shadow-[0_0_50px_rgba(163,19,32,0.95),inset_0_0_24px_rgba(163,19,32,0.7)] cursor-pointer"
            : "w-full max-w-7xl border border-[#292929] bg-[#090909]/95 px-5 py-3.5 md:px-8 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
        }`}
      >
        {/* =========================================================
            EFEK SAAT SCROLL (COLLAPSED):
            AURA MERAH, PETIR MERAH, & DUA PEDANG RAKSASA BERADU DI TENGAH
        ========================================================= */}
        <AnimatePresence>
          {isCollapsed && (
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-20"
              aria-hidden="true"
            >
              {/* 1. Aura Merah Inti Berdenyut Brutal */}
              <motion.div
                animate={{
                  scale: [0.95, 1.9, 1.15, 2.1, 0.95],
                  opacity: [0.65, 1, 0.7, 1, 0.65],
                }}
                transition={{
                  duration: 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute h-20 w-20 rounded-full bg-[#A31320] blur-xl"
              />

              {/* 2. Gelombang Kejut Aura Merah */}
              <motion.span
                animate={{ scale: [0.7, 2.8], opacity: [0.95, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "easeOut" }}
                className="absolute h-14 w-14 border border-[#ff2438]"
              />
              <motion.span
                animate={{ scale: [0.7, 3.2], opacity: [0.85, 0] }}
                transition={{
                  duration: 0.5,
                  delay: 0.25,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="absolute h-14 w-14 rotate-45 border border-[#A31320]"
              />

              {/* 3. Kilatan Petir Merah Menyambar di Sekeliling Logo */}
              <motion.svg
                viewBox="0 0 160 160"
                className="absolute -inset-12 h-40 w-40 overflow-visible"
                fill="none"
              >
                <motion.path
                  d="M12 18 L46 42 L34 56 L68 74"
                  stroke="#ff2a3c"
                  strokeWidth="2.6"
                  animate={{ opacity: [0, 1, 0, 1, 0] }}
                  transition={{ duration: 0.28, repeat: Infinity }}
                  style={{ filter: "drop-shadow(0 0 10px #ff1e32)" }}
                />
                <motion.path
                  d="M148 20 L112 44 L124 58 L90 74"
                  stroke="#ff1e32"
                  strokeWidth="2.6"
                  animate={{ opacity: [1, 0, 1, 0, 1] }}
                  transition={{ duration: 0.25, repeat: Infinity }}
                  style={{ filter: "drop-shadow(0 0 10px #ff1e32)" }}
                />
                <motion.path
                  d="M16 140 L48 114 L36 100 L70 86"
                  stroke="#A31320"
                  strokeWidth="2.4"
                  animate={{ opacity: [0, 1, 0, 0, 1] }}
                  transition={{ duration: 0.32, repeat: Infinity }}
                  style={{ filter: "drop-shadow(0 0 10px #ff2a3c)" }}
                />
                <motion.path
                  d="M144 138 L110 112 L122 98 L88 86"
                  stroke="#ff3b4e"
                  strokeWidth="2.4"
                  animate={{ opacity: [1, 0, 0, 1, 0] }}
                  transition={{ duration: 0.26, repeat: Infinity }}
                  style={{ filter: "drop-shadow(0 0 10px #ff1e32)" }}
                />
              </motion.svg>

              {/* 4. PEDANG RAKSASA KIRI DILEMPAR KE TENGAH */}
              <motion.div
                animate={{
                  x: [-280, -34, -46, -280],
                  rotate: [-14, 16, 10, -14],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 0.85,
                  times: [0, 0.26, 0.44, 1],
                  repeat: Infinity,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute flex items-center"
              >
                <svg
                  viewBox="0 0 240 60"
                  className="h-14 w-60 drop-shadow-[0_0_18px_rgba(255,30,50,1)]"
                  fill="none"
                >
                  <circle cx="14" cy="30" r="5" fill="#A31320" />
                  <rect x="19" y="24" width="36" height="12" fill="#292929" />
                  <path
                    d="M25 24l8 12m6-12 8 12"
                    stroke="#77716B"
                    strokeWidth="2"
                  />
                  <path d="M55 8h11l4 22-4 22H55l3-22-3-22Z" fill="#A31320" />
                  <path
                    d="M67 15 206 18 236 30 206 42 67 45V15Z"
                    fill="#E8E2D6"
                  />
                  <path d="M67 30h166" stroke="#090909" strokeWidth="2.5" />
                  <path
                    d="M69 17 205 20 232 30"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>

              {/* 5. PEDANG RAKSASA KANAN DILEMPAR KE TENGAH */}
              <motion.div
                animate={{
                  x: [280, 34, 46, 280],
                  rotate: [14, -16, -10, 14],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 0.85,
                  times: [0, 0.26, 0.44, 1],
                  repeat: Infinity,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute flex items-center"
              >
                <svg
                  viewBox="0 0 240 60"
                  className="h-14 w-60 -scale-x-100 drop-shadow-[0_0_18px_rgba(255,30,50,1)]"
                  fill="none"
                >
                  <circle cx="14" cy="30" r="5" fill="#A31320" />
                  <rect x="19" y="24" width="36" height="12" fill="#292929" />
                  <path
                    d="M25 24l8 12m6-12 8 12"
                    stroke="#77716B"
                    strokeWidth="2"
                  />
                  <path d="M55 8h11l4 22-4 22H55l3-22-3-22Z" fill="#A31320" />
                  <path
                    d="M67 15 206 18 236 30 206 42 67 45V15Z"
                    fill="#E8E2D6"
                  />
                  <path d="M67 30h166" stroke="#090909" strokeWidth="2.5" />
                  <path
                    d="M69 17 205 20 232 30"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>

              {/* 6. KILATAN LEDAKAN TABRAKAN PEDANG DI TENGAH LOGO */}
              <motion.div
                animate={{
                  scale: [0, 0, 2.8, 0],
                  opacity: [0, 0, 1, 0],
                  rotate: [0, 0, 45, 90],
                }}
                transition={{
                  duration: 0.85,
                  times: [0, 0.24, 0.3, 0.62],
                  repeat: Infinity,
                }}
                className="absolute h-16 w-16 border-2 border-[#ff3b4e] bg-[#ff1e32]/50 blur-[2px]"
              />

              {/* 7. Percikan Bara Tabrakan */}
              {collisionSparks.map((spark) => (
                <motion.span
                  key={spark.id}
                  animate={{
                    x: spark.x,
                    y: spark.y,
                    opacity: [0, 1, 0],
                    scale: [0.5, 1.8, 0],
                  }}
                  transition={{
                    duration: 0.85,
                    times: [0, 0.28, 0.68],
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute h-1.5 w-1.5 bg-[#ff2a3c] shadow-[0_0_12px_#ff1e32]"
                />
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* =========================================================
            STRUKTUR LAYOUT: MENU KIRI — LOGO TENGAH (/) — MENU KANAN
        ========================================================= */}
        <div
          className={`relative z-30 flex items-center justify-between ${
            isCollapsed ? "w-auto justify-center" : "w-full"
          }`}
        >
          {/* SISI KIRI: ABOUT, EDUCATION, & ORGANIZATION */}
          <AnimatePresence mode="popLayout">
            {!isCollapsed && (
              <motion.nav
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                aria-label="Left navigation"
                className="hidden lg:flex flex-1 items-center justify-start gap-6 xl:gap-8"
              >
                {leftNav.map((item) => {
                  const active = isActiveNav(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMenu}
                      className={`group relative py-1.5 font-mono text-xs tracking-[0.18em] transition-colors ${
                        active
                          ? "text-[#E8E2D6]"
                          : "text-[#E8E2D6]/80 hover:text-[#E8E2D6]"
                      }`}
                    >
                      <span className="text-[#A31320] mr-1.5">CH.{item.num}</span>
                      <span>{item.label}</span>
                      <span
                        className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A31320] shadow-[0_0_8px_#A31320] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* TENGAH: LOGO & BRAND OF SACRIFICE -> MENGARAH KE HALAMAN UTAMA (/) */}
          <Link
            to="/"
            onClick={closeMenu}
            aria-label="Hero Home"
            className={`group relative flex items-center justify-center ${
              isCollapsed ? "gap-0" : "gap-3 mx-auto lg:mx-6"
            }`}
          >
            <motion.div
              animate={
                isCollapsed
                  ? {
                      scale: [1, 1.5, 0.85, 1.45, 0.9, 1],
                      rotate: [0, -10, 10, -7, 7, 0],
                      x: [0, -2.5, 2.5, -2, 2, 0],
                      filter: [
                        "drop-shadow(0 0 12px #A31320)",
                        "drop-shadow(0 0 30px #ff1e32) brightness(1.8)",
                        "drop-shadow(0 0 14px #A31320)",
                      ],
                    }
                  : {
                      scale: [1, 1.24, 0.96, 1.18, 1],
                      rotate: 0,
                      x: 0,
                      filter: [
                        "drop-shadow(0 0 6px rgba(163,19,32,0.6))",
                        "drop-shadow(0 0 18px rgba(255,30,50,0.95))",
                        "drop-shadow(0 0 6px rgba(163,19,32,0.6))",
                      ],
                    }
              }
              transition={{
                duration: isCollapsed ? 0.16 : 0.48,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex items-center justify-center"
            >
              <svg
                className={`transition-all duration-300 ${
                  isCollapsed
                    ? "h-9 w-7 text-[#ff2438]"
                    : "h-7 w-5 text-[#A31320]"
                }`}
                viewBox="0 0 24 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path d="M12 2v32M12 2 5 11l7 7 7-7-7-9ZM12 18l-7 7 7 9 7-9-7-7Z" />
              </svg>
            </motion.div>

            {/* Nama Brand */}
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-start overflow-hidden whitespace-nowrap"
              >
                <span className="font-display text-lg md:text-xl font-extrabold tracking-[0.26em] text-[#E8E2D6]">
                  MUTAZ<span className="text-[#A31320]">.</span>
                </span>
                <span className="font-mono text-[8px] tracking-[0.28em] text-[#77716B]">
                  DARK REALM
                </span>
              </motion.div>
            )}
          </Link>

          {/* SISI KANAN: JOURNEY (/#projects) & CONTACT (/contact) */}
          <AnimatePresence mode="popLayout">
            {!isCollapsed && (
              <motion.nav
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                aria-label="Right navigation"
                className="hidden lg:flex flex-1 items-center justify-end gap-6 xl:gap-8"
              >
                {rightNav.map((item) => {
                  const active = isActiveNav(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMenu}
                      className={`group relative py-1.5 font-mono text-xs tracking-[0.18em] transition-colors ${
                        active
                          ? "text-[#E8E2D6]"
                          : "text-[#E8E2D6]/80 hover:text-[#E8E2D6]"
                      }`}
                    >
                      <span className="text-[#A31320] mr-1.5">CH.{item.num}</span>
                      <span>{item.label}</span>
                      <span
                        className={`absolute bottom-0 left-0 h-[1.5px] bg-[#A31320] shadow-[0_0_8px_#A31320] transition-all duration-300 ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* TOMBOL MENU MOBILE & TABLET */}
          {!isCollapsed && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex lg:hidden h-10 w-10 items-center justify-center border border-[#292929] bg-[#171717] text-[#E8E2D6] hover:border-[#A31320] hover:text-[#A31320]"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          )}
        </div>

        {/* MOBILE / TABLET DROPDOWN DRAWER */}
        <AnimatePresence>
          {menuOpen && !isCollapsed && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="fixed top-[76px] left-4 right-4 border border-[#292929] bg-[#090909]/98 px-6 py-3 shadow-2xl lg:hidden z-40"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col divide-y divide-[#292929]">
                {allNav.map((item) => {
                  const active = isActiveNav(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMenu}
                      className={`flex items-center justify-between py-3.5 font-mono text-xs tracking-[0.2em] ${
                        active
                          ? "text-[#A31320]"
                          : "text-[#E8E2D6] hover:text-[#A31320]"
                      }`}
                    >
                      <span>
                        <strong className="text-[#A31320] mr-3">
                          CH.{item.num}
                        </strong>
                        {item.label}
                      </span>
                      <ArrowUpRight size={15} className="text-[#A31320]" />
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}