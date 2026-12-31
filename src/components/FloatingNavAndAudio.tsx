import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Music,
  Pause,
  Play,
  Sparkles,
  Heart,
} from 'lucide-react';
import { HIDDEN_NOTES, SongTrack } from '../data/content';

interface FloatingNavAndAudioProps {
  currentTrack: SongTrack;
  isPlaying: boolean;
  onToggleMusic: () => void;
  discoveredIds: string[];
  activeToast: { label: string; message: string } | null;
  onDismissToast: () => void;
}

const NAV_LINKS = [
  { href: '#story', label: 'Our Story' },
  { href: '#letters', label: 'Letters' },
  { href: '#hinglish', label: 'For Kittu' },
  { href: '#memories', label: 'Memories' },
  { href: '#shayari', label: 'Shayari' },
  { href: '#reasons', label: '22 Reasons' },
  { href: '#music', label: 'Music' },
  { href: '#surprises', label: 'Open When' },
  { href: '#countdown', label: '2027' },
  { href: '#promises', label: 'Promises' },
  { href: '#kittu-form', label: 'Tell Me' },
  { href: '#finale', label: 'Finale' },
];

export const FloatingNavAndAudio: React.FC<FloatingNavAndAudioProps> = ({
  currentTrack,
  isPlaying,
  onToggleMusic,
  discoveredIds,
  activeToast,
  onDismissToast,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top sleek luxury floating bar */}
      <header className="fixed top-3 left-0 right-0 z-40 px-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-[#f7b2cb]/20 bg-[#120810]/80 px-3 py-2 shadow-glow backdrop-blur-xl sm:gap-3 sm:px-5">
          <a
            href="#top"
            className="flex min-w-0 items-center gap-1.5 text-xs font-medium tracking-wider text-[#fff6f2] sm:gap-2 sm:text-sm"
          >
            <Heart className="h-4 w-4 shrink-0 fill-[#f28eb3] text-[#f28eb3]" />
            <span className="truncate font-display tracking-wide gold-gradient-text">
              365 More Days
            </span>
          </a>

          {/* Desktop quick section links */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Section navigation">
            {NAV_LINKS.slice(0, 7).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-2.5 py-1 text-xs text-[#fde8ef]/80 transition hover:bg-[#f7b2cb]/15 hover:text-[#fff6f2]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#countdown"
              className="rounded-full px-2.5 py-1 text-xs text-[#f5e2ba]/90 transition hover:bg-[#edd196]/15"
            >
              Countdown
            </a>
            <a
              href="#kittu-form"
              className="rounded-full px-2.5 py-1 text-xs text-[#f7b2cb] transition hover:bg-[#f7b2cb]/15"
            >
              Kittu&apos;s Note
            </a>
          </nav>

          {/* Right controls: Hidden notes counter + music control + drawer button */}
          <div className="flex items-center gap-2">
            <div
              className="hidden items-center gap-1 rounded-full border border-[#edd196]/25 bg-[#edd196]/10 px-2.5 py-1 text-[11px] text-[#f5e2ba] sm:flex"
              title="Tap secret starlight sparks around the page to uncover hidden notes"
            >
              <Sparkles className="h-3 w-3" />
              <span>
                {discoveredIds.length}/{HIDDEN_NOTES.length} Notes
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              className="flex items-center gap-2 rounded-full border border-[#f7b2cb]/35 bg-gradient-to-r from-[#59162d]/85 to-[#3a0d1d]/85 px-3 py-1.5 text-xs font-medium text-[#fff6f2] transition hover:border-[#edd196]/60 hover:shadow-gold"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 text-[#f5e2ba]" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-[#f7b2cb] text-[#f7b2cb]" />
              )}
              <span className="max-w-[96px] truncate sm:max-w-[130px]">
                {isPlaying ? currentTrack.title : 'Play Music'}
              </span>
              <Music className={`h-3.5 w-3.5 ${isPlaying ? 'animate-pulse text-[#edd196]' : 'text-[#f7b2cb]/80'}`} />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Open chapters menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f7b2cb]/25 bg-[#200d1b]/80 text-[#fde8ef] transition hover:border-[#f7b2cb]/55"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Full chapters dropdown drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="mx-auto mt-2 max-w-6xl rounded-3xl border border-[#f7b2cb]/25 bg-[#140911]/95 p-4 shadow-glow backdrop-blur-2xl"
            >
              <div className="mb-2 flex items-center justify-between px-2">
                <p className="font-script text-lg text-[#f7b2cb]">
                  Chapters of Us — Payal &amp; Goutam
                </p>
                <span className="text-xs text-[#f5e2ba]/80">
                  {discoveredIds.length}/{HIDDEN_NOTES.length} hidden notes found
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl border border-[#f7b2cb]/10 bg-[#220e1b]/65 px-3 py-2 text-xs font-medium text-[#fde8ef] transition hover:border-[#edd196]/40 hover:bg-[#3a0d1d]/70"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hidden Romantic Message Floating Toast */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xs rounded-2xl border border-[#edd196]/45 bg-[#1c0c18]/95 p-4 shadow-gold backdrop-blur-xl sm:left-auto sm:right-6 sm:bottom-5 sm:mx-0"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#edd196]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeToast.label}
                </p>
                <p className="mt-1.5 font-serif-editorial text-lg italic text-[#fff6f2]">
                  “{activeToast.message}”
                </p>
              </div>
              <button
                type="button"
                onClick={onDismissToast}
                aria-label="Close secret note"
                className="rounded-full p-1 text-[#fde8ef]/60 hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
