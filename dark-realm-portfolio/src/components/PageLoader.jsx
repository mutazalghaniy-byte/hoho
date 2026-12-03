import { motion, AnimatePresence } from "motion/react";

const routeLabels = {
  "/": "REALM // HOME",
  "/about": "CH.I // ABOUT",
  "/education": "CH.II // EDUCATION",
  "/organization": "CH.III // ORGANIZATION",
  "/organisasi": "CH.III // ORGANIZATION",
  "/contact": "CH.IV // CONTACT",
  "/contack": "CH.IV // CONTACT",
};

const slashSparks = [
  { id: 1, left: "22%", top: "74%", dx: -28, dy: -26 },
  { id: 2, left: "38%", top: "60%", dx: 24, dy: 28 },
  { id: 3, left: "52%", top: "48%", dx: -32, dy: -22 },
  { id: 4, left: "66%", top: "36%", dx: 30, dy: 24 },
  { id: 5, left: "78%", top: "24%", dx: -22, dy: -30 },
];

export default function PageLoader({ isLoading, pathname = "/" }) {
  const targetLabel =
    routeLabels[pathname] ||
    `REALM // ${pathname.replace("/", "").toUpperCase() || "HOME"}`;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 overflow-hidden pointer-events-auto"
          aria-hidden="true"
        >
          {/* PANEL ATAS-KIRI (Terbelah Diagonal & Terbuka ke Kiri Atas) */}
          <motion.div
            initial={{ x: "0%", y: "0%" }}
            animate={{ x: ["0%", "0%", "-105%"], y: ["0%", "0%", "-105%"] }}
            transition={{
              duration: 0.58,
              times: [0, 0.42, 1],
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{
              clipPath: "polygon(0 0, 100% 0, 0 100%)",
            }}
            className="absolute inset-0 bg-[#060608]"
          >
            <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#4d4444_1px,transparent_1px)] [background-size:22px_22px]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(163,19,32,0.28),transparent_65%)]" />
            <span className="pointer-events-none absolute top-6 left-6 h-5 w-5 border-t-2 border-l-2 border-[#ff2a3c]" />
          </motion.div>

          {/* PANEL BAWAH-KANAN (Terbelah Diagonal & Terbuka ke Kanan Bawah) */}
          <motion.div
            initial={{ x: "0%", y: "0%" }}
            animate={{ x: ["0%", "0%", "105%"], y: ["0%", "0%", "105%"] }}
            transition={{
              duration: 0.58,
              times: [0, 0.42, 1],
              ease: [0.76, 0, 0.24, 1],
            }}
            style={{
              clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
            }}
            className="absolute inset-0 bg-[#09080a]"
          >
            <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#4d4444_1px,transparent_1px)] [background-size:22px_22px]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_65%_65%,rgba(163,19,32,0.28),transparent_65%)]" />
            <span className="pointer-events-none absolute bottom-6 right-6 h-5 w-5 border-b-2 border-r-2 border-[#ff2a3c]" />
          </motion.div>

          {/* JEJAK TEBASAN PEDANG DIAGONAL (INK & CRIMSON BLADE SLASH) */}
          <svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          >
            {/* Aura Merah Tebasan */}
            <motion.line
              x1="-40"
              y1="1040"
              x2="1040"
              y2="-40"
              stroke="#A31320"
              strokeWidth="26"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.9, 0],
              }}
              transition={{
                duration: 0.54,
                times: [0, 0.32, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ filter: "blur(8px)" }}
            />

            {/* Bilah Cahaya Tebasan Crimson */}
            <motion.line
              x1="-40"
              y1="1040"
              x2="1040"
              y2="-40"
              stroke="#ff2a3c"
              strokeWidth="7"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 0.5,
                times: [0, 0.28, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{ filter: "drop-shadow(0 0 14px #ff1e32)" }}
            />

            {/* Inti Kilatan Baja Putih */}
            <motion.line
              x1="-40"
              y1="1040"
              x2="1040"
              y2="-40"
              stroke="#E8E2D6"
              strokeWidth="2.5"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 0.46,
                times: [0, 0.26, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </svg>

          {/* PERCIKAN BARA API DI SEPANJANG GARIS TEBASAN */}
          {slashSparks.map((spark) => (
            <motion.span
              key={spark.id}
              style={{ left: spark.left, top: spark.top }}
              initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
              animate={{
                scale: [0, 1.6, 0],
                opacity: [0, 1, 0],
                x: [0, spark.dx],
                y: [0, spark.dy],
              }}
              transition={{
                duration: 0.42,
                delay: 0.08 + spark.id * 0.025,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute h-2 w-2 rotate-45 bg-[#ff2a3c] shadow-[0_0_12px_#ff1e32]"
            />
          ))}

          {/* BRAND OF SACRIFICE & LABEL BAB TUJUAN DI TENGAH */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.9, 1.04, 1, 0.94],
            }}
            transition={{
              duration: 0.54,
              times: [0, 0.22, 0.62, 1],
              ease: "easeOut",
            }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="relative flex items-center justify-center">
              <motion.span
                animate={{ scale: [0.8, 2.2], opacity: [0.85, 0] }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="absolute h-16 w-16 rotate-45 border border-[#ff2a3c]"
              />

              <motion.svg
                animate={{
                  scale: [0.95, 1.18, 0.95],
                  filter: [
                    "drop-shadow(0 0 10px rgba(163,19,32,0.7))",
                    "drop-shadow(0 0 26px rgba(255,42,60,1))",
                    "drop-shadow(0 0 10px rgba(163,19,32,0.7))",
                  ],
                }}
                transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
                className="h-14 w-10 text-[#ff2a3c]"
                viewBox="0 0 24 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <path d="M12 2v32M12 2 5 11l7 7 7-7-7-9ZM12 18l-7 7 7 9 7-9-7-7Z" />
              </motion.svg>
            </div>

            <div className="mt-6 flex flex-col items-center gap-1.5 border border-[#292929] bg-[#060608]/95 px-5 py-2.5 shadow-[0_0_30px_rgba(0,0,0,0.95)]">
              <span className="font-mono text-[9px] tracking-[0.28em] text-[#77716B]">
                SHIFTING REALM...
              </span>
              <span className="font-display text-base sm:text-lg font-extrabold tracking-[0.24em] text-[#E8E2D6]">
                {targetLabel}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}