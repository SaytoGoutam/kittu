import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Heart, Compass } from 'lucide-react';
import { PROMISES, FUTURE_MILESTONES } from '../data/content';

export const PromisesAndFuture: React.FC = () => {
  const [revealedUpTo, setRevealedUpTo] = useState<number>(PROMISES.length);
  const [sealedIndices, setSealedIndices] = useState<number[]>([]);

  const toggleSeal = (idx: number) => {
    setSealedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const revealStepByStep = () => {
    setRevealedUpTo((prev) => (prev >= PROMISES.length ? 1 : prev + 1));
  };

  return (
    <section
      id="promises"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      {/* Part A: 10 Forever Promises */}
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#edd196]/35 bg-[#240d1b]/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#f5e2ba]">
          <Sparkles className="h-3.5 w-3.5" />
          Forever Promise · My 10 Promises For 2027 🫶🏻
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
          Ten Vows I Carry Into{' '}
          <span className="gold-gradient-text italic">Every Tomorrow</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#fde8ef]/75 sm:text-base">
          Kisi bhi wade par tap karke usse dil se seal karo, ya ek-ek karke aaram se padho.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={revealStepByStep}
            className="rounded-full border border-[#f7b2cb]/35 bg-[#230c1a]/80 px-4 py-2 text-xs font-medium text-[#fbd0e0] transition hover:border-[#edd196]"
          >
            {revealedUpTo >= PROMISES.length
              ? 'Ek-Ek Karke Phir Se Padho'
              : `Wada #${revealedUpTo + 1} Kholo`}
          </button>
          {revealedUpTo < PROMISES.length && (
            <button
              type="button"
              onClick={() => setRevealedUpTo(PROMISES.length)}
              className="rounded-full border border-[#edd196]/40 bg-[#edd196]/15 px-4 py-2 text-xs font-medium text-[#fff5e1]"
            >
              Saare 10 Wade Dikhao
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PROMISES.slice(0, revealedUpTo).map((promise, idx) => {
          const isSealed = sealedIndices.includes(idx);
          return (
            <motion.button
              key={promise.number}
              type="button"
              onClick={() => toggleSeal(idx)}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`group flex items-start justify-between gap-4 rounded-2xl border p-5 text-left transition-all ${
                isSealed
                  ? 'stationery-card border-[#f28eb3]'
                  : 'luxury-glass border-[#f7b2cb]/20 hover:border-[#edd196]/45'
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                    isSealed
                      ? 'bg-[#59162d] text-[#fffaf5]'
                      : 'border border-[#edd196]/35 bg-[#edd196]/10 text-[#edd196]'
                  }`}
                >
                  {promise.number}
                </span>
                <div>
                  <h3
                    className={`font-display text-lg font-semibold sm:text-xl ${
                      isSealed ? 'text-[#3a0d1d]' : 'text-[#fffaf5]'
                    }`}
                  >
                    {promise.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs sm:text-sm ${
                      isSealed ? 'text-[#59162d]/85' : 'text-[#fde8ef]/70'
                    }`}
                  >
                    {promise.whisper}
                  </p>
                </div>
              </div>

              <span
                className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                  isSealed
                    ? 'bg-[#8e2247] text-white'
                    : 'border border-white/15 text-[#f7b2cb]/70 group-hover:border-[#f7b2cb]'
                }`}
              >
                {isSealed ? <Check className="h-4 w-4" /> : <Heart className="h-4 w-4" />}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Part B: Our Future Timeline (from Prompt 4) */}
      <div className="mt-24">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b2cb]/30 bg-[#2a0f1f]/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
            <Compass className="h-3.5 w-3.5 text-[#edd196]" />
            Our Future Timeline
          </span>
          <h3 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-4xl">
            Where We Are Headed <span className="gold-gradient-text italic">Together</span>
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FUTURE_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.06 }}
              className="luxury-glass rounded-3xl border border-[#f7b2cb]/20 p-6 transition hover:border-[#edd196]/45"
            >
              <span className="font-script text-2xl text-[#edd196]">Chapter {item.step}</span>
              <h4 className="mt-1 font-display text-2xl font-semibold text-[#fffaf5]">
                {item.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#fde8ef]/75">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
