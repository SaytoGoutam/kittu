import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, CalendarHeart, X, Heart, Sparkles } from 'lucide-react';
import { OPEN_WHEN_LETTERS, SEVEN_DAYS, OpenWhenItem } from '../data/content';

export const SurprisesSection: React.FC = () => {
  const [selectedEnvelope, setSelectedEnvelope] = useState<OpenWhenItem | null>(null);
  const [openedEnvelopeIds, setOpenedEnvelopeIds] = useState<string[]>([]);
  const [activeDay, setActiveDay] = useState<number>(1);

  const openEnvelope = (item: OpenWhenItem) => {
    setSelectedEnvelope(item);
    setOpenedEnvelopeIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
  };

  const selectedDayItem = SEVEN_DAYS.find((d) => d.day === activeDay) ?? SEVEN_DAYS[0];

  return (
    <section
      id="surprises"
      className="pastel-dream-band relative z-10 border-y border-[#f7b2cb]/15 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Part A: Open When... Envelopes */}
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b2cb]/35 bg-[#fff5f8]/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
            <Mail className="h-3.5 w-3.5 text-[#edd196]" />
            Open When... Sealed Letters
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
            Envelopes For Every <span className="gold-gradient-text italic">Mood</span> 💌
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#fde8ef]/75 sm:text-base">
            Chhe sealed lifafe sirf Payal ke liye—abhi dil ko jo chahiye, bas uspe tap karke padho.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {OPEN_WHEN_LETTERS.map((item, idx) => {
            const opened = openedEnvelopeIds.includes(item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => openEnvelope(item)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="stationery-card group relative flex flex-col items-start justify-between overflow-hidden rounded-3xl p-6 text-left transition"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="rounded-full bg-[#59162d]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#781f3d]">
                    {item.subtitle}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#59162d] text-[#fffaf5] shadow transition-transform group-hover:scale-105">
                    {opened ? <MailOpen className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#3a0d1d]">
                  {item.title}
                </h3>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8e2247]">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                  {opened ? 'Khul Chuka · Dobara Padho' : 'Tap Karke Lifafa Kholo 💌'}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Part B: Seven Days of Love */}
        <div className="mt-24">
          <div className="mb-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#edd196]/35 bg-[#240d1b]/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#f5e2ba]">
              <CalendarHeart className="h-3.5 w-3.5" />
              Seven Days of Love
            </span>
            <h3 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-4xl">
              Seven Chapters Wrapped For <span className="gold-gradient-text italic">Kittu</span>
            </h3>
          </div>

          {/* 7 Day Cards Pills */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {SEVEN_DAYS.map((item) => {
              const active = item.day === activeDay;
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setActiveDay(item.day)}
                  className={`flex flex-col items-center rounded-2xl border p-3.5 text-center transition ${
                    active
                      ? 'border-[#edd196] bg-gradient-to-br from-[#781f3d] to-[#3a0d1d] text-white shadow-gold'
                      : 'border-white/15 bg-[#180a14]/80 text-[#fde8ef]/80 hover:border-[#f7b2cb]/45'
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#edd196]">
                    Day {item.day}
                  </span>
                  <span className="mt-1 line-clamp-2 text-xs font-medium">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedDayItem.day}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="stationery-card mx-auto mt-6 max-w-4xl rounded-[2rem] p-7 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#59162d] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#fffaf5]">
                  <Sparkles className="h-3.5 w-3.5 text-[#edd196]" />
                  {selectedDayItem.badge}
                </span>
                <span className="font-script text-2xl text-[#8e2247]">
                  {selectedDayItem.title}
                </span>
              </div>

              <h4 className="mt-4 font-display text-2xl font-bold text-[#3a0d1d] sm:text-3xl">
                {selectedDayItem.headline}
              </h4>

              <div className="mt-4 space-y-3 font-serif-editorial text-lg leading-relaxed text-[#4d142a] sm:text-xl">
                {selectedDayItem.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Open When Envelope Letter Modal */}
      <AnimatePresence>
        {selectedEnvelope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEnvelope(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-lg"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="stationery-card relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[2rem] p-7 sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelectedEnvelope(null)}
                aria-label="Close envelope letter"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#59162d] text-white transition hover:bg-[#781f3d]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8e2247]">
                {selectedEnvelope.subtitle}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#3a0d1d]">
                {selectedEnvelope.title}
              </h3>

              <p className="mt-5 font-script text-3xl text-[#781f3d]">
                {selectedEnvelope.salutation}
              </p>

              <div className="mt-4 space-y-4 font-serif-editorial text-lg leading-relaxed text-[#3a1222]">
                {selectedEnvelope.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <p className="mt-7 border-t border-[#781f3d]/15 pt-4 font-script text-2xl font-bold text-[#781f3d]">
                {selectedEnvelope.closing}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
