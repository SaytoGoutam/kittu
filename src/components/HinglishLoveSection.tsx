import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, RefreshCw } from 'lucide-react';
import { HINGLISH_LOVE_LINES, LITTLE_REMINDERS } from '../data/content';

export const HinglishLoveSection: React.FC = () => {
  const [reminderIndex, setReminderIndex] = useState(0);
  const [pulseCount, setPulseCount] = useState(0);

  const nextReminder = () => {
    setReminderIndex((prev) => {
      if (LITTLE_REMINDERS.length <= 1) return 0;
      let next = prev;
      while (next === prev) {
        next = Math.floor(Math.random() * LITTLE_REMINDERS.length);
      }
      return next;
    });
    setPulseCount((c) => c + 1);
  };

  return (
    <section
      id="hinglish"
      className="pastel-dream-band relative z-10 border-y border-[#f7b2cb]/15 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Dreamy Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#fbd0e0]/45 bg-[#fff5f8]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
            <Heart className="h-3.5 w-3.5 animate-pulse fill-[#f28eb3] text-[#f28eb3]" />
            Especially For My Payal (Kittu)
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
            <span className="font-script text-4xl text-[#fbd0e0] sm:text-6xl">Dil Ki Baatein</span> ❤️
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#fde8ef]/80 sm:text-base">
            Kuch alfaaz aur kuch ehsaas sirf dil se nikalte hain—pyari si baatein aur chhote-chhote
            ehsaas sirf meri Kittu ke liye.
          </p>
        </div>

        {/* Hinglish Love Lines Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HINGLISH_LOVE_LINES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.07, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="stationery-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#59162d]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#781f3d]">
                  For Kittu · 0{idx + 1}
                </span>
                <motion.div
                  animate={{ scale: [1, 1.18, 1] }}
                  transition={{ repeat: Infinity, duration: 2.6, delay: idx * 0.35 }}
                >
                  <Heart className="h-4 w-4 fill-[#b83260] text-[#b83260]" />
                </motion.div>
              </div>

              <p className="mt-5 font-serif-editorial text-xl font-semibold italic leading-relaxed text-[#3a1222]">
                {item.hinglish}
              </p>

              <p className="mt-4 border-t border-[#781f3d]/15 pt-3 text-xs leading-relaxed text-[#59162d]/80">
                {item.meaning}
              </p>
            </motion.div>
          ))}
        </div>

        {/* A Little Reminder For You (from Prompt 3) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <div className="stationery-card relative overflow-hidden rounded-[2rem] p-7 text-center sm:p-9">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#59162d] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fffaf5]">
              <Sparkles className="h-3.5 w-3.5 text-[#edd196]" />
              A Little Reminder For You
            </div>

            <div className="mt-5 min-h-[5.5rem] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`${reminderIndex}-${pulseCount}`}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="font-serif-editorial text-xl font-semibold italic leading-relaxed text-[#3a1222] sm:text-2xl"
                >
                  “{LITTLE_REMINDERS[reminderIndex]}”
                </motion.p>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={nextReminder}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#781f3d]/25 bg-white/80 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#59162d] shadow-sm transition hover:bg-[#59162d] hover:text-white"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Ek Aur Cute Reminder Padho ❤️</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
