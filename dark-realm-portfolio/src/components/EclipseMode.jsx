import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Eye } from "lucide-react";

export default function EclipseMode() {
  const [isEclipse, setIsEclipse] = useState(() => {
    try {
      return localStorage.getItem("dark_realm_eclipse") === "true";
    } catch {
      return false;
    }
  });

  // Buat partikel bara api (embers) statis agar ringan & halus
  const embers = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 5.7 + 3) % 100}%`,
        size: 2 + (i % 3),
        duration: 6 + (i % 5) * 1.4,
        delay: (i % 6) * 0.7,
        drift: i % 2 === 0 ? 28 : -28,
      })),
    []
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isEclipse) {
      root.classList.add("eclipse-active");
    } else {
      root.classList.remove("eclipse-active");
    }

    try {
      localStorage.setItem("dark_realm_eclipse", String(isEclipse));
    } catch {
      // Abaikan jika storage diblokir browser
    }
  }, [isEclipse]);

  return (
    <>
      {/* Overlay Atmosfer Gerhana (Crimson Mist + Bara Api Melayang) */}
      <AnimatePresence>
        {isEclipse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
            aria-hidden="true"
          >
            {/* Vignette Merah Darah di Pinggir Layar */}
            <div className="absolute inset-0 shadow-[inset_0_0_130px_rgba(163,19,32,0.45)]" />

            {/* Kabut Gerhana (Crimson Mist) */}
            <motion.div
              animate={{
                opacity: [0.16, 0.28, 0.16],
                scale: [1, 1.06, 1],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#a31320]/25 blur-[140px]"
            />

            {/* Scanline Halus Ala Tactical HUD */}
            <div
              className="absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, #ff2a3c 0px, #ff2a3c 1px, transparent 1px, transparent 4px)",
              }}
            />

            {/* Percikan Bara Api Melayang ke Atas */}
            {embers.map((ember) => (
              <motion.span
                key={ember.id}
                initial={{
                  y: "105vh",
                  x: 0,
                  opacity: 0,
                }}
                animate={{
                  y: "-10vh",
                  x: [0, ember.drift, 0],
                  opacity: [0, 0.9, 0.7, 0],
                }}
                transition={{
                  duration: ember.duration,
                  delay: ember.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  left: ember.left,
                  width: ember.size,
                  height: ember.size,
                }}
                className="absolute top-0 rounded-full bg-[#ff2a3c] shadow-[0_0_10px_#ff2a3c]"
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tombol Sakelar Melayang di Pojok Kanan Bawah */}
      <div className="fixed bottom-5 right-5 z-50">
        <motion.button
          type="button"
          onClick={() => setIsEclipse((prev) => !prev)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          title="Aktifkan/Matikan Mode Berserk Eclipse"
          className={`group flex items-center gap-2.5 border px-3.5 py-2.5 font-mono text-[10px] font-bold tracking-[0.2em] backdrop-blur-md transition-all duration-300 ${
            isEclipse
              ? "border-[#ff2a3c] bg-[#1a0508]/90 text-[#ff2a3c] shadow-[0_0_25px_rgba(255,42,60,0.55)]"
              : "border-[#292929] bg-[#090909]/85 text-[#99918a] hover:border-[#a31320] hover:text-[#e8e2d6]"
          }`}
        >
          {isEclipse ? (
            <Flame size={14} className="animate-pulse text-[#ff2a3c]" />
          ) : (
            <Eye size={14} className="text-[#a31320] group-hover:text-[#ff2a3c]" />
          )}

          <span>{isEclipse ? "ECLIPSE // ACTIVE" : "ECLIPSE // OFF"}</span>

          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              isEclipse
                ? "bg-[#ff2a3c] shadow-[0_0_8px_#ff2a3c]"
                : "bg-[#4d4444]"
            }`}
          />
        </motion.button>
      </div>
    </>
  );
}