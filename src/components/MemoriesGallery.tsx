import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Heart, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { MEMORIES, MemoryPhoto } from '../data/content';

export const MemoriesGallery: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto: MemoryPhoto | null =
    selectedIndex !== null ? MEMORIES[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % MEMORIES.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + MEMORIES.length) % MEMORIES.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="memories"
      className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mb-14 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#edd196]/30 bg-[#250e1b]/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#f5e2ba]">
          <Camera className="h-3.5 w-3.5" />
          Our Little Memories · All 10 Real Moments
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
          Frames That Make My Heart{' '}
          <span className="gold-gradient-text italic">Stand Still</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#fde8ef]/75 sm:text-base">
          Har tasveer ke saath dil ki ek chhoti si baat — real moments, real feelings.
        </p>
      </div>

      {/* Photo Cards Grid */}
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {MEMORIES.map((photo, index) => (
          <motion.article
            key={photo.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            className="stationery-card group flex flex-col overflow-hidden rounded-[1.85rem] p-4 pb-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-gold sm:p-5 sm:pb-7"
          >
            {/* Hinglish + English Love Line BEFORE the photo */}
            <div className="mb-3.5 rounded-2xl border border-[#f28eb3]/35 bg-white/75 px-4 py-3 shadow-sm">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8e2247]">
                  {String(index + 1).padStart(2, '0')} · {photo.mood}
                </span>
                <Heart className="h-3.5 w-3.5 fill-[#b83260] text-[#b83260]" />
              </div>
              <p className="font-serif-editorial text-[16px] font-semibold italic leading-snug text-[#4d142a]">
                {photo.hinglishBefore}
              </p>
            </div>

            {/* Clean Polaroid / Luxury Photo Frame */}
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Open full view of ${photo.title}`}
              className="relative block w-full overflow-hidden rounded-2xl border border-[#781f3d]/15 bg-[#fffaf5] p-2 pb-4 shadow-inner focus:outline-none focus:ring-2 focus:ring-[#b83260]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#180a14]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    photo.objectPosition ?? 'object-top'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0812]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#120810]/80 px-3 py-1 text-[11px] font-medium text-[#fff5e1] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  Tap to Zoom ✨
                </span>
              </div>
            </button>
          </motion.article>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="stationery-card relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] p-4 sm:p-6 md:grid-cols-12 md:gap-6"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo lightbox"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#3a0d1d] text-white shadow-md transition hover:bg-[#59162d]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="md:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#781f3d]/15 bg-[#120810]">
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.title}
                    className="max-h-[68vh] w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between md:col-span-6 md:mt-0 md:pr-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#59162d]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#781f3d]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {selectedPhoto.mood}
                  </span>

                  <p className="mt-5 rounded-2xl bg-white/80 p-4 font-serif-editorial text-xl font-semibold italic leading-relaxed text-[#4d142a]">
                    {selectedPhoto.hinglishBefore}
                  </p>

                  <p className="mt-4 font-script text-2xl text-[#8e2247]">
                    “{selectedPhoto.caption}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#781f3d]/15 pt-4">
                  <span className="text-xs font-medium text-[#59162d]/80">
                    Photo {selectedIndex + 1} of {MEMORIES.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + MEMORIES.length) % MEMORIES.length
                        )
                      }
                      aria-label="Previous photo"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#59162d] text-white transition hover:bg-[#781f3d]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((selectedIndex + 1) % MEMORIES.length)}
                      aria-label="Next photo"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#59162d] text-white transition hover:bg-[#781f3d]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
