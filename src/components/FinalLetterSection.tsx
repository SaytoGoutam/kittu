import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { HiddenNoteSpark } from './HiddenNoteSpark';

interface FinalLetterSectionProps {
  discoveredIds: string[];
  onDiscoverNote: (id: string, message: string, label: string) => void;
}

export const FinalLetterSection: React.FC<FinalLetterSectionProps> = ({
  discoveredIds,
  onDiscoverNote,
}) => {
  const [heartRevealed, setHeartRevealed] = useState(false);
  const [answerChoice, setAnswerChoice] = useState<'yes' | 'obviously' | null>(null);

  return (
    <section
      id="finale"
      className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:py-28"
    >
      {/* Part A: Before You Leave, One Last Thing... */}
      <div className="luxury-glass mb-20 rounded-[2.2rem] border border-[#f7b2cb]/25 p-7 text-center sm:p-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#f7b2cb]/30 bg-[#2a0f1f]/80 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
          <Sparkles className="h-3.5 w-3.5 text-[#edd196]" />
          Before You Leave, One Last Thing...
        </span>

        <div className="mt-7 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => setHeartRevealed((v) => !v)}
            aria-label="Tap heart to reveal final secret note"
            className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#9e2751] to-[#c98856] text-white shadow-gold transition"
          >
            <Heart className="h-11 w-11 animate-pulse fill-white text-white" />
          </motion.button>
        </div>

        <p className="mt-3 text-xs font-medium uppercase tracking-widest text-[#f5e2ba]/80">
          {heartRevealed ? 'Dil Ki Baat Khul Gayi ❤️' : 'Chamakte Dil Pe Tap Karo'}
        </p>

        <AnimatePresence>
          {heartRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mx-auto mt-6 max-w-2xl space-y-3 rounded-3xl border border-[#edd196]/30 bg-[#140811]/75 p-6 font-serif-editorial text-xl italic leading-relaxed text-[#fff5e1]"
            >
              <p>Ek baat bataun Kittu?</p>
              <p>Tum sirf woh nahi ho jisse main pyaar karta hoon.</p>
              <p>
                Tum woh ho jiski khushi mere liye sabse zyada maayne rakhti hai, jiski ek smile
                mera poora din behtar bana deti hai aur jiske hone se zindagi thodi aur pyari
                lagti hai.
              </p>
              <p className="text-[#fbd0e0]">
                Aur agar 2027 ke liye mujhe ek hi dua maangni ho, toh woh bas yahi hogi ki meri
                Payal har roz khush rahe.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final Question */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <p className="font-script text-3xl text-[#f7b2cb] sm:text-4xl">
            One more year with me?
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#fffaf5] sm:text-3xl">
            Will you make more memories with me in 2027, Payal?
          </h3>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setAnswerChoice('yes')}
              className={`rounded-full px-7 py-3.5 text-sm font-semibold tracking-wider transition ${
                answerChoice === 'yes'
                  ? 'bg-gradient-to-r from-[#8e2247] to-[#d4975a] text-white shadow-gold'
                  : 'border border-[#f7b2cb]/40 bg-[#2a0f1f] text-[#fff6f2] hover:border-[#edd196]'
              }`}
            >
              YES, ALWAYS ❤️
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setAnswerChoice('obviously')}
              className={`rounded-full px-7 py-3.5 text-sm font-semibold tracking-wider transition ${
                answerChoice === 'obviously'
                  ? 'bg-gradient-to-r from-[#8e2247] to-[#d4975a] text-white shadow-gold'
                  : 'border border-[#edd196]/40 bg-[#240d1b] text-[#fff5e1] hover:border-[#f7b2cb]'
              }`}
            >
              OBVIOUSLY, SILLY! 🥹
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            {answerChoice && (
              <motion.div
                key={answerChoice}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="stationery-card mx-auto mt-6 max-w-xl rounded-3xl p-6 text-center"
              >
                {answerChoice === 'yes' ? (
                  <p className="font-serif-editorial text-xl font-semibold italic text-[#4d142a]">
                    “Yay!! Isse screenshot leke rakh lo aur jab man kare ek extra hug maang lena—365
                    aur din sirf tumhein chunne ke ab shuru hote hain, meri jaan! ❤️”
                  </p>
                ) : (
                  <p className="font-serif-editorial text-xl font-semibold italic text-[#4d142a]">
                    “Haha, mujhe pata tha meri Kittu yahi bolegi!! Tayyar ho jaao 2027 mein aur
                    zyada chhedne, hasne aur mujhse aur zyada pyaar paane ke liye! 🥹🫶🏻”
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Part B: The Final Cinematic Love Letter */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-[#edd196]/35 bg-gradient-to-b from-[#170912]/95 via-[#250c19]/92 to-[#0d060b]/95 px-6 py-12 text-center shadow-gold sm:px-12 sm:py-16"
      >
        <p className="font-script text-3xl text-[#f7b2cb] sm:text-4xl">Dear Love,</p>

        <div className="mx-auto mt-6 max-w-3xl space-y-5 font-serif-editorial text-xl italic leading-relaxed text-[#fff5e1] sm:text-2xl">
          <p>
            2026 ab ek yaad ban raha hai, aur 2027 hum dono ka intezaar kar raha hai.
          </p>
          <p>
            Mujhe nahi pata is naye saal ka har din kaisa hoga. Shayad khushiyon wale din honge,
            thode mushkil din honge, humari silly ladaaiyan hongi, bina ruke baatein hongi aur
            anginat chhote-chhote pal honge.
          </p>
          <p>Par ummeed hai hum kabhi ek-doosre ko samajhna band nahi karenge.</p>
          <p>Ummeed hai hum kabhi saath hasna band nahi karenge.</p>
          <p>Ummeed hai hum hamesha ek-doosre ka sahara bane rahenge.</p>
          <p className="text-[#fbd0e0]">
            Aur sabse zaroori—ummeed hai hum hamesha ek-doosre ko hi chunte rahenge.
          </p>
          <p>
            Meri favourite person banne ke liye dil se thank you.{' '}
            <span className="font-semibold text-[#f5e2ba]">
              Agar mujhe hazaar aur zindagiyan bhi milein, tab bhi har ek mein main sirf tumhein
              hi chununga.
            </span>
          </p>
        </div>

        {/* Final Message */}
        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#f7b2cb]/25 bg-black/35 p-6 text-sm leading-relaxed text-[#fde8ef]/90 sm:p-8 sm:text-base">
          <p>
            2026 shayad khatam ho raha hai, par tumhare liye mera pyaar kisi calendar ke saath
            khatam nahi hota. Meri favourite insaan, meri khushi, mera sukoon aur meri soulmate
            banne ke liye shukriya. 2027 jo bhi laaye, bas yahi dua hai ki hum hamesha ek-doosre
            ko chunte rahein, saath haste rahein, saath nibhate rahein aur aisi yaadein banayein
            jo hamesha yaad rahein.
          </p>
          <p className="mt-4 font-display text-xl font-semibold text-[#fff5e1]">
            Happy New Year, My Love. ❤️
          </p>
        </div>

        {/* Animated Heart Finale */}
        <div className="mt-10 flex flex-col items-center">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#9e2751] to-[#e2bb6e] shadow-gold"
          >
            <Heart className="h-8 w-8 fill-white text-white" />
          </motion.div>

          <p className="mt-6 font-display text-2xl font-bold tracking-wide gold-gradient-text sm:text-4xl">
            HAPPY NEW YEAR 2027, MY LOVE. ❤️
          </p>
          <p className="mt-2 font-script text-2xl text-[#fbd0e0]">
            YOURS, ALWAYS · 365 MORE DAYS WITH YOU.
          </p>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#fffaf5]">
            I LOVE YOU, MY SOULMATE. FOREVER AND ALWAYS. ❤️
          </p>
          <p className="mt-1 text-xs font-semibold tracking-[0.25em] text-[#edd196]">
            SOULMATE FOREVER. 🫶🏻
          </p>

          <div className="mt-6">
            <HiddenNoteSpark
              noteId="hn-5"
              discoveredIds={discoveredIds}
              onDiscover={onDiscoverNote}
            />
          </div>
        </div>
      </motion.div>

      <footer className="mt-10 text-center text-xs text-[#fde8ef]/55">
        Poore dil se sirf meri Payal (Kittu) ke liye banaya gaya · Gp.. ❤️ · Happy New Year 2027
      </footer>
    </section>
  );
};
