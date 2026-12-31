import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Send, Sparkles, CheckCircle2, Copy, Edit3 } from 'lucide-react';

interface KittuFormAnswers {
  favouriteMemory: string;
  loveMost: string;
  doTogether: string;
  littleMessage: string;
  submittedAt: string;
}

const STORAGE_KEY = 'kittu_tell_me_something_2027';

export const KittuFormSection: React.FC = () => {
  const [favouriteMemory, setFavouriteMemory] = useState('');
  const [loveMost, setLoveMost] = useState('');
  const [doTogether, setDoTogether] = useState('');
  const [littleMessage, setLittleMessage] = useState('');
  const [savedAnswers, setSavedAnswers] = useState<KittuFormAnswers | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as KittuFormAnswers;
        if (parsed && parsed.submittedAt) {
          setSavedAnswers(parsed);
          setFavouriteMemory(parsed.favouriteMemory);
          setLoveMost(parsed.loveMost);
          setDoTogether(parsed.doTogether);
          setLittleMessage(parsed.littleMessage);
        }
      }
    } catch {
      // ignore localStorage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !favouriteMemory.trim() &&
      !loveMost.trim() &&
      !doTogether.trim() &&
      !littleMessage.trim()
    ) {
      setErrorMsg('Pehle kam se kam ek chhoti si pyaari line toh likho, Kittu ❤️');
      return;
    }

    setErrorMsg(null);
    const payload: KittuFormAnswers = {
      favouriteMemory: favouriteMemory.trim() || 'Tumhare saath har chhota sa pal ❤️',
      loveMost: loveMost.trim() || 'Jis tarah tum itni care karte ho',
      doTogether: doTogether.trim() || '2027 mein dher saari memories banana',
      littleMessage: littleMessage.trim() || 'Hamesha tumhari, Gp.. ❤️',
      submittedAt: new Date().toLocaleString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore
    }
    setSavedAnswers(payload);
  };

  const copyKeepsakeText = async () => {
    if (!savedAnswers) return;
    const formatted = [
      "💌 Kittu's Love Note for 2027 ❤️",
      `1. Favourite memory with me: ${savedAnswers.favouriteMemory}`,
      `2. What you love most about me: ${savedAnswers.loveMost}`,
      `3. What we should do together: ${savedAnswers.doTogether}`,
      `4. A little message: ${savedAnswers.littleMessage}`,
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="kittu-form"
      className="pastel-dream-band relative z-10 border-y border-[#f7b2cb]/20 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#fbd0e0]/50 bg-[#fff5f8]/15 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#fbd0e0]">
            <Heart className="h-3.5 w-3.5 animate-pulse fill-[#f28eb3] text-[#f28eb3]" />
            Pastel Pink &amp; Cream Love Corner
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
            Kittu, Tell Me Something ❤️
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#fde8ef]/80 sm:text-base">
            2027 mein kadam rakhne se pehle, apne dil ki ek chhoti si baat yahan likh do taaki main
            usse hamesha sambhal kar rakh sakun, Payal.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="stationery-card relative overflow-hidden rounded-[2.2rem] p-6 sm:p-10"
        >
          {/* Floating subtle pastel hearts corner accent */}
          <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[#f7b2cb]/35 blur-2xl" />
          <div className="pointer-events-none absolute -left-6 -bottom-6 h-28 w-28 rounded-full bg-[#edd196]/30 blur-2xl" />

          <AnimatePresence mode="wait">
            {!savedAnswers ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="relative z-10 space-y-5"
              >
                <div>
                  <label
                    htmlFor="q1-memory"
                    className="block font-display text-base font-semibold text-[#4d142a] sm:text-lg"
                  >
                    1. Mere saath tumhari sabse favourite memory kaunsi hai?
                  </label>
                  <textarea
                    id="q1-memory"
                    rows={2}
                    value={favouriteMemory}
                    onChange={(e) => setFavouriteMemory(e.target.value)}
                    placeholder="Woh pal batao jo yaad aate hi chehre par smile le aata hai..."
                    className="mt-2 w-full rounded-2xl border border-[#f28eb3]/45 bg-white/85 px-4 py-3 text-sm text-[#3a1222] placeholder-[#9c5a72]/60 shadow-inner transition focus:border-[#8e2247] focus:outline-none focus:ring-2 focus:ring-[#f28eb3]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="q2-love-most"
                    className="block font-display text-base font-semibold text-[#4d142a] sm:text-lg"
                  >
                    2. Tumhein mujhmein sabse zyada kya pasand hai?
                  </label>
                  <textarea
                    id="q2-love-most"
                    rows={2}
                    value={loveMost}
                    onChange={(e) => setLoveMost(e.target.value)}
                    placeholder="Sach-sach likhna, main har ek pyara shabd padhna chahta hoon..."
                    className="mt-2 w-full rounded-2xl border border-[#f28eb3]/45 bg-white/85 px-4 py-3 text-sm text-[#3a1222] placeholder-[#9c5a72]/60 shadow-inner transition focus:border-[#8e2247] focus:outline-none focus:ring-2 focus:ring-[#f28eb3]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="q3-do-together"
                    className="block font-display text-base font-semibold text-[#4d142a] sm:text-lg"
                  >
                    3. Tumhein hum dono ko saath mein kya karte hue dekhna hai?
                  </label>
                  <textarea
                    id="q3-do-together"
                    rows={2}
                    value={doTogether}
                    onChange={(e) => setDoTogether(e.target.value)}
                    placeholder="Koi trip, late-night walk, chai date, ya koi silly sa plan..."
                    className="mt-2 w-full rounded-2xl border border-[#f28eb3]/45 bg-white/85 px-4 py-3 text-sm text-[#3a1222] placeholder-[#9c5a72]/60 shadow-inner transition focus:border-[#8e2247] focus:outline-none focus:ring-2 focus:ring-[#f28eb3]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="q4-message"
                    className="block font-display text-base font-semibold text-[#4d142a] sm:text-lg"
                  >
                    4. Mere liye ek chhota sa pyaara message likho.
                  </label>
                  <textarea
                    id="q4-message"
                    rows={3}
                    value={littleMessage}
                    onChange={(e) => setLittleMessage(e.target.value)}
                    placeholder="Jo bhi seedha Kittu ke dil se aaye..."
                    className="mt-2 w-full rounded-2xl border border-[#f28eb3]/45 bg-white/85 px-4 py-3 text-sm text-[#3a1222] placeholder-[#9c5a72]/60 shadow-inner transition focus:border-[#8e2247] focus:outline-none focus:ring-2 focus:ring-[#f28eb3]/40"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl bg-[#8e2247]/10 px-4 py-2 text-xs font-medium text-[#781f3d]">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 text-center">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8e2247] via-[#b83260] to-[#c98856] px-8 py-3.5 text-sm font-semibold tracking-wider text-white shadow-lg transition hover:brightness-110"
                  >
                    <span>Send My Love 💌</span>
                    <Send className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="thank-you"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative z-10 text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#59162d] text-[#fffaf5] shadow-md">
                  <CheckCircle2 className="h-8 w-8 text-[#f7b2cb]" />
                </div>

                <h3 className="mt-4 font-script text-4xl font-bold text-[#781f3d]">
                  Thank You, Meri Cutest Kittu! 🥹❤️
                </h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#4d142a]">
                  Tumhare in alfaazon ne shuru hone se pehle hi mera poora 2027 roshan kar diya.
                  Yahan bilkul safe save ho gaya hai humara pyaara note!
                </p>

                <div className="mt-6 space-y-3 rounded-2xl border border-[#f28eb3]/40 bg-white/80 p-5 text-left text-sm text-[#3a1222]">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8e2247]">
                      1. Sabse favourite memory
                    </span>
                    <p className="mt-0.5 font-serif-editorial text-lg italic">
                      “{savedAnswers.favouriteMemory}”
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8e2247]">
                      2. Jo sabse zyada pasand hai
                    </span>
                    <p className="mt-0.5 font-serif-editorial text-lg italic">
                      “{savedAnswers.loveMost}”
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8e2247]">
                      3. Jo hum saath karenge
                    </span>
                    <p className="mt-0.5 font-serif-editorial text-lg italic">
                      “{savedAnswers.doTogether}”
                    </p>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8e2247]">
                      4. Kittu ka pyaara message
                    </span>
                    <p className="mt-0.5 font-serif-editorial text-lg italic">
                      “{savedAnswers.littleMessage}”
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={copyKeepsakeText}
                    className="inline-flex items-center gap-2 rounded-full bg-[#59162d] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#781f3d]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copied ? 'Copy Ho Gaya! WhatsApp Pe Bhejo ❤️' : 'Answers Copy Karke Mujhe Bhejo'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSavedAnswers(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#781f3d]/30 bg-white/85 px-4 py-2.5 text-xs font-semibold text-[#59162d] transition hover:bg-white"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Dobara Edit Karo</span>
                  </button>
                </div>

                <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#781f3d]/75">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Save hua: {savedAnswers.submittedAt}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
