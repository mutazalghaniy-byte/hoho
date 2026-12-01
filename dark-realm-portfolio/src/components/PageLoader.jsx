import { motion, AnimatePresence } from "motion/react";

const routeLabels = {
  "/": "REALM // HOME",
  "/about": "CH.I // ABOUT",
  "/education": "CH.II // EDUCATION",
  "/contact": "CH.IV // CONTACT",
  "/contack": "CH.IV // CONTACT",
};

export default function PageLoader({ isLoading, pathname }) {
  const targetLabel =
    routeLabels[pathname] || `REALM // ${pathname.replace("/", "").toUpperCase() || "HOME"}`;

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060608]/95 backdrop-blur-md pointer-events-auto"
        >
          {/* Grid Latar & Cahaya Crimson */}
          <div className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#4d4444_1px,transparent_1px)] [background-size:22px_22px]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(163,19,32,0.28),transparent_60%)]" />

          {/* Garis Siku Brutalist Sudut Layar */}
          <span className="pointer-events-none absolute top-6 left-6 h-5 w-5 border-t-2 border-l-2 border-[#ff2a3c]" />
          <span className="pointer-events-none absolute top-6 right-6 h-5 w-5 border-t-2 border-r-2 border-[#ff2a3c]" />
          <span className="pointer-events-none absolute bottom-6 left-6 h-5 w-5 border-b-2 border-l-2 border-[#ff2a3c]" />
          <span className="pointer-events-none absolute bottom-6 right-6 h-5 w-5 border-b-2 border-r-2 border-[#ff2a3c]" />

          {/* Simbol Brand of Sacrifice + Gelombang Kejut */}
          <div className="relative flex items-center justify-center">
            <motion.span
              animate={{ scale: [0.8, 2.3], opacity: [0.85, 0] }}
              transition={{ duration: 0.75, repeat: Infinity, ease: "easeOut" }}
              className="absolute h-16 w-16 rotate-45 border border-[#ff2a3c]"
            />
            <motion.span
              animate={{ scale: [0.8, 2.7], opacity: [0.6, 0] }}
              transition={{
                duration: 0.75,
                delay: 0.25,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute h-16 w-16 border border-[#A31320]"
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
              transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut" }}
              className="h-14 w-10 text-[#ff2a3c]"
              viewBox="0 0 24 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            >
              <path d="M12 2v32M12 2 5 11l7 7 7-7-7-9ZM12 18l-7 7 7 9 7-9-7-7Z" />
            </motion.svg>
          </div>

          {/* Label Rute Tujuan */}
          <div className="mt-8 flex flex-col items-center gap-2 text-center">
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#77716B]">
              SHIFTING REALM...
            </span>
            <span className="font-display text-lg sm:text-xl font-extrabold tracking-[0.24em] text-[#E8E2D6]">
              {targetLabel}
            </span>
          </div>

          {/* Progress Bar Crimson */}
          <div className="mt-5 h-[2px] w-56 sm:w-64 overflow-hidden bg-[#292929]">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full bg-gradient-to-r from-[#A31320] via-[#ff2a3c] to-[#E8E2D6] shadow-[0_0_12px_#ff2a3c]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}