import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
  Radio,
  Shield,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";

const contactChannels = [
  {
    id: "whatsapp",
    code: "01",
    platform: "DIRECT LINE // WHATSAPP & PHONE",
    title: "0819-5238-9821",
    subtitle:
      "Saluran komunikasi langsung untuk kolaborasi, proyek, & diskusi cepat.",
    href: "https://wa.me/6281952389821",
    secondaryHref: "tel:+6281952389821",
    actionLabel: "CHAT ON WHATSAPP",
    handle: "+62 819 5238 9821",
    copyable: "081952389821",
    icon: MessageCircle,
  },
  {
    id: "instagram",
    code: "02",
    platform: "VISUAL ARCHIVE // INSTAGRAM",
    title: "@al._gifer",
    subtitle: "Jurnal visual, eksplorasi desain, dan pembaruan karya terbaru.",
    href: "https://www.instagram.com/al._gifer/",
    actionLabel: "OPEN INSTAGRAM",
    handle: "instagram.com/al._gifer",
    icon: Shield,
  },
  {
    id: "tiktok",
    code: "03",
    platform: "MOTION & CHRONICLE // TIKTOK",
    title: "@vikrant.aksamala",
    subtitle: "Konten singkat, proses kreatif, dan catatan perjalanan digital.",
    href: "https://www.tiktok.com/@vikrant.aksamala",
    actionLabel: "OPEN TIKTOK",
    handle: "tiktok.com/@vikrant.aksamala",
    icon: Radio,
  },
];

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@$%&*//";

