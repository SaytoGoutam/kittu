import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Eye } from 'lucide-react';
import { REASONS_LIST } from '../data/content';

export const ReasonsSection: React.FC = () => {
  const [revealedCount, setRevealedCount] = useState(1);
  const [openCards, setOpenCards] = useState<Record<number, boolean>>({ 0: true });
  const [showAllGrid, setShowAllGrid] = useState(false);

  const currentReason = REASONS_LIST[revealedCount - 1];

  const handleHeartClick = () => {
    setRevealedCount((prev) => {
      const next = prev >= REASONS_LIST.length ? 1 : prev + 1;
      setOpenCards((cards) => ({ ...cards, [next - 1]: true }));
      return next;
    });
  };

  const toggleCard = (idx: number) => {
    setOpenCards((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const revealAll = () => {
    const all: Record<number, boolean> = {};
    REASONS_LIST.forEach((_, idx) => {
      all[idx] = true;
    });
    setOpenCards(all);
    setShowAllGrid(true);
  };

  return (
    <section
      id="reasons"
      className="pastel-dream-band relative z-10 border-y border-[#f7b2cb]/15 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b2cb]/35 bg-[#fff5f8]/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
            <Heart className="h-3.5 w-3.5 fill-[#f28eb3] text-[#f28eb3]" />
            Reasons Why I Love You
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-semibold leading-tight text-[#fffaf5] sm:text-5xl">
            Even if I had a thousand reasons to love you, I would still find{' '}
            <span className="gold-gradient-text italic">a thousand more</span>.
          </h2>
        </div>

        {/* Interactive Click-The-Heart Reason Revealer */}
        <div className="stationery-card mx-auto mb-12 max-w-2xl rounded-[2rem] p-7 text-center sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#781f3d]">
            Dil Pe Tap Karo — Wajah #{revealedCount} / {REASONS_LIST.length}
          </p>

          <div className="mt-6 flex justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleHeartClick}
              aria-label="Reveal next reason why I love you"
              className="group relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#9e2751] via-[#781f3d] to-[#c98856] text-white shadow-gold transition"
            >
              <Heart className="h-11 w-11 fill-white/90 text-white transition-transform group-hover:scale-110" />
              <span className="absolute -bottom-2 rounded-full bg-[#fffaf5] px-2.5 py-0.5 text-[11px] font-bold text-[#781f3d] shadow">
                {revealedCount}/{REASONS_LIST.length}
              </span>
            </motion.button>
          </div>

          <div className="mt-7 min-h-[7rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={revealedCount}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
              >
                <h3 className="font-display text-2xl font-bold text-[#3a0d1d] sm:text-3xl">
                  {revealedCount}. {currentReason.title}
                </h3>
                <p className="mt-2 font-serif-editorial text-lg italic leading-relaxed text-[#59162d] sm:text-xl">
                  {currentReason.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleHeartClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#59162d] px-5 py-2 text-xs font-semibold tracking-wider text-white transition hover:bg-[#781f3d]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#edd196]" />
              <span>Agli Wajah Dekho</span>
            </button>
            <button
              type="button"
              onClick={() => (showAllGrid ? setShowAllGrid(false) : revealAll())}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#781f3d]/25 bg-white/80 px-4 py-2 text-xs font-semibold text-[#59162d] transition hover:bg-white"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{showAllGrid ? 'Cards Band Karein' : 'Saare 22 Cards Kholo'}</span>
            </button>
          </div>
        </div>

        {/* Interactive 22 Reason Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(showAllGrid ? REASONS_LIST : REASONS_LIST.slice(0, 8)).map((reason, idx) => {
            const isOpen = !!openCards[idx];
            return (
              <motion.button
                key={reason.title}
                type="button"
                onClick={() => toggleCard(idx)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: (idx % 4) * 0.05 }}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-all ${
                  isOpen
                    ? 'stationery-card border-[#f28eb3]'
                    : 'luxury-glass border-[#f7b2cb]/20 text-[#fff6f2] hover:border-[#edd196]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-widest ${
                      isOpen ? 'text-[#8e2247]' : 'text-[#edd196]'
                    }`}
                  >
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <Heart
                    className={`h-4 w-4 ${
                      isOpen ? 'fill-[#8e2247] text-[#8e2247]' : 'text-[#f7b2cb]/65'
                    }`}
                  />
                </div>
                <h4
                  className={`mt-2.5 font-display text-lg font-semibold ${
                    isOpen ? 'text-[#3a0d1d]' : 'text-[#fffaf5]'
                  }`}
                >
                  {reason.title}
                </h4>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isOpen ? 'text-[#4d142a]' : 'text-[#fde8ef]/65 italic'
                  }`}
                >
                  {isOpen ? reason.detail : 'Tap karke padho yeh baat mujhe kyun itni pasand hai ✨'}
                </p>
              </motion.button>
            );
          })}
        </div>

        {!showAllGrid && (
          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={revealAll}
              className="rounded-full border border-[#edd196]/40 bg-[#2a0f1f]/75 px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#f5e2ba] transition hover:bg-[#3a0d1d]"
            >
              Saari {REASONS_LIST.length} Wajah Dekho ❤️
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
