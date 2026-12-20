import { motion } from "motion/react";

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-[#A31320]/40 bg-[#060606] overflow-hidden">
      {/* Garis Laser Crimson di Puncak Footer */}
      <motion.div
        animate={{
          opacity: [0.4, 1, 0.4],
          scaleX: [0.85, 1.15, 0.85],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="mx-auto h-[2px] w-44 bg-gradient-to-r from-transparent via-[#ff1e32] to-transparent shadow-[0_0_18px_#A31320]"
      />

      {/* Kontainer Kompak & Sejajar Margin Global */}
      <div className="realm-container py-6 md:py-7 flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Kiri: Brand Logo dengan Animasi Eclipse Arcane yang Intens */}
        <div className="flex items-center gap-4">
          <a
            href="#top"
            onClick={scrollToTop}
            className="group relative inline-flex items-center gap-3.5 py-1.5 px-2"
          >
            {/* Arena Animasi Segel di Sekitar Logo */}
            <div className="relative flex h-12 w-12 items-center justify-center">
              {/* 1. Aura Ledakan Crimson Berdenyut */}
              <motion.div
                animate={{
                  scale: [1, 1.45, 1],
                  opacity: [0.35, 0.8, 0.35],
                }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-0 rounded-full bg-[#A31320]/40 blur-md group-hover:bg-[#ff1e32]/70"
              />

              {/* 2. Cincin Gerhana Luar (Berputar Searah Jarum Jam + Membesar saat Hover) */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#A31320] group-hover:scale-125 group-hover:border-[#ff2e42] transition-transform duration-300"
              />

              {/* 3. Segel Berlian / Rune Dalam (Berputar Berlawanan Arah) */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-1.5 border border-[#E8E2D6]/35 group-hover:border-[#ff1e32] group-hover:scale-110 transition-all duration-300"
              />

              {/* 4. Gelombang Kejut (Shockwave Ring) Memancar Keluar */}
              <motion.div
                animate={{
                  scale: [0.7, 1.7],
                  opacity: [0.85, 0],
                }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 rounded-full border border-[#ff1e32]"
              />

              {/* 5. Percikan Bara Api (Embers) Mengorbit */}
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-0"
              >
                <span className="absolute -top-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#ff2a3c] shadow-[0_0_8px_#ff1e32]" />
                <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#E8E2D6] shadow-[0_0_6px_#ffffff]" />
              </motion.span>

              {/* Ikon Brand of Sacrifice Bergetar Halus */}
              <motion.svg
                animate={{
                  scale: [1, 1.12, 0.96, 1.08, 1],
                  filter: [
                    "drop-shadow(0 0 6px rgba(163,19,32,0.8))",
                    "drop-shadow(0 0 16px rgba(255,30,50,1))",
                    "drop-shadow(0 0 6px rgba(163,19,32,0.8))",
                  ],
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 h-6 w-4 text-[#ff1e32] group-hover:scale-125 transition-transform"
                viewBox="0 0 24 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                aria-hidden="true"
              >
                <path d="M12 2v32M12 2 5 11l7 7 7-7-7-9ZM12 18l-7 7 7 9 7-9-7-7Z" />
              </motion.svg>
            </div>

            {/* Teks Brand */}
            <div className="flex flex-col">
              <span className="font-display text-lg font-bold tracking-[0.22em] text-[#E8E2D6] group-hover:text-white transition-colors">
                GHANIY<span className="text-[#ff1e32]">.</span>
              </span>
              <span className="font-mono text-[9px] tracking-[0.22em] text-[#77716b]">
                DARK REALM // STRUGGLER
              </span>
            </div>
          </a>
        </div>

        {/* Tengah: Status & Copyright Ringkas */}
        <div className="flex flex-col items-center text-center gap-1">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#A31320]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff1e32] shadow-[0_0_8px_#ff1e32] animate-ping" />
            INTERSTICE REALM // 2026
          </span>
          <p className="font-mono text-[10px] tracking-[0.15em] text-[#77716b]">
            © 2026 GHANIY. FORGED IN DARKNESS &amp; CODE.
          </p>
        </div>

        {/* Kanan: Tombol Kembali ke Atas yang Ramping */}
        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={{ y: -2, borderColor: "#A31320" }}
          whileTap={{ scale: 0.96 }}
          className="cursor-pointer border border-[#262423] bg-[#0d0c0c] px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-[#E8E2D6] hover:bg-[#A31320]/15 hover:text-[#ff2a3c] transition-colors"
        >
          ASCEND TO TOP ↑
        </motion.button>
      </div>
    </footer>
  );
}