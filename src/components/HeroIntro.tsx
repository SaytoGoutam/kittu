import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Music, ChevronDown } from 'lucide-react';
import { HiddenNoteSpark } from './HiddenNoteSpark';

interface HeroIntroProps {
  onOpenSurprise: () => void;
  onStartMusicOptional: () => void;
  discoveredIds: string[];
  onDiscoverNote: (id: string, message: string, label: string) => void;
}

const TYPING_LINE = 'Is saal ke khatam hone se pehle, mujhe tumse ek dil ki baat kehni hai...';

export const HeroIntro: React.FC<HeroIntroProps> = ({
  onOpenSurprise,
  onStartMusicOptional,
  discoveredIds,
  onDiscoverNote,
}) => {
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (typedLength >= TYPING_LINE.length) return;
    const timer = window.setTimeout(() => {
      setTypedLength((n) => n + 1);
    }, 42);
    return () => window.clearTimeout(timer);
  }, [typedLength]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16 text-center sm:px-8"
    >
      {/* Moon orb & soft rose halo */}
      <div
        className="pointer-events-none absolute top-20 right-[10%] h-24 w-24 rounded-full bg-gradient-to-br from-[#fff5e1]/35 via-[#f5e2ba]/15 to-transparent blur-[1px] sm:h-36 sm:w-36"
        style={{ boxShadow: '0 0 80px rgba(245, 226, 186, 0.28)' }}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        <div className="mb-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#f7b2cb]/30 bg-[#220d1a]/70 px-4 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#edd196]" />
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#fde8ef]/90">
            365 More Days With You · For Payal (Kittu)
          </span>
          <Heart className="h-3.5 w-3.5 fill-[#f28eb3] text-[#f28eb3]" />
        </div>

        <p className="font-script text-2xl text-[#f7b2cb] sm:text-3xl">
          A New Year, A Thousand Memories, One Forever — You &amp; Me ❤️
        </p>

        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-[#fffaf5] sm:text-6xl md:text-7xl">
          Hey, My Favourite{' '}
          <span className="gold-gradient-text italic">Person</span> ❤️
        </h1>

        <p className="mt-2 text-sm tracking-wide text-[#f7b2cb]/85 sm:text-base">
          Meri Favourite Human... meri pyari Kittu
        </p>

        {/* Animated Typing Line */}
        <div className="mx-auto mt-7 min-h-[3.5rem] max-w-2xl rounded-2xl border border-[#f7b2cb]/20 bg-[#180a14]/65 px-5 py-4 backdrop-blur-md">
          <p className="font-serif-editorial text-xl italic text-[#fff5e1] sm:text-2xl">
            {TYPING_LINE.slice(0, typedLength)}
            <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-[#f7b2cb] align-middle" />
          </p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#fde8ef]/80 sm:text-base"
        >
          2026 ne mujhe hazaaron pal diye, par tumhara milna aur meri zindagi mein hona hamesha
          meri sabse khoobsurat feeling rahegi.
        </motion.p>

        {/* Primary CTA + Optional Audio Consent */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenSurprise}
            className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#8e2247] via-[#b83260] to-[#d4975a] px-8 py-4 text-sm font-semibold tracking-wider text-white shadow-gold transition-all hover:brightness-110 sm:text-base"
          >
            <span>OPEN YOUR SURPRISE 💌</span>
            <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
          </motion.button>

          <button
            type="button"
            onClick={onStartMusicOptional}
            className="inline-flex items-center gap-2 rounded-full border border-[#f7b2cb]/35 bg-[#1c0b17]/75 px-6 py-3.5 text-xs font-medium tracking-wider text-[#fde8ef] backdrop-blur-md transition hover:border-[#edd196]/60 hover:bg-[#2c1223] sm:text-sm"
          >
            <Music className="h-4 w-4 text-[#edd196]" />
            <span>Soft Music Ke Saath Open Karein ♪</span>
          </button>
        </div>

        <div className="mt-7 flex items-center justify-center">
          <HiddenNoteSpark
            noteId="hn-1"
            discoveredIds={discoveredIds}
            onDiscover={onDiscoverNote}
          />
        </div>
      </motion.div>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        aria-label="Scroll to Our Love Story"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#f7b2cb] transition hover:opacity-100"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </motion.a>
    </section>
  );
};
