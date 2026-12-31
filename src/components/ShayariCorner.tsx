import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Sparkles, Heart } from 'lucide-react';
import { SHAYARI_CARDS } from '../data/content';
import { HiddenNoteSpark } from './HiddenNoteSpark';

interface ShayariCornerProps {
  discoveredIds: string[];
  onDiscoverNote: (id: string, message: string, label: string) => void;
}

export const ShayariCorner: React.FC<ShayariCornerProps> = ({
  discoveredIds,
  onDiscoverNote,
}) => {
  return (
    <section
      id="shayari"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b2cb]/30 bg-[#2a0f1f]/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
          <Feather className="h-3.5 w-3.5 text-[#edd196]" />
          The Shayari Corner
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
          Poetry That Sounds Like <span className="gold-gradient-text italic">Us</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#fde8ef]/75 sm:text-base">
          Har ek line bilkul waise hi sambhal ke rakhi hai—school uniform wali yaadon se lekar humare sitaaron bhare aasmaan tak.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {SHAYARI_CARDS.map((card, index) => (
          <motion.article
            key={card.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`luxury-glass relative flex flex-col justify-between overflow-hidden rounded-[1.85rem] p-7 transition duration-300 hover:border-[#edd196]/45 ${
              index === 0 ? 'md:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#edd196]">
                  {card.tag}
                </span>
                <Heart className="h-4 w-4 text-[#f28eb3]" />
              </div>

              <h3 className="mt-2 font-display text-2xl font-semibold text-[#fffaf5]">
                {card.title}
              </h3>

              <div className="mt-5 space-y-2 border-l-2 border-[#f28eb3]/55 pl-4">
                {card.lines.map((line, lineIdx) => (
                  <p
                    key={lineIdx}
                    className="font-serif-editorial text-xl italic leading-relaxed text-[#fff5e1] sm:text-2xl"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            {card.featuredQuote && (
              <div className="mt-6 inline-flex max-w-full flex-wrap items-center gap-2 self-start break-words rounded-2xl border border-[#edd196]/40 bg-[#edd196]/15 px-4 py-2 text-xs font-semibold tracking-wider text-[#fff5e1] sm:rounded-full sm:text-sm">
                <Sparkles className="h-4 w-4 shrink-0 text-[#edd196]" />
                <span className="break-words">{card.featuredQuote}</span>
              </div>
            )}

            {card.translationOrNote && (
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#fde8ef]/75 sm:text-sm">
                {card.translationOrNote}
              </p>
            )}
          </motion.article>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <HiddenNoteSpark
          noteId="hn-3"
          discoveredIds={discoveredIds}
          onDiscover={onDiscoverNote}
        />
      </div>
    </section>
  );
};
