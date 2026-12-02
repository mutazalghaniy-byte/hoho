import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
  Radio,
  Shield,
  Send,
  Mail,
  AlertCircle,
  CheckCircle2,
  Loader2,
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
const TARGET_EMAIL = "mutazalghaniy@gmail.com";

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

export default function ContactPage() {
  const [copiedKey, setCopiedKey] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${TARGET_EMAIL}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _subject: `[MUTAZ REALM] ${formData.subject || "New Signal Inquiry"}`,
            message: formData.message,
            _template: "table",
          }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <MainLayout>
      <section className="relative min-h-[82vh] pb-16 pt-6 md:pt-10 text-bone overflow-hidden">
        <div
          className="pointer-events-none absolute top-44 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blood/25 bg-blood/5 blur-[2px]"
          aria-hidden="true"
        />
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-20 bg-[radial-gradient(#4d4444_1px,transparent_1px)] [background-size:24px_24px]" />

        {/* Baris Navigasi Kembali */}
        <div className="relative z-10 mb-8 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-iron bg-obsidian/90 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-ash hover:border-blood hover:text-bone transition-colors"
          >
            <ArrowLeft size={12} className="text-blood" />
            <span>BACK TO REALM</span>
          </Link>

          <span className="font-mono text-[10px] tracking-[0.22em] text-ash">
            CH.IV // CONTACT &amp; TRANSMISSION
          </span>
        </div>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto max-w-4xl border-b border-iron pb-12 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-blood uppercase">
            <span className="h-[1px] w-8 bg-blood" />
            <ScrambleText text="CHAPTER 04 // THE SUMMONING" delay={0.1} />
            <span className="h-[1px] w-8 bg-blood" />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-bone uppercase">
            HAVE A VISION <br />
            IN THE{" "}
            <motion.span
              animate={{
                textShadow: [
                  "0 0 10px rgba(163,19,32,0.35)",
                  "0 0 26px rgba(255,42,60,0.85)",
                  "0 0 10px rgba(163,19,32,0.35)",
                ],
              }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="text-blood"
            >
              SHADOWS?
            </motion.span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl font-heading italic text-xl sm:text-2xl text-bone/85">
            &ldquo;Bring your idea into the Interstice. Together we will forge
            it into enduring form.&rdquo;
          </p>
        </motion.div>

        {/* Kartu Kanal Kontak (WhatsApp/HP, Instagram, TikTok) */}
        <div className="relative z-10 mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {contactChannels.map((item, idx) => {
            const IconComponent = item.icon;
            const isCardHovered = hoveredCard === item.id;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative flex flex-col justify-between border border-iron bg-[#0c0809]/95 p-6 sm:p-7 hover:border-[#ff2a3c] hover:shadow-[0_0_35px_rgba(163,19,32,0.35)] transition-all duration-300"
              >
                <span className="absolute top-4 right-5 font-mono text-[11px] font-bold tracking-[0.2em] text-blood">
                  /{item.code}
                </span>

                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ff2a3c]/80 bg-blood/15 text-[#ff2a3c] group-hover:bg-blood group-hover:text-bone transition-colors">
                    <IconComponent size={20} />
                  </div>

                  <span className="mt-5 block font-mono text-[10px] tracking-[0.2em] text-ash group-hover:text-bone/90 transition-colors">
                    {item.platform}
                  </span>

                  <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-bone break-all group-hover:text-[#ff2a3c] transition-colors">
                    <ScrambleText
                      text={item.title}
                      delay={0.2 + idx * 0.1}
                      trigger={isCardHovered ? 1 : 0}
                    />
                  </h2>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-bone/75">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-7 border-t border-iron/80 pt-5">
                  <span className="mb-3 block font-mono text-[10px] tracking-[0.14em] text-ash">
                    {item.handle}
                  </span>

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
                        onClick={() => handleCopy(item.copyable, "phone")}
                        title="Salin Nomor HP"
                        className="inline-flex cursor-pointer items-center justify-center border border-iron bg-obsidian p-2.5 text-bone hover:border-blood hover:text-[#ff2a3c] transition-colors"
                      >
                        {copiedKey === "phone" ? (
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

        {/* Formulir Kirim Pesan Langsung ke mutazalghaniy@gmail.com */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mt-10 grid grid-cols-1 gap-8 border border-iron bg-[#0c0809]/95 p-6 sm:p-8 lg:grid-cols-12 lg:p-10 shadow-[0_0_40px_rgba(0,0,0,0.75)]"
        >
          <div className="flex flex-col justify-between lg:col-span-5 border-b lg:border-b-0 lg:border-r border-iron/80 pb-6 lg:pb-0 lg:pr-8">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-blood">
                <Mail size={13} />
                DIRECT DISPATCH // /04
              </span>

              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-bone">
                SEND <span className="text-blood">ENCRYPTED</span> MESSAGE
              </h2>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-bone/75">
                Punya tawaran proyek web, kolaborasi kreatif, atau pertanyaan
                profesional? Isi formulir di samping dan pesan akan terkirim
                langsung ke email pribadi saya.
              </p>
            </div>

            <div className="mt-6 space-y-3 border border-iron bg-obsidian p-4">
              <span className="block font-mono text-[9px] tracking-[0.2em] text-ash">
                OFFICIAL ELECTRONIC MAIL
              </span>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${TARGET_EMAIL}`}
                  className="font-mono text-xs sm:text-sm font-bold text-bone hover:text-[#ff2a3c] transition-colors break-all"
                >
                  {TARGET_EMAIL}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(TARGET_EMAIL, "email")}
                  title="Salin Alamat Email"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-iron bg-[#121212] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-bone hover:border-blood hover:text-[#ff2a3c] transition-colors"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-ash"
                >
                  IDENTIFIER // NAMA ANDA *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  className="w-full border border-iron bg-obsidian px-4 py-3 font-mono text-xs text-bone placeholder:text-ash/50 focus:border-[#ff2a3c] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-ash"
                >
                  RETURN ADDRESS // EMAIL ANDA *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="nama@domain.com"
                  className="w-full border border-iron bg-obsidian px-4 py-3 font-mono text-xs text-bone placeholder:text-ash/50 focus:border-[#ff2a3c] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-ash"
              >
                FREQUENCY // SUBJEK PESAN *
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Kolaborasi Proyek / Pertanyaan / Lainnya"
                className="w-full border border-iron bg-obsidian px-4 py-3 font-mono text-xs text-bone placeholder:text-ash/50 focus:border-[#ff2a3c] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block font-mono text-[10px] tracking-[0.2em] text-ash"
              >
                TRANSMISSION CONTENT // ISI PESAN *
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tuliskan detail pesan atau kebutuhan proyek Anda..."
                className="w-full resize-none border border-iron bg-obsidian px-4 py-3 font-mono text-xs leading-relaxed text-bone placeholder:text-ash/50 focus:border-[#ff2a3c] focus:outline-none transition-colors"
              />
            </div>

            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2.5 border border-emerald-500/70 bg-emerald-950/40 px-4 py-3 font-mono text-xs text-emerald-300"
                >
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>
                    SIGNAL TRANSMITTED! Pesan Anda berhasil dikirim ke{" "}
                    {TARGET_EMAIL}.
                  </span>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-wrap items-center justify-between gap-2 border border-[#ff2a3c] bg-blood/20 px-4 py-3 font-mono text-xs text-bone"
                >
                  <span className="inline-flex items-center gap-2">
                    <AlertCircle size={16} className="text-[#ff2a3c] shrink-0" />
                    <span>Gagal mengirim lewat server.</span>
                  </span>
                  <a
                    href={`mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
                      formData.subject
                    )}&body=${encodeURIComponent(formData.message)}`}
                    className="underline text-[#ff2a3c] font-bold"
                  >
                    Buka Aplikasi Email →
                  </a>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="font-mono text-[10px] tracking-[0.14em] text-ash">
                * RESPONSE TIME: &lt; 24 HOURS
              </span>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileTap={{ scale: 0.97 }}
                className="inline-flex cursor-pointer items-center justify-center gap-2.5 border border-[#ff2a3c] bg-blood/25 px-6 py-3 font-mono text-xs font-bold tracking-[0.2em] text-bone hover:bg-blood hover:shadow-[0_0_25px_rgba(163,19,32,0.8)] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    <span>TRANSMITTING...</span>
                  </>
                ) : (
                  <>
                    <span>INITIATE TRANSMISSION</span>
                    <Send size={14} />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </section>
    </MainLayout>
  );
}