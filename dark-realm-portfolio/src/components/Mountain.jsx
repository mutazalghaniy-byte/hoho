import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mountain as MountainIcon,
  Camera,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Compass,
  Activity,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { mountainJourneyData } from "../data/journey";
import { staggerContainer, panelReveal } from "../animations/variants";

function SummitTelemetryGraph({ profile = [], mountainId }) {
  const [activeIndex, setActiveIndex] = useState(profile.length - 1);

  if (!profile.length) return null;

  const width = 460;
  const height = 112;
  const padX = 28;
  const padTop = 22;
  const padBottom = 26;

  const minMasl = Math.min(...profile.map((p) => p.masl)) - 150;
  const maxMasl = Math.max(...profile.map((p) => p.masl)) + 120;

  const points = profile.map((point, idx) => {
    const x =
      padX + (idx / Math.max(profile.length - 1, 1)) * (width - padX * 2);
    const ratio = (point.masl - minMasl) / Math.max(maxMasl - minMasl, 1);
    const y = height - padBottom - ratio * (height - padTop - padBottom);
    return { ...point, x, y };
  });

  const linePath = points
    .map(
      (pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
    )
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(
    1
  )} ${height - padBottom} L ${points[0].x.toFixed(1)} ${height - padBottom} Z`;

  const selectedPoint = points[activeIndex] || points[points.length - 1];
  const gradientId = `summit-area-${mountainId}`;

  return (
    <div className="mb-6 border border-iron bg-[#070606] p-3.5">
      {/* Header Telemetry */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-iron/80 pb-2 font-mono text-[10px] tracking-[0.2em]">
        <span className="inline-flex items-center gap-1.5 text-blood font-bold">
          <Activity size={12} className="animate-pulse" />
          ELEVATION TELEMETRY
        </span>
        <span className="text-bone">
          {selectedPoint.name} —{" "}
          <strong className="text-[#ff2a3c]">{selectedPoint.masl} MDPL</strong>
        </span>
      </div>

      {/* SVG Elevation Line & Interactive Waypoints */}
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-28 w-full overflow-visible select-none"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff2a3c" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#A31320" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Garis Grid Horizontal */}
          {[0.25, 0.55, 0.85].map((step, i) => (
            <line
              key={i}
              x1={padX}
              y1={height * step}
              x2={width - padX}
              y2={height * step}
              stroke="#292929"
              strokeWidth="1"
              strokeDasharray="3 4"
            />
          ))}

          {/* Area Gradasi Merah di Bawah Kurva */}
          <path d={areaPath} fill={`url(#${gradientId})`} />

          {/* Garis Profil Elevasi */}
          <motion.path
            d={linePath}
            fill="none"
            stroke="#ff2a3c"
            strokeWidth="2.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            style={{ filter: "drop-shadow(0 0 8px rgba(255,42,60,0.75))" }}
          />

          {/* Garis Vertikal Penanda Titik Aktif */}
          <line
            x1={selectedPoint.x}
            y1={selectedPoint.y}
            x2={selectedPoint.x}
            y2={height - padBottom}
            stroke="#ff2a3c"
            strokeWidth="1"
            strokeDasharray="2 2"
            opacity="0.8"
          />

          {/* Titik Pos Pendakian Interaktif */}
          {points.map((pt, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <g
                key={pt.code}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className="cursor-pointer"
              >
                <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />

                {isSelected && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="8"
                    fill="none"
                    stroke="#ff2a3c"
                    strokeWidth="1.2"
                    opacity="0.75"
                  />
                )}

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 4.5 : 3.2}
                  fill={isSelected ? "#ff2a3c" : "#090909"}
                  stroke={isSelected ? "#E8E2D6" : "#ff2a3c"}
                  strokeWidth="1.8"
                />

                <text
                  x={pt.x}
                  y={height - 7}
                  textAnchor="middle"
                  className={`font-mono text-[9px] tracking-widest ${
                    isSelected ? "fill-[#ff2a3c] font-bold" : "fill-[#77716B]"
                  }`}
                >
                  {pt.code}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Deskripsi Medan Titik Pos Terpilih */}
      <p className="mt-1 border-t border-iron/60 pt-2 font-mono text-[10px] leading-relaxed text-ash">
        <span className="text-blood mr-1.5">&gt;</span>
        {selectedPoint.note}
      </p>
    </div>
  );
}

function MountainCard({ journey, index, onOpenModal }) {
  const [loopIndex, setLoopIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = journey.gallery?.length
    ? journey.gallery
    : [{ src: journey.coverImage, caption: journey.title }];

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;

    const timer = setInterval(() => {
      setLoopIndex((prev) => (prev + 1) % slides.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const currentSlide = slides[loopIndex];

  return (
    <motion.article
      variants={panelReveal}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="manga-panel group grid grid-cols-1 lg:grid-cols-12 overflow-hidden transition-colors hover:border-blood/70"
    >
      {/* Frame Foto Utama dengan Auto-Looping Slideshow */}
      <div
        onClick={() => onOpenModal(journey, loopIndex)}
        className={`relative min-h-[340px] lg:col-span-6 bg-obsidian overflow-hidden cursor-pointer border-b lg:border-b-0 border-iron ${
          index % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.src}
            src={currentSlide.src}
            alt={currentSlide.caption || journey.title}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.85, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </AnimatePresence>

        {/* Placeholder visual jika foto belum dimasukkan */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center opacity-35">
          <MountainIcon size={36} className="text-blood mb-2" />
          <span className="font-mono text-[10px] tracking-[0.25em] text-bone/80">
            {currentSlide.src}
          </span>
        </div>

        <div className="absolute inset-0 manga-screentone opacity-30 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-obsidian/25 to-blood/15 pointer-events-none" />

        {/* Corner Chapter Stamp */}
        <div className="absolute top-4 left-4 flex items-center gap-2 border border-iron bg-obsidian/90 px-3 py-1 font-mono text-xs tracking-[0.2em] text-blood z-10">
          <Compass size={12} />
          <span>LOG.{journey.id}</span>
        </div>

        <div className="absolute top-4 right-4 border border-blood/60 bg-obsidian/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-bone z-10">
          {journey.elevation}
        </div>

        {/* Indikator Slide Looping di Bawah */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
          <span className="border border-iron bg-obsidian/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-ash">
            {journey.route}
          </span>

          <div className="flex items-center gap-2">
            {/* Titik Indikator Loop */}
            <div className="flex items-center gap-1.5 border border-iron bg-obsidian/90 px-2.5 py-1.5">
              {slides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  aria-label={`Slide ${dotIdx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLoopIndex(dotIdx);
                  }}
                  className={`h-1.5 transition-all cursor-pointer ${
                    dotIdx === loopIndex
                      ? "w-4 bg-[#ff2a3c] shadow-[0_0_8px_#ff2a3c]"
                      : "w-1.5 bg-ash/50 hover:bg-bone"
                  }`}
                />
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 border border-[#ff2a3c]/70 bg-blood/25 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-bone backdrop-blur-xs">
              <Camera size={12} className="text-[#ff2a3c]" />
              <span>
                0{loopIndex + 1}/0{slides.length}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Detail Ekspedisi Gunung + Grafik Elevasi Interaktif */}
      <div
        className={`flex flex-col justify-between p-8 md:p-10 lg:col-span-6 ${
          index % 2 === 1 ? "lg:order-1" : ""
        }`}
      >
        <div>
          <span className="block font-mono text-xs tracking-[0.22em] text-blood mb-3">
            {journey.chapter}
          </span>

          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-bone mb-3">
            {journey.title}
          </h3>

          <p className="font-heading italic text-lg sm:text-xl text-bone/90 mb-3">
            {journey.summary}
          </p>

          <p className="text-sm leading-relaxed text-ash mb-5">
            {journey.details}
          </p>

          {/* Grafik Telemetry Elevasi Gunung */}
          <SummitTelemetryGraph
            profile={journey.elevationProfile}
            mountainId={journey.id}
          />

          {/* Mini Thumbnail Strip untuk Foto */}
          <div className="mb-6 grid grid-cols-3 gap-2.5">
            {slides.map((photo, photoIdx) => (
              <button
                key={photo.src}
                type="button"
                onMouseEnter={() => setLoopIndex(photoIdx)}
                onClick={() => onOpenModal(journey, photoIdx)}
                className={`group/thumb relative aspect-video overflow-hidden border bg-charcoal cursor-pointer transition-colors ${
                  photoIdx === loopIndex
                    ? "border-[#ff2a3c] shadow-[0_0_12px_rgba(255,42,60,0.4)]"
                    : "border-iron hover:border-[#ff2a3c]"
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className={`h-full w-full object-cover transition-all duration-300 ${
                    photoIdx === loopIndex
                      ? "grayscale-0 scale-105"
                      : "grayscale group-hover/thumb:grayscale-0"
                  }`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="absolute bottom-1 right-1 bg-obsidian/85 px-1.5 py-0.5 font-mono text-[8px] text-bone/80">
                  0{photoIdx + 1}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {journey.highlights.map((item) => (
              <span
                key={item}
                className="border border-iron bg-obsidian px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-bone"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-iron font-mono text-xs tracking-[0.2em]">
            <span className="inline-flex items-center gap-1.5 text-ash">
              <MapPin size={13} className="text-blood" />
              {journey.role}
            </span>

            <button
              type="button"
              onClick={() => onOpenModal(journey, loopIndex)}
              className="inline-flex cursor-pointer items-center gap-2 text-bone transition-colors hover:text-[#ff2a3c]"
            >
              <span>OPEN PHOTO LOG</span>
              <Camera size={15} className="text-blood" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Mountain() {
  const [selectedExpedition, setSelectedExpedition] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const openPhotoModal = (expedition, startIndex = 0) => {
    setSelectedExpedition(expedition);
    setActivePhotoIndex(startIndex);
  };

  const closePhotoModal = () => {
    setSelectedExpedition(null);
    setActivePhotoIndex(0);
  };

  const nextPhoto = () => {
    if (!selectedExpedition) return;
    setActivePhotoIndex(
      (prev) => (prev + 1) % selectedExpedition.gallery.length
    );
  };

  const prevPhoto = () => {
    if (!selectedExpedition) return;
    setActivePhotoIndex((prev) =>
      prev === 0 ? selectedExpedition.gallery.length - 1 : prev - 1
    );
  };

  return (
    <section id="mountain" className="border-b border-iron py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionTitle
          chapter="CHAPTER 03 // SUMMIT JOURNEY"
          title="CHRONICLES ABOVE THE CLOUDS"
          subtitle="Jejak pendakian, ketahanan mental, dan dokumentasi visual dari puncak Gunung Merbabu hingga Gunung Sumbing."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="space-y-12"
        >
          {mountainJourneyData.map((journey, index) => (
            <MountainCard
              key={journey.id}
              journey={journey}
              index={index}
              onOpenModal={openPhotoModal}
            />
          ))}
        </motion.div>
      </div>

      {/* Modal Galeri Foto Pendakian */}
      <AnimatePresence>
        {selectedExpedition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePhotoModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl border border-[#ff2a3c]/70 bg-obsidian shadow-[0_0_50px_rgba(163,19,32,0.45)]"
            >
              {/* Header Modal */}
              <div className="flex items-center justify-between border-b border-iron bg-charcoal px-5 py-3 font-mono text-[11px] tracking-[0.2em]">
                <span className="text-blood font-bold">
                  {selectedExpedition.title} // {selectedExpedition.elevation}
                </span>
                <button
                  type="button"
                  onClick={closePhotoModal}
                  className="inline-flex cursor-pointer items-center gap-1 text-ash hover:text-bone"
                >
                  <span>CLOSE</span>
                  <X size={16} />
                </button>
              </div>

              {/* Viewport Foto Utama */}
              <div className="relative flex aspect-video w-full items-center justify-center bg-black overflow-hidden">
                <img
                  src={selectedExpedition.gallery[activePhotoIndex].src}
                  alt={selectedExpedition.gallery[activePhotoIndex].caption}
                  className="h-full w-full object-contain"
                />

                {/* Navigasi Kiri & Kanan */}
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label="Foto sebelumnya"
                  className="absolute left-3 flex h-10 w-10 cursor-pointer items-center justify-center border border-iron bg-obsidian/85 text-bone hover:border-[#ff2a3c] hover:text-[#ff2a3c]"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label="Foto berikutnya"
                  className="absolute right-3 flex h-10 w-10 cursor-pointer items-center justify-center border border-iron bg-obsidian/85 text-bone hover:border-[#ff2a3c] hover:text-[#ff2a3c]"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Caption & Indikator Slide */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-iron bg-charcoal px-5 py-3 font-mono text-[11px] tracking-[0.18em]">
                <span className="text-bone">
                  {selectedExpedition.gallery[activePhotoIndex].caption}
                </span>
                <span className="text-blood font-bold">
                  FRAME 0{activePhotoIndex + 1} / 0
                  {selectedExpedition.gallery.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}