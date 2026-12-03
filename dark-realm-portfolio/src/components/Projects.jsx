import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mountain,
  Camera,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Compass,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { mountainJourneyData } from "../data/journey";
import { staggerContainer, panelReveal } from "../animations/variants";

export default function Projects() {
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
    <section id="projects" className="border-b border-iron py-24 md:py-32">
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
            <motion.article
              key={journey.id}
              variants={panelReveal}
              className="manga-panel group grid grid-cols-1 lg:grid-cols-12 overflow-hidden transition-colors hover:border-blood/70"
            >
              {/* Frame Foto Utama & Preview Galeri */}
              <div
                onClick={() => openPhotoModal(journey, 0)}
                className={`relative min-h-[320px] lg:col-span-6 bg-obsidian overflow-hidden cursor-pointer border-b lg:border-b-0 border-iron ${
                  index % 2 === 1 ? "lg:order-2 lg:border-l" : "lg:border-r"
                }`}
              >
                <img
                  src={journey.coverImage}
                  alt={journey.title}
                  className="h-full w-full object-cover grayscale contrast-125 opacity-75 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-95"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                {/* Placeholder visual jika foto belum dimasukkan */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center opacity-45 group-hover:opacity-75 transition-opacity">
                  <Mountain size={36} className="text-blood mb-2" />
                  <span className="font-mono text-[10px] tracking-[0.25em] text-bone/80">
                    {journey.coverImage}
                  </span>
                </div>

                <div className="absolute inset-0 manga-screentone opacity-30 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-obsidian/25 to-blood/15 pointer-events-none" />

                {/* Corner Chapter Stamp */}
                <div className="absolute top-4 left-4 flex items-center gap-2 border border-iron bg-obsidian/90 px-3 py-1 font-mono text-xs tracking-[0.2em] text-blood">
                  <Compass size={12} />
                  <span>LOG.{journey.id}</span>
                </div>

                <div className="absolute top-4 right-4 border border-blood/60 bg-obsidian/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-bone">
                  {journey.elevation}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="border border-iron bg-obsidian/90 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-ash">
                    {journey.route}
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-[#ff2a3c]/70 bg-blood/25 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-bone backdrop-blur-xs">
                    <Camera size={12} className="text-[#ff2a3c]" />
                    <span>{journey.gallery.length} PHOTOS</span>
                  </span>
                </div>
              </div>

              {/* Detail Ekspedisi Gunung */}
              <div
                className={`flex flex-col justify-between p-8 md:p-10 lg:col-span-6 ${
                  index % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <div>
                  <span className="block font-mono text-xs tracking-[0.22em] text-blood mb-3">
                    {journey.chapter}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-bone mb-4">
                    {journey.title}
                  </h3>

                  <p className="font-heading italic text-xl text-bone/90 mb-4">
                    {journey.summary}
                  </p>

                  <p className="text-sm leading-relaxed text-ash mb-6">
                    {journey.details}
                  </p>

                  {/* Mini Thumbnail Strip untuk Foto */}
                  <div className="mb-6 grid grid-cols-3 gap-2.5">
                    {journey.gallery.map((photo, photoIdx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => openPhotoModal(journey, photoIdx)}
                        className="group/thumb relative aspect-video overflow-hidden border border-iron bg-charcoal cursor-pointer hover:border-[#ff2a3c] transition-colors"
                      >
                        <img
                          src={photo.src}
                          alt={photo.caption}
                          className="h-full w-full object-cover grayscale group-hover/thumb:grayscale-0 transition-all duration-300"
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
                      onClick={() => openPhotoModal(journey, 0)}
                      className="inline-flex cursor-pointer items-center gap-2 text-bone transition-colors hover:text-[#ff2a3c]"
                    >
                      <span>OPEN PHOTO LOG</span>
                      <Camera size={15} className="text-blood" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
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