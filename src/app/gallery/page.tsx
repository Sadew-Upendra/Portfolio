"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { gallery } from "@/data/gallery";

const ease = [0.16, 1, 0.3, 1] as const;

export default function GalleryPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handleNext = useCallback(() => {
    if (gallery.length === 0) return;
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % gallery.length
    );
  }, []);

  const handlePrev = useCallback(() => {
    if (gallery.length === 0) return;
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + gallery.length) % gallery.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, handleClose, handleNext, handlePrev]);

  const activePhoto = selectedIndex !== null ? gallery[selectedIndex] : null;

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-bg pb-32 pt-16 md:pt-20">
      {/* Subtle Cinematic Overhead Spotlight */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-lamp/[0.045] blur-[140px]" />

      <Container className="relative z-10 max-w-6xl">
        {/* Back to Home Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-ink"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-200 group-hover:-translate-x-1"
            />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        {/* Cinematic Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-8 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.28em] text-lamp">
              VISUAL ARCHIVE
            </p>
            <h1 className="font-display text-3xl font-black tracking-tight text-ink sm:text-5xl">
              Gallery
            </h1>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-muted/80 sm:text-right sm:text-sm">
            Captured moments from hackathons, tech communities, and late-night builds.
          </p>
        </motion.div>

        {/* Empty State or Cinematic Gallery Grid */}
        {gallery.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.06] bg-surface/25 p-20 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted/70">
              No frames archived yet — check back soon.
            </p>
          </div>
        ) : (
          <div className="group/grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
            {gallery.map((img, index) => {
              // Alternating widescreen & portrait/standard cinematic cadence
              const pattern = index % 5;
              const spanClass =
                gallery.length <= 2
                  ? "lg:col-span-6 aspect-[16/10]"
                  : pattern === 0
                  ? "lg:col-span-7 aspect-[16/10]"
                  : pattern === 1
                  ? "lg:col-span-5 aspect-[4/3]"
                  : pattern === 2
                  ? "lg:col-span-4 aspect-[4/3]"
                  : pattern === 3
                  ? "lg:col-span-4 aspect-[4/3]"
                  : "lg:col-span-4 aspect-[4/3]";

              return (
                <motion.figure
                  key={img.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 3) * 0.07,
                    ease,
                  }}
                  onClick={() => setSelectedIndex(index)}
                  className={`group relative cursor-zoom-in overflow-hidden rounded-xl border border-white/[0.07] bg-[#070709] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] transition-all duration-500 group-hover/grid:opacity-55 hover:!opacity-100 hover:border-white/20 ${spanClass}`}
                >
                  <img
                    src={img.src}
                    alt={img.caption || `Frame ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  {/* Subtle Film Vignette */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(0,0,0,0.45)_100%)]" />

                  {/* Bottom Hover Gradient & Minimal Caption */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="mb-1 font-mono text-[10px] tracking-[0.2em] text-lamp/90">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {img.caption && (
                      <figcaption className="line-clamp-2 text-xs font-medium leading-relaxed text-white/95 sm:text-sm">
                        {img.caption}
                      </figcaption>
                    )}
                  </div>
                </motion.figure>
              );
            })}
          </div>
        )}
      </Container>

      {/* Widescreen Cinema Lightbox */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/95 p-5 backdrop-blur-2xl sm:p-10"
          >
            {/* Top Cinema Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-6xl items-center justify-between"
            >
              <span className="font-mono text-xs tracking-[0.22em] text-muted/80">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(gallery.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close preview"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-ink"
              >
                <span>CLOSE</span>
                <X size={16} />
              </button>
            </div>

            {/* Center Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto flex w-full max-w-6xl items-center justify-center"
            >
              {gallery.length > 1 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/75 backdrop-blur-md transition-all hover:border-white/30 hover:text-white sm:left-2"
                >
                  <ChevronLeft size={20} />
                </button>
              )}

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease }}
                className="flex flex-col items-center"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption || "Preview"}
                  className="max-h-[75vh] w-auto max-w-full rounded-lg border border-white/10 object-contain shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
                />
              </motion.div>

              {gallery.length > 1 && (
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white/75 backdrop-blur-md transition-all hover:border-white/30 hover:text-white sm:right-2"
                >
                  <ChevronRight size={20} />
                </button>
              )}
            </div>

            {/* Bottom Caption Subtitle */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="min-h-[28px] max-w-2xl text-center"
            >
              {activePhoto.caption && (
                <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
                  {activePhoto.caption}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