// Komponen Teks Efek Dekripsi / Scramble ala Sinyal Transmisi
function ScrambleText({ text, delay = 0, trigger = 0, className = "" }) {
  const [output, setOutput] = useState(text);

  const runScramble = useCallback(() => {
    let frame = 0;
    const totalFrames = Math.max(14, text.length * 2);

    const interval = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const scrambled = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < revealedCount) return text[idx];
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setOutput(scrambled);

      if (frame >= totalFrames) {
        setOutput(text);
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [text]);

  useEffect(() => {
    const timer = setTimeout(() => {
      runScramble();
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [delay, trigger, runScramble]);

  return <span className={className}>{output}</span>;
}

// Komponen Animasi Per-Huruf untuk Judul Utama
function AnimatedTitleChars({ text, baseDelay = 0.1, className = "" }) {
  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {text.split("").map((char, index) => (
        <span key={index} className="inline-block overflow-hidden">
          <motion.span
            initial={{ y: "110%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: 0.5,
              delay: baseDelay + index * 0.035,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const handleCopyPhone = (number) => {
    navigator.clipboard.writeText(number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MainLayout>
      <section className="relative min-h-[82vh] py-10 md:py-16 text-bone">
        {/* Latar Grid & Cahaya Crimson */}
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-20 bg-[radial-gradient(#4d4444_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_75%_25%,rgba(163,19,32,0.22),transparent_60%)]" />

        {/* Header Halaman */}
        <div className="flex flex-col gap-6 border-b border-iron pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to="/"
                className="mb-5 inline-flex items-center gap-2 border border-iron bg-obsidian/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-ash hover:border-blood hover:text-bone transition-colors"
              >
                <ArrowLeft size={12} className="text-blood" />
                <span>BACK TO REALM</span>
              </Link>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="flex items-center gap-2 font-mono text-[11px] tracking-[0.26em] text-blood"
            >
              <span className="h-2 w-2 rounded-full bg-[#ff2a3c] animate-ping" />
              <ScrambleText
                text="CH.IV // TRANSMISSION & CONTACT"
                delay={0.1}
              />
            </motion.span>

            <h1 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase">
              <AnimatedTitleChars text="ESTABLISH " baseDelay={0.12} />
              <motion.span
                animate={{
                  textShadow: [
                    "0 0 10px rgba(163,19,32,0.35)",
                    "0 0 26px rgba(255,42,60,0.85)",
                    "0 0 10px rgba(163,19,32,0.35)",
                  ],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-blood inline-block"
              >
                <AnimatedTitleChars text="SIGNAL" baseDelay={0.45} />
              </motion.span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.55,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-md font-mono text-xs leading-relaxed tracking-[0.08em] text-ash"
          >
            Pilih jalur transmisi di bawah ini untuk terhubung langsung melalui
            WhatsApp, panggilan telepon, atau kanal media sosial resmi.
          </motion.p>
        </div>

        {/* Kartu Kanal Kontak (3 Kolom) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {contactChannels.map((item, idx) => {
            const IconComponent = item.icon;
            const isCardHovered = hoveredCard === item.id;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.2 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative flex flex-col justify-between border border-iron bg-[#0c0809]/95 p-6 sm:p-7 hover:border-[#ff2a3c] hover:shadow-[0_0_35px_rgba(163,19,32,0.35)] transition-all duration-300"
              >
                {/* Nomor Indeks Pojok Kanan Atas */}
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 + idx * 0.12 }}
                  className="absolute top-4 right-5 font-mono text-[11px] font-bold tracking-[0.2em] text-blood"
                >
                  /{item.code}
                </motion.span>

                <div>
                  {/* Ikon Emblem */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ff2a3c]/80 bg-blood/15 text-[#ff2a3c] group-hover:bg-blood group-hover:text-bone transition-colors">
                    <IconComponent size={20} />
                  </div>

                  {/* Label Platform dengan Efek Slide + Fade */}
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + idx * 0.12,
                    }}
                    className="mt-5 block font-mono text-[10px] tracking-[0.2em] text-ash group-hover:text-bone/90 transition-colors"
                  >
                    {item.platform}
                  </motion.span>

                  {/* Nama Akun / Nomor HP dengan Efek Scramble saat Muncul & Saat Hover */}
                  <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-bone break-all group-hover:text-[#ff2a3c] transition-colors">
                    <ScrambleText
                      text={item.title}
                      delay={0.32 + idx * 0.12}
                      trigger={isCardHovered ? 1 : 0}
                    />
                  </h2>

                  {/* Deskripsi Kartu dengan Efek Fade Up */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.42 + idx * 0.12,
                    }}
                    className="mt-3 text-xs sm:text-sm leading-relaxed text-bone/75"
                  >
                    {item.subtitle}
                  </motion.p>
                </div>

                {/* Tombol Aksi */}
                <div className="mt-7 border-t border-iron/80 pt-5">
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 + idx * 0.12 }}
                    className="mb-3 block font-mono text-[10px] tracking-[0.14em] text-ash"
                  >
                    {item.handle}
                  </motion.span>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 border border-[#ff2a3c] bg-blood/20 px-4 py-2.5 font-mono text-[10px] font-bold tracking-[0.18em] text-bone hover:bg-blood hover:shadow-[0_0_20px_rgba(163,19,32,0.7)] transition-all"
                    >
                      <span>{item.actionLabel}</span>
                      <ExternalLink size={12} />
                    </a>

                    {/* Khusus Kartu No HP: Tombol Telepon Langsung & Salin Nomor */}
                    {item.secondaryHref && (
                      <a
                        href={item.secondaryHref}
                        title="Panggil Langsung"
                        className="inline-flex items-center justify-center border border-iron bg-obsidian p-2.5 text-bone hover:border-blood hover:text-[#ff2a3c] transition-colors"
                      >
                        <Phone size={14} />
                      </a>
                    )}

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopyPhone(item.copyable)}
                        title="Salin Nomor HP"
                        className="inline-flex cursor-pointer items-center justify-center border border-iron bg-obsidian p-2.5 text-bone hover:border-blood hover:text-[#ff2a3c] transition-colors"
                      >
                        {copied ? (
                          <Check size={14} className="text-emerald-400" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Status Bar Bawah */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-iron bg-obsidian/90 px-5 py-3.5 font-mono text-[10px] tracking-[0.18em] text-ash"
        >
          <span className="inline-flex items-center gap-2 text-bone">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <ScrambleText
              text="STATUS: OPEN FOR COLLABORATION & INQUIRIES"
              delay={0.75}
            />
          </span>
          <span>KARAWANG — JAKARTA TIMUR, ID</span>
        </motion.div>
      </section>
    </MainLayout>
  );
}