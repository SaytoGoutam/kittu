import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, Heart, Feather } from 'lucide-react';
import { HEART_LETTERS } from '../data/content';

type LetterTabKey = 'beforeNewYear' | 'supportiveLetter' | 'soulmateNote';

const TAB_LABELS: { key: LetterTabKey; label: string }[] = [
  { key: 'beforeNewYear', label: 'Naye Saal Se Pehle' },
  { key: 'supportiveLetter', label: 'Jab Aankhein Bhaari Hon' },
  { key: 'soulmateNote', label: 'Soulmate Ke Naam' },
];

export const LettersSection: React.FC = () => {
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [activeTab, setActiveTab] = useState<LetterTabKey>('beforeNewYear');

  const activeLetter = HEART_LETTERS[activeTab];

  return (
    <section
      id="letters"
      className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mb-10 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b2cb]/30 bg-[#2a0f1f]/70 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
          <Feather className="h-3.5 w-3.5 text-[#edd196]" />
          Letters From My Heart
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
          Words Written Only For <span className="gold-gradient-text italic">Payal</span>
        </h2>
        <p className="mt-3 text-sm text-[#fde8ef]/75 sm:text-base">
          Yeh wax seal todo aur padho woh teen khat jo maine sirf apni Kittu ke liye dil se likhe hain.
        </p>
      </div>

      {!isEnvelopeOpened ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-xl"
        >
          <button
            type="button"
            onClick={() => setIsEnvelopeOpened(true)}
            className="stationery-card group relative flex w-full flex-col items-center overflow-hidden rounded-[2rem] p-8 text-center transition-transform duration-300 hover:-translate-y-1 sm:p-12"
          >
            {/* Envelope diagonal flap accent */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f7b2cb]/35 to-transparent"
              aria-hidden="true"
            />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#8e2247] to-[#59162d] text-[#fffaf5] shadow-lg transition-transform duration-300 group-hover:scale-105">
              <Mail className="h-8 w-8" />
              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#edd196] text-[#3a0d1d] shadow">
                <Heart className="h-3.5 w-3.5 fill-current" />
              </span>
            </div>

            <p className="mt-6 font-script text-3xl text-[#781f3d]">
              Meri Favourite Insaan, Kittu Ke Liye 💌
            </p>
            <p className="mt-2 max-w-md text-sm text-[#59162d]/85">
              Shukriya, duaaon aur un saare ehsaason se bhara khat jo main kabhi adhoora nahi chhodna chahta.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#59162d] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#fffaf5] transition group-hover:bg-[#781f3d]">
              <MailOpen className="h-4 w-4" />
              Seal Tod Kar Khat Kholo
            </span>
          </button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="stationery-card rounded-[2rem] p-5 sm:p-10"
        >
          {/* Letter Switcher Tabs */}
          <div className="mb-7 flex flex-wrap items-center justify-center gap-2 border-b border-[#781f3d]/15 pb-5">
            {TAB_LABELS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    active
                      ? 'bg-[#59162d] text-[#fffaf5] shadow-md'
                      : 'bg-white/60 text-[#59162d] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-3xl"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#781f3d]/75">
                {activeLetter.title}
              </p>
              <h3 className="mt-2 font-script text-3xl text-[#59162d] sm:text-4xl">
                {activeLetter.salutation}
              </h3>

              <div className="mt-6 space-y-4 font-serif-editorial text-lg leading-relaxed text-[#33101e] sm:text-xl">
                {activeLetter.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.09, duration: 0.45 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#781f3d]/15 pt-5">
                <p className="font-script text-2xl font-bold text-[#781f3d] sm:text-3xl">
                  {activeLetter.signature}
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#59162d]/10 px-3.5 py-1 text-xs font-medium text-[#59162d]">
                  <Heart className="h-3.5 w-3.5 fill-[#8e2247] text-[#8e2247]" />
                  Forever &amp; Always · Gp.. ❤️
                </span>
              </div>
            </motion.article>
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
};
