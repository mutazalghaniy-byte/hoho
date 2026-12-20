import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Folder,
  FolderOpen,
  Images,
  ExternalLink,
  Github,
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Terminal,
  Calendar,
  Maximize2,
  Camera,
  ArrowUpRight,
  Archive,
  Play,
  Pause,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { orgProjects, designFolders, prokerVaults } from "../data/organization";

const fallbackGradients = [
  "from-[#4a1019] via-[#1c0c10] to-[#0a0809]",
  "from-[#3a2a12] via-[#1a140b] to-[#0a0908]",
  "from-[#1b2230] via-[#10141c] to-[#08090c]",
  "from-[#3c1428] via-[#1a0b14] to-[#09080a]",
];

// Helper gambar dengan fallback blueprint bernuansa warna agar tetap tampak menembus folder glass
function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel = "",
  toneIndex = 0,
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    const gradient =
      fallbackGradients[toneIndex % fallbackGradients.length] ||
      fallbackGradients[0];

    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${gradient} p-3 text-center select-none ${className}`}
      >
        <Camera size={18} className="mb-1.5 text-white/75 shrink-0" />
        <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.16em] text-white/85 line-clamp-2">
          {fallbackLabel || alt}
        </span>
        <span className="mt-1 font-mono text-[7px] tracking-[0.08em] text-white/45 break-all line-clamp-1">
          {src}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
      loading="lazy"
    />
  );
}

// =========================================================
// SATU FOLDER GLASS (TRANSPARAN + HOVER PEEK)
// =========================================================
function GlassDesignFolder({
  folder,
  itemKey,
  isHovered,
  onHoverChange,
  onOpen,
}) {
  const peekImages = folder.images.slice(0, 4);

  const fanPositions = [
    { x: -78, y: -68, rotate: -14, scale: 1.0 },
    { x: -26, y: -88, rotate: -4, scale: 1.04 },
    { x: 26, y: -88, rotate: 4, scale: 1.04 },
    { x: 78, y: -68, rotate: 14, scale: 1.0 },
  ];

  const restPositions = [
    { x: -34, y: 18, rotate: -7, scale: 0.96 },
    { x: -12, y: 8, rotate: -2, scale: 0.98 },
    { x: 12, y: 12, rotate: 3, scale: 0.98 },
    { x: 34, y: 20, rotate: 7, scale: 0.96 },
  ];

  return (
    <div className={`relative ${isHovered ? "z-50" : "z-10"}`}>
      <motion.div
        animate={{
          y: isHovered ? -10 : 0,
          scale: isHovered ? 1.03 : 1,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        onMouseEnter={() => onHoverChange(itemKey)}
        onMouseLeave={() => onHoverChange(null)}
        onClick={() => onOpen(folder)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(folder);
          }
        }}
        className="group relative mx-auto h-60 w-full cursor-pointer select-none [perspective:1200px] focus:outline-none"
      >
        {/* Pantulan cahaya bawah folder kaca */}
        <div
          className={`pointer-events-none absolute -bottom-4 left-6 right-6 h-8 rounded-full blur-2xl transition-all duration-300 ${
            isHovered
              ? "bg-[#ff2a3c]/55 opacity-100 scale-105"
              : "bg-[#ff2a3c]/20 opacity-75"
          }`}
        />

        {/* Back plate kaca + tab kiri atas */}
        <div
          className={`absolute inset-x-0 top-0 bottom-0 rounded-xl rounded-tl-none border bg-white/[0.04] backdrop-blur-xl transition-colors duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_24px_50px_rgba(0,0,0,0.65)] ${
            isHovered ? "border-[#ff4f61]/60" : "border-white/20"
          }`}
        >
          <div
            className={`absolute -top-7 left-0 flex h-7 items-center gap-2 rounded-t-lg border border-b-0 px-3.5 font-mono text-[10px] tracking-[0.2em] backdrop-blur-xl transition-colors ${
              isHovered
                ? "border-[#ff4f61]/60 bg-[#ff2a3c]/20 text-white"
                : "border-white/25 bg-white/[0.08] text-bone"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff2a3c] shadow-[0_0_8px_#ff2a3c]" />
            <span className="font-bold">DIR.{folder.num}</span>
            <span className="text-white/60">// {folder.tag}</span>
          </div>

          <div className="pointer-events-none absolute inset-0 rounded-xl rounded-tl-none bg-gradient-to-br from-white/[0.08] via-transparent to-[#ff2a3c]/[0.08]" />
        </div>

        {/* Kartu desain di dalam folder */}
        <div className="pointer-events-none absolute inset-x-3 top-3 bottom-4 z-10 flex items-start justify-center">
          {peekImages.map((img, i) => {
            const target = isHovered
              ? fanPositions[i] || fanPositions[0]
              : restPositions[i] || restPositions[0];

            return (
              <motion.div
                key={`${itemKey}-${img.src}`}
                animate={{
                  x: target.x,
                  y: target.y,
                  rotate: target.rotate,
                  scale: target.scale,
                  opacity: isHovered ? 1 : 0.92,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: isHovered ? i * 0.04 : 0,
                }}
                style={{ zIndex: 10 + i }}
                className={`absolute h-32 w-24 overflow-hidden rounded-md border bg-[#0c0a0b] shadow-[0_14px_30px_rgba(0,0,0,0.75)] transition-colors ${
                  isHovered
                    ? "border-white/60 shadow-[0_18px_36px_rgba(0,0,0,0.9),0_0_18px_rgba(255,42,60,0.3)]"
                    : "border-white/25"
                }`}
              >
                <SafeImage
                  src={img.src}
                  alt={img.title}
                  fallbackLabel={img.title}
                  toneIndex={i + Number(folder.num)}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-1.5 py-1">
                  <span className="block truncate font-mono text-[7px] tracking-wider text-white/95">
                    {img.title}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Front flap frosted glass */}
        <motion.div
          animate={{
            rotateX: isHovered ? -34 : 0,
            y: isHovered ? 12 : 0,
          }}
          transition={{ type: "spring", stiffness: 250, damping: 22 }}
          style={{ transformOrigin: "bottom center" }}
          className={`absolute inset-x-0 bottom-0 z-20 flex h-[74%] flex-col justify-between overflow-hidden rounded-xl border border-t-white/45 bg-gradient-to-br from-white/[0.18] via-white/[0.06] to-[#ff2a3c]/[0.12] p-5 backdrop-blur-[9px] transition-all duration-300 ${
            isHovered
              ? "border-[#ff4f61]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-10px_28px_rgba(163,19,32,0.28),0_18px_45px_rgba(255,42,60,0.3)]"
              : "border-white/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.38),inset_0_-10px_24px_rgba(0,0,0,0.25),0_18px_40px_rgba(0,0,0,0.6)]"
          }`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.05) 34%, transparent 56%)",
            }}
          />
          <div className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-white/75 via-[#ff6b7a]/70 to-transparent" />

          <div className="relative flex items-start justify-between gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-white/[0.12] text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
              {isHovered ? (
                <FolderOpen size={19} className="text-[#ff596a]" />
              ) : (
                <Folder size={19} className="text-white/90" />
              )}
            </div>

            <span className="rounded-full border border-white/25 bg-black/30 px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.2em] text-white backdrop-blur-md">
              {folder.images.length} FILES
            </span>
          </div>

          <div className="relative">
            <h4 className="font-display text-lg font-extrabold tracking-wide text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] group-hover:text-[#ff6b7a] transition-colors">
              {folder.title}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-white/75 line-clamp-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
              {folder.subtitle}
            </p>
          </div>

          <div className="relative flex items-center justify-between border-t border-white/20 pt-2.5 font-mono text-[9px] tracking-[0.2em]">
            <span className="text-white/70">
              {isHovered ? "PEEKING PREVIEW..." : "HOVER TO PEEK"}
            </span>
            <span className="inline-flex items-center gap-1 font-bold text-[#ff6b7a]">
              <span>OPEN</span>
              <Maximize2 size={10} />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// =========================================================
// CAROUSEL BERGILIR 6 FOLDER GLASS (AUTO-GLIDE + PAUSE ON HOVER)
// =========================================================
function DesignFoldersCarousel({ folders, onOpen }) {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredKey, setHoveredKey] = useState(null);

  const sixFolders = folders.slice(0, 6);
  const trackItems = [...sixFolders, ...sixFolders];
  const animationStopped = isPaused || hoveredKey !== null;

  return (
    <div className="relative">
      <style>{`
        @keyframes orgGlassFolderMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      {/* Bar Kontrol Auto-Glide & Pintasan Buka Folder 01–06 */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {sixFolders.map((folder) => (
            <button
              key={`jump-${folder.id}`}
              type="button"
              onClick={() => onOpen(folder)}
              className="cursor-pointer rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-bone/85 backdrop-blur-md transition-all hover:border-[#ff4f61]/70 hover:bg-[#ff2a3c]/15 hover:text-white"
            >
              {folder.num} · {folder.tag}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-white backdrop-blur-md transition-colors hover:border-[#ff4f61] hover:bg-[#ff2a3c]/20"
        >
          {isPaused ? (
            <>
              <Play size={11} className="text-[#ff596a]" />
              <span>RESUME</span>
            </>
          ) : (
            <>
              <Pause size={11} className="text-[#ff596a]" />
              <span>{hoveredKey ? "PAUSED (HOVER)" : "AUTO-GLIDE"}</span>
            </>
          )}
        </button>
      </div>

      {/* Rel Viewport Folder Glass */}
      <div className="relative isolate overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-20 bottom-6 -z-10 overflow-hidden"
        >
          <div className="absolute left-[10%] top-6 h-56 w-56 rounded-full bg-[#ff2a3c]/25 blur-[90px]" />
          <div className="absolute left-1/2 -translate-x-1/2 top-2 h-60 w-[34rem] rounded-full bg-[#A31320]/28 blur-[110px]" />
          <div className="absolute right-[8%] top-8 h-52 w-52 rounded-full bg-white/[0.11] blur-[95px]" />
        </div>

        <div
          className="relative pt-32 pb-12"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          }}
        >
          <div
            className="flex w-max items-stretch will-change-transform"
            style={{
              animation: "orgGlassFolderMarquee 32s linear infinite",
              animationPlayState: animationStopped ? "paused" : "running",
            }}
          >
            {trackItems.map((folder, idx) => {
              const itemKey = `${folder.id}-${idx}`;
              return (
                <div
                  key={itemKey}
                  className="mr-8 w-[285px] sm:w-[325px] shrink-0"
                >
                  <GlassDesignFolder
                    folder={folder}
                    itemKey={itemKey}
                    isHovered={hoveredKey === itemKey}
                    onHoverChange={setHoveredKey}
                    onOpen={onOpen}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// =========================================================
// ARSIP FOTO PROKER (VAULT HORIZONTAL + SPREAD BANYAK FOTO)
// =========================================================
function ProkerVaultCard({ vault, index, onOpenVault }) {
  const [isHovered, setIsHovered] = useState(false);

  const spreadPhotos = vault.photos.slice(0, 7);

  const spreadLayout = [
    { x: -165, y: -62, rotate: -16, scale: 0.96, z: 11 },
    { x: -108, y: -96, rotate: -10, scale: 1.0, z: 12 },
    { x: -50, y: -74, rotate: -5, scale: 1.03, z: 13 },
    { x: 0, y: -106, rotate: 0, scale: 1.06, z: 15 },
    { x: 52, y: -74, rotate: 5, scale: 1.03, z: 13 },
    { x: 110, y: -96, rotate: 10, scale: 1.0, z: 12 },
    { x: 165, y: -60, rotate: 16, scale: 0.96, z: 11 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpenVault(vault)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenVault(vault);
        }
      }}
      className={`relative mt-16 cursor-pointer select-none focus:outline-none ${
        isHovered ? "z-40" : "z-10"
      }`}
    >
      {/* Tampilan banyak foto menyebar saat hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-center">
        {spreadPhotos.map((photo, pIdx) => {
          const pos = spreadLayout[pIdx] || spreadLayout[3];
          return (
            <motion.div
              key={photo.src}
              initial={false}
              animate={
                isHovered
                  ? {
                      x: pos.x,
                      y: pos.y,
                      rotate: pos.rotate,
                      scale: pos.scale,
                      opacity: 1,
                    }
                  : {
                      x: (pIdx - 3) * 18,
                      y: -12 + Math.abs(pIdx - 3) * 3,
                      rotate: (pIdx - 3) * 2,
                      scale: 0.72,
                      opacity: 0,
                    }
              }
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 20,
                delay: isHovered ? pIdx * 0.03 : 0,
              }}
              style={{ zIndex: pos.z }}
              className="absolute hidden sm:block h-28 w-36 overflow-hidden border-2 border-[#E8E2D6]/90 bg-[#090909] shadow-[0_18px_40px_rgba(0,0,0,0.95)]"
            >
              <SafeImage
                src={photo.src}
                alt={photo.caption}
                fallbackLabel={`FRAME ${String(pIdx + 1).padStart(2, "0")}`}
                toneIndex={pIdx}
              />
              <span className="absolute bottom-1 right-1 bg-black/85 px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#ff2a3c]">
                {String(pIdx + 1).padStart(2, "0")}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Bentuk binder / archive vault horizontal */}
      <div
        className={`relative z-20 grid grid-cols-1 md:grid-cols-12 overflow-hidden border bg-[#0b0a0a] transition-all duration-300 ${
          isHovered
            ? "border-[#ff2a3c] shadow-[0_0_40px_rgba(163,19,32,0.45)] -translate-y-1"
            : "border-iron shadow-[0_14px_35px_rgba(0,0,0,0.85)]"
        }`}
      >
        <div className="md:col-span-3 flex flex-col justify-between border-b md:border-b-0 md:border-r border-iron bg-gradient-to-br from-[#1f0a0d] via-[#12080a] to-[#0b0a0a] p-5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.22em] text-[#ff2a3c]">
              <Archive size={13} />
              {vault.vaultNo}
            </span>
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full border border-[#ff2a3c]/70 bg-obsidian" />
              <span className="h-2 w-2 rounded-full border border-[#ff2a3c]/70 bg-obsidian" />
            </div>
          </div>

          <div className="mt-6 md:mt-0">
            <p className="font-display text-3xl font-extrabold tracking-tight text-bone">
              {vault.photos.length}
              <span className="ml-1.5 font-mono text-xs font-bold tracking-[0.2em] text-blood">
                PHOTOS
              </span>
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.18em] text-ash">
              <Calendar size={11} className="text-blood" />
              {vault.date}
            </p>
          </div>
        </div>

        <div className="md:col-span-6 flex flex-col justify-between p-5 sm:p-6">
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] text-blood font-bold">
              {vault.division}
            </span>
            <h4 className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-wide text-bone">
              {vault.title}
            </h4>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ash">
              {vault.summary}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-iron/80 pt-3">
            <span className="font-mono text-[10px] tracking-[0.18em] text-bone/80">
              ROLE: <span className="text-blood font-bold">{vault.role}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.2em] text-[#ff2a3c]">
              <Images size={13} />
              <span>{isHovered ? "CLICK TO OPEN ALL" : "HOVER & CLICK"}</span>
            </span>
          </div>
        </div>

        <div className="md:col-span-3 grid grid-cols-2 gap-1 border-t md:border-t-0 md:border-l border-iron bg-[#070606] p-2">
          {vault.photos.slice(0, 4).map((photo, idx) => (
            <div
              key={photo.src}
              className="relative aspect-square overflow-hidden border border-iron/70 bg-charcoal"
            >
              <SafeImage
                src={photo.src}
                alt={photo.caption}
                fallbackLabel={`0${idx + 1}`}
                toneIndex={idx + index}
                className={`transition-all duration-500 ${
                  isHovered ? "grayscale-0 scale-105" : "grayscale"
                }`}
              />
              {idx === 3 && vault.photos.length > 4 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/75 font-mono text-xs font-bold tracking-widest text-bone">
                  +{vault.photos.length - 4}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// =========================================================
// HALAMAN UTAMA: src/pages/OrganizationPage.jsx
// Termasuk Navbar & Footer (MainLayout) + Margin Kiri/Kanan
// =========================================================
export default function OrganizationPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFolder, setActiveFolder] = useState(null);
  const [designIndex, setDesignIndex] = useState(0);
  const [activeVault, setActiveVault] = useState(null);
  const [vaultZoomIndex, setVaultZoomIndex] = useState(null);

  useEffect(() => {
    const anyModalOpen =
      selectedProject !== null || activeFolder !== null || activeVault !== null;
    if (!anyModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject, activeFolder, activeVault]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (vaultZoomIndex !== null) {
          setVaultZoomIndex(null);
        } else if (activeVault) {
          setActiveVault(null);
        } else if (activeFolder) {
          setActiveFolder(null);
          setDesignIndex(0);
        } else if (selectedProject) {
          setSelectedProject(null);
        }
      }

      if (e.key === "ArrowRight") {
        if (activeFolder && activeFolder.images?.length > 0) {
          setDesignIndex((prev) => (prev + 1) % activeFolder.images.length);
        } else if (activeVault && vaultZoomIndex !== null) {
          setVaultZoomIndex((prev) => (prev + 1) % activeVault.photos.length);
        }
      }

      if (e.key === "ArrowLeft") {
        if (activeFolder && activeFolder.images?.length > 0) {
          setDesignIndex((prev) =>
            prev === 0 ? activeFolder.images.length - 1 : prev - 1
          );
        } else if (activeVault && vaultZoomIndex !== null) {
          setVaultZoomIndex((prev) =>
            prev === 0 ? activeVault.photos.length - 1 : prev - 1
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeFolder, activeVault, vaultZoomIndex, selectedProject]);

  const openFolderModal = (folder) => {
    setActiveFolder(folder);
    setDesignIndex(0);
  };

  const openVaultModal = (vault) => {
    setActiveVault(vault);
    setVaultZoomIndex(null);
  };

  return (
    <MainLayout>
      {/* Container dengan margin & padding lega atas, bawah, kiri, kanan */}
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 md:px-12 pt-28 pb-24 md:pt-32">
        {/* Top Breadcrumb Bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-iron bg-charcoal/50 px-4 py-2.5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-ash"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-bone/80 hover:text-blood transition-colors"
          >
            <ArrowLeft
              size={13}
              className="text-blood transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>RETURN TO REALM</span>
          </Link>

          <span className="text-blood font-bold">
            GUILD ARCHIVE // 1-YEAR TENURE
          </span>
        </motion.div>

        <div className="space-y-24">
          {/* =========================================================
              HERO HEADER HALAMAN ORGANISASI & NAVIGASI CEPAT 3 BAGIAN
          ========================================================= */}
          <section className="border-b border-iron pb-10">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-blood font-bold mb-3">
              <Terminal size={13} />
              <span>1 FULL TERM // 2025 — 2026</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-8">
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-bone leading-[1.05]">
                  TENURE, <span className="text-blood">PROJECTS</span> &amp;
                  VISUAL ARCHIVES
                </h1>
                <p className="mt-4 font-heading italic text-lg sm:text-xl text-ash max-w-2xl">
                  Rangkuman karya yang telah saya bangun selama satu periode
                  kepengurusan: mulai dari proyek digital, 6 direktori karya
                  desain, hingga arsip dokumentasi penuh tiap program kerja.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
                <a
                  href="#org-projects"
                  className="border border-blood bg-blood/15 px-3 py-2 font-mono text-[10px] font-bold tracking-[0.18em] text-bone hover:bg-blood transition-colors"
                >
                  01 // PROJECTS
                </a>
                <a
                  href="#org-designs"
                  className="border border-iron bg-charcoal px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-bone/85 hover:border-blood hover:text-bone transition-colors"
                >
                  02 // 6 FOLDERS
                </a>
                <a
                  href="#org-proker"
                  className="border border-iron bg-charcoal px-3 py-2 font-mono text-[10px] tracking-[0.18em] text-bone/85 hover:border-blood hover:text-bone transition-colors"
                >
                  03 // PROKER
                </a>
              </div>
            </div>
          </section>

          {/* =========================================================
              BAGIAN 01: PROJEK YANG SUDAH SAYA BUAT
          ========================================================= */}
          <section id="org-projects" className="scroll-mt-28">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-iron/80 pb-4">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.26em] text-blood font-bold mb-1.5">
                  ARCHIVE 01 // BUILT OUTPUT
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-bone">
                  PROJEK YANG SUDAH SAYA BUAT
                </h2>
              </div>
              <span className="border border-iron bg-obsidian px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-ash">
                {orgProjects.length} WORKS ARCHIVED
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {orgProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="manga-panel group flex flex-col justify-between overflow-hidden border border-iron bg-[#0a0909] transition-colors hover:border-[#ff2a3c]"
                >
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative aspect-[16/9] cursor-pointer overflow-hidden border-b border-iron bg-obsidian"
                  >
                    <SafeImage
                      src={project.coverImage}
                      alt={project.title}
                      fallbackLabel={project.title}
                      toneIndex={idx}
                      className="grayscale contrast-115 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 manga-screentone opacity-25" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/35" />

                    <span className="absolute top-3 left-3 border border-iron bg-obsidian/90 px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.2em] text-blood">
                      {project.code}
                    </span>

                    <span className="absolute top-3 right-3 border border-blood/70 bg-blood/20 px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.2em] text-bone backdrop-blur-xs">
                      {project.status}
                    </span>

                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 border border-iron bg-obsidian/90 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-bone group-hover:border-[#ff2a3c] group-hover:text-[#ff2a3c] transition-colors">
                      <span>INSPECT</span>
                      <ArrowUpRight size={11} />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] text-ash mb-2">
                        <span className="text-blood font-bold">
                          {project.category}
                        </span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-display text-xl font-extrabold tracking-wide text-bone group-hover:text-[#ff2a3c] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-ash">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-iron/80">
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-iron bg-obsidian px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-bone/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.18em]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="cursor-pointer font-bold text-bone hover:text-[#ff2a3c] transition-colors"
                        >
                          VIEW DETAIL &rarr;
                        </button>

                        <div className="flex items-center gap-3">
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-ash hover:text-bone transition-colors"
                            >
                              <Github size={13} />
                              <span>REPO</span>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#ff2a3c] hover:text-bone transition-colors"
                            >
                              <ExternalLink size={13} />
                              <span>LIVE</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* =========================================================
              BAGIAN 02: 6 FOLDER GLASS YANG BERGILIR
          ========================================================= */}
          <section id="org-designs" className="scroll-mt-28">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-iron/80 pb-4">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.26em] text-blood font-bold mb-1.5">
                  ARCHIVE 02 // 6 GLASS DESIGN FOLDERS
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-bone">
                  FOLDER KARYA DESAIN
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1 font-mono text-[10px] tracking-[0.18em] text-bone backdrop-blur-md">
                <Layers size={12} className="text-[#ff596a]" />
                <span>SENTUH UNTUK JEDA &bull; KLIK UNTUK GAMBAR LENGKAP</span>
              </span>
            </div>

            <DesignFoldersCarousel
              folders={designFolders}
              onOpen={openFolderModal}
            />
          </section>

          {/* =========================================================
              BAGIAN 03: ARSIP FOTO SETIAP PROKER
          ========================================================= */}
          <section id="org-proker" className="scroll-mt-28">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-iron/80 pb-4">
              <div>
                <span className="block font-mono text-[10px] tracking-[0.26em] text-blood font-bold mb-1.5">
                  ARCHIVE 03 // PROGRAM KERJA DOCUMENTATION
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-bone">
                  DOKUMENTASI FOTO PROKER
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 border border-iron bg-obsidian px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-ash">
                <Images size={12} className="text-[#ff2a3c]" />
                <span>SENTUH UNTUK SEBAR FOTO &bull; KLIK BUKA SEMUA</span>
              </span>
            </div>

            <div className="space-y-10 pt-8">
              {prokerVaults.map((vault, index) => (
                <ProkerVaultCard
                  key={vault.id}
                  vault={vault}
                  index={index}
                  onOpenVault={openVaultModal}
                />
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* =========================================================
          MODAL 1: DETAIL PROJEK
      ========================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-[#ff2a3c]/75 bg-obsidian shadow-[0_0_55px_rgba(163,19,32,0.5)]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-iron bg-charcoal px-5 py-3 font-mono text-[11px] tracking-[0.2em]">
                <span className="text-blood font-bold">
                  {selectedProject.code} // {selectedProject.status}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex cursor-pointer items-center gap-1 text-ash hover:text-bone"
                >
                  <span>CLOSE</span>
                  <X size={16} />
                </button>
              </div>

              <div className="aspect-video w-full border-b border-iron bg-black overflow-hidden">
                <SafeImage
                  src={selectedProject.coverImage}
                  alt={selectedProject.title}
                  fallbackLabel={selectedProject.title}
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-blood font-bold">
                    {selectedProject.category} &bull; {selectedProject.year}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-bone">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-ash">
                    PERAN:{" "}
                    <span className="text-bone">{selectedProject.role}</span>
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-bone/90">
                  {selectedProject.details}
                </p>

                <ul className="space-y-2 border-l-2 border-blood pl-4">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="text-sm text-ash">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-iron pt-5">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-iron bg-charcoal px-2.5 py-1 font-mono text-[10px] text-bone"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 font-mono text-[10px] font-bold tracking-[0.2em]">
                    {selectedProject.repoUrl && (
                      <a
                        href={projectSafeUrl(selectedProject.repoUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-iron px-4 py-2 text-bone hover:border-blood"
                      >
                        <Github size={13} />
                        <span>GITHUB</span>
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={projectSafeUrl(selectedProject.liveUrl)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-blood bg-blood px-4 py-2 text-bone hover:bg-transparent"
                      >
                        <ExternalLink size={13} />
                        <span>OPEN LIVE</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          MODAL 2: GALERI GAMBAR LENGKAP (DARI 6 FOLDER GLASS)
      ========================================================= */}
      <AnimatePresence>
        {activeFolder && activeFolder.images?.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveFolder(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl max-h-[92vh] flex-col overflow-hidden rounded-xl border border-white/25 bg-[#0c0a0b]/85 backdrop-blur-2xl shadow-[0_0_65px_rgba(163,19,32,0.45)]"
            >
              <div className="flex items-center justify-between border-b border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-[11px] tracking-[0.2em]">
                <span className="truncate text-[#ff596a] font-bold">
                  DIR.{activeFolder.num} // {activeFolder.title.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveFolder(null)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-white/70 hover:text-white"
                >
                  <span>CLOSE</span>
                  <X size={16} />
                </button>
              </div>

              <div className="relative flex flex-1 min-h-[300px] max-h-[58vh] items-center justify-center bg-black/55 overflow-hidden">
                <SafeImage
                  src={activeFolder.images[designIndex].src}
                  alt={activeFolder.images[designIndex].title}
                  fallbackLabel={activeFolder.images[designIndex].title}
                  toneIndex={designIndex + Number(activeFolder.num)}
                  className="!object-contain max-h-[58vh]"
                />

                <button
                  type="button"
                  aria-label="Desain sebelumnya"
                  onClick={() =>
                    setDesignIndex((prev) =>
                      prev === 0 ? activeFolder.images.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md hover:border-[#ff4f61] hover:text-[#ff596a]"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  aria-label="Desain berikutnya"
                  onClick={() =>
                    setDesignIndex(
                      (prev) => (prev + 1) % activeFolder.images.length
                    )
                  }
                  className="absolute right-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/50 text-white backdrop-blur-md hover:border-[#ff4f61] hover:text-[#ff596a]"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 bg-white/[0.04] px-5 py-3">
                <div>
                  <p className="font-display text-sm sm:text-base font-bold text-white">
                    {activeFolder.images[designIndex].title}
                  </p>
                  <p className="font-mono text-[10px] text-white/65">
                    {activeFolder.images[designIndex].tool} &mdash;{" "}
                    {activeFolder.images[designIndex].desc}
                  </p>
                </div>
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#ff596a]">
                  {String(designIndex + 1).padStart(2, "0")} /{" "}
                  {String(activeFolder.images.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto border-t border-white/15 bg-black/45 p-3">
                {activeFolder.images.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setDesignIndex(idx)}
                    className={`relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-md border transition-all ${
                      idx === designIndex
                        ? "border-[#ff4f61] shadow-[0_0_12px_rgba(255,42,60,0.5)]"
                        : "border-white/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.title}
                      fallbackLabel={`0${idx + 1}`}
                      toneIndex={idx + Number(activeFolder.num)}
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          MODAL 3: CONTACT SHEET SEMUA FOTO PROKER
      ========================================================= */}
      <AnimatePresence>
        {activeVault && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setVaultZoomIndex(null);
              setActiveVault(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-6xl max-h-[92vh] flex-col border border-[#ff2a3c]/75 bg-obsidian shadow-[0_0_60px_rgba(163,19,32,0.5)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-iron bg-charcoal px-5 py-3 font-mono text-[11px] tracking-[0.2em]">
                <div>
                  <span className="text-blood font-bold">
                    {activeVault.vaultNo} // {activeVault.title}
                  </span>
                  <span className="ml-3 text-ash hidden sm:inline">
                    ({activeVault.photos.length} PHOTOS)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setVaultZoomIndex(null);
                    setActiveVault(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 text-ash hover:text-bone"
                >
                  <span>CLOSE</span>
                  <X size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                <p className="mb-5 font-mono text-[10px] tracking-[0.2em] text-ash">
                  {activeVault.division} &bull; {activeVault.date} &bull; KLIK
                  FOTO MANA SAJA UNTUK MEMPERBESAR
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  {activeVault.photos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setVaultZoomIndex(idx)}
                      className="group relative aspect-[4/3] cursor-pointer overflow-hidden border border-iron bg-[#070606] text-left transition-colors hover:border-[#ff2a3c]"
                    >
                      <SafeImage
                        src={photo.src}
                        alt={photo.caption}
                        fallbackLabel={`FRAME ${String(idx + 1).padStart(
                          2,
                          "0"
                        )}`}
                        toneIndex={idx}
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-2">
                        <span className="block font-mono text-[8px] font-bold text-[#ff2a3c]">
                          IMG_{String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="block truncate font-mono text-[9px] text-bone">
                          {photo.caption}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          MODAL 3B: LIGHTBOX ZOOM SATU FOTO DARI GRID PROKER
      ========================================================= */}
      <AnimatePresence>
        {activeVault &&
          vaultZoomIndex !== null &&
          activeVault.photos?.[vaultZoomIndex] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setVaultZoomIndex(null)}
              className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4 sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-5xl border border-[#ff2a3c] bg-obsidian"
              >
                <div className="flex items-center justify-between border-b border-iron bg-charcoal px-5 py-2.5 font-mono text-[10px] tracking-[0.2em]">
                  <span className="text-bone truncate">
                    {activeVault.photos[vaultZoomIndex].caption}
                  </span>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-[#ff2a3c] font-bold">
                      {String(vaultZoomIndex + 1).padStart(2, "0")} /{" "}
                      {String(activeVault.photos.length).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      onClick={() => setVaultZoomIndex(null)}
                      className="inline-flex cursor-pointer items-center gap-1 text-ash hover:text-bone"
                    >
                      <span>BACK</span>
                      <X size={15} />
                    </button>
                  </div>
                </div>

                <div className="relative flex aspect-video w-full items-center justify-center bg-black overflow-hidden">
                  <SafeImage
                    src={activeVault.photos[vaultZoomIndex].src}
                    alt={activeVault.photos[vaultZoomIndex].caption}
                    fallbackLabel={activeVault.photos[vaultZoomIndex].caption}
                    toneIndex={vaultZoomIndex}
                    className="!object-contain"
                  />

                  <button
                    type="button"
                    aria-label="Foto sebelumnya"
                    onClick={() =>
                      setVaultZoomIndex((prev) =>
                        prev === 0 ? activeVault.photos.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-3 flex h-10 w-10 cursor-pointer items-center justify-center border border-iron bg-obsidian/90 text-bone hover:border-[#ff2a3c] hover:text-[#ff2a3c]"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <button
                    type="button"
                    aria-label="Foto berikutnya"
                    onClick={() =>
                      setVaultZoomIndex(
                        (prev) => (prev + 1) % activeVault.photos.length
                      )
                    }
                    className="absolute right-3 flex h-10 w-10 cursor-pointer items-center justify-center border border-iron bg-obsidian/90 text-bone hover:border-[#ff2a3c] hover:text-[#ff2a3c]"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
      </AnimatePresence>
    </MainLayout>
  );
}

function projectSafeUrl(url) {
  return url;
}