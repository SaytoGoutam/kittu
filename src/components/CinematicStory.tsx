import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, ChevronLeft, ChevronRight, Play, Pause, Sparkles } from 'lucide-react';
import { CINEMATIC_SCENES } from '../data/content';
import { HiddenNoteSpark } from './HiddenNoteSpark';

interface CinematicStoryProps {
  discoveredIds: string[];
  onDiscoverNote: (id: string, message: string, label: string) => void;
}

const SCENE_PHOTOS = [
  'photos/photo-01.jpg',
  'photos/photo-05.jpg',
  'photos/photo-08.jpg',
  'photos/photo-02.jpg',
  'photos/photo-03.jpg',
  'photos/photo-10.jpg',
];

export const CinematicStory: React.FC<CinematicStoryProps> = ({
  discoveredIds,
  onDiscoverNote,
}) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [autoPlayFilm, setAutoPlayFilm] = useState(false);

  const currentScene = CINEMATIC_SCENES[sceneIndex];
  const currentPhoto = SCENE_PHOTOS[sceneIndex] ?? 'photos/photo-01.jpg';

  useEffect(() => {
    if (!autoPlayFilm) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % CINEMATIC_SCENES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoPlayFilm]);

  const goPrev = () => {
    setAutoPlayFilm(false);
    setSceneIndex((prev) => (prev - 1 + CINEMATIC_SCENES.length) % CINEMATIC_SCENES.length);
  };

  const goNext = () => {
    setAutoPlayFilm(false);
    setSceneIndex((prev) => (prev + 1) % CINEMATIC_SCENES.length);
  };

  return (
    <section
      id="story"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mb-10 flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#edd196]/30 bg-[#240d1b]/70 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#f5e2ba]">
          <Film className="h-3.5 w-3.5" />
          Our Love Story · A Romantic Film
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
          Every Frame Leads Back To <span className="gold-gradient-text italic">You</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[#fde8ef]/75 sm:text-base">
          Chhe chhote-chhote scenes mein humari kahani—woh school uniform wali hasi, pyaari
          yaadein aur mera sabse bada sukoon.
        </p>
      </div>

      {/* Cinema Frame */}
      <div className="luxury-glass relative overflow-hidden rounded-[2rem] border border-[#f7b2cb]/25 p-5 sm:p-8 md:p-10">
        {/* Top Cinema Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#f28eb3]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f7b2cb]">
              {currentScene.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlayFilm((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                autoPlayFilm
                  ? 'border-[#edd196]/60 bg-[#edd196]/20 text-[#fff5e1]'
                  : 'border-[#f7b2cb]/25 bg-white/5 text-[#fde8ef]/80 hover:border-[#f7b2cb]/55'
              }`}
            >
              {autoPlayFilm ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoPlayFilm ? 'Story Reel Roko' : 'Auto-Play Chalao'}</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="grid items-center gap-8 md:grid-cols-12"
          >
            {/* Left Portrait Cameo Frame */}
            <div className="md:col-span-5">
              <div className="relative mx-auto max-w-xs overflow-hidden rounded-3xl border border-[#edd196]/35 bg-[#120810] p-2.5 shadow-gold">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                  <img
                    src={currentPhoto}
                    alt={`${currentScene.title} — Payal`}
                    className={`h-full w-full object-cover transition-transform duration-700 hover:scale-105 ${
                      sceneIndex === 4 ? 'object-center' : 'object-top'
                    }`}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1.5 text-[11px] text-[#f5e2ba]/85">
                  <span className="font-script text-base text-[#f7b2cb]">Payal · Kittu</span>
                  <span>{currentScene.accent}</span>
                </div>
              </div>
            </div>

            {/* Right Emotional Narrative */}
            <div className="flex flex-col justify-center md:col-span-7">
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#edd196]/85">
                {currentScene.accent}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#fffaf5] sm:text-4xl">
                {currentScene.title}
              </h3>

              <blockquote
                className={`mt-5 border-l-2 border-[#f28eb3]/65 pl-4 leading-relaxed text-[#fff5e1] ${
                  currentScene.id === 4
                    ? 'font-script text-3xl text-[#fbd0e0] sm:text-4xl'
                    : 'font-serif-editorial text-xl italic sm:text-2xl'
                }`}
              >
                {currentScene.id === 4 ? (
                  <motion.span
                    initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                    transition={{ duration: 1.4, ease: 'easeInOut' }}
                    className="inline-block"
                  >
                    {currentScene.primaryText}
                  </motion.span>
                ) : (
                  currentScene.primaryText
                )}
              </blockquote>

              {currentScene.secondaryText && (
                <p className="mt-4 text-sm leading-relaxed text-[#fde8ef]/80 sm:text-base">
                  {currentScene.secondaryText}
                </p>
              )}

              {currentScene.poeticLine && (
                <div className="mt-5 inline-flex items-center gap-2 self-start rounded-2xl border border-[#f7b2cb]/30 bg-[#f7b2cb]/10 px-4 py-2.5">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#edd196]" />
                  <span className="font-script text-xl text-[#fbd0e0]">
                    {currentScene.poeticLine}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Scene Navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex items-center gap-2">
            {CINEMATIC_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => {
                  setAutoPlayFilm(false);
                  setSceneIndex(idx);
                }}
                aria-label={`Go to ${scene.label}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === sceneIndex
                    ? 'w-8 bg-gradient-to-r from-[#f28eb3] to-[#edd196]'
                    : 'w-2.5 bg-white/25 hover:bg-white/45'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <HiddenNoteSpark
              noteId="hn-2"
              discoveredIds={discoveredIds}
              onDiscover={onDiscoverNote}
            />
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous scene"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f7b2cb]/30 bg-white/5 text-[#fde8ef] transition hover:border-[#edd196] hover:bg-[#3a0d1d]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next scene"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#edd196]/45 bg-[#3a0d1d]/80 px-4 py-2 text-xs font-medium text-[#fff5e1] transition hover:bg-[#59162d]"
            >
              <span>Agla Scene</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
