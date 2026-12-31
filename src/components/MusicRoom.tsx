import React from 'react';
import { motion } from 'framer-motion';
import {
  Music,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Disc3,
  Radio,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { DEFAULT_PIANO_FALLBACK, SongTrack } from '../data/content';
import { AudioSourceKind } from '../audio/romanticAudioEngine';

interface MusicRoomProps {
  tracks: SongTrack[];
  activeIndex: number;
  isPlaying: boolean;
  sourceKind: AudioSourceKind;
  elapsed: number;
  duration: number;
  visualizerBars: number[];
  previewStatus: string | null;
  onSelectTrack: (index: number) => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (seconds: number) => void;
  onLoadOfficialPreview: (track: SongTrack) => void;
}

function formatTime(secs: number): string {
  const clean = Math.max(0, Math.floor(secs));
  const m = Math.floor(clean / 60);
  const s = clean % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const MusicRoom: React.FC<MusicRoomProps> = ({
  tracks,
  activeIndex,
  isPlaying,
  sourceKind,
  elapsed,
  duration,
  visualizerBars,
  previewStatus,
  onSelectTrack,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onLoadOfficialPreview,
}) => {
  const activeTrack = tracks[activeIndex] ?? DEFAULT_PIANO_FALLBACK;
  const progressPct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0;

  const hasSearchQuery = Boolean(activeTrack.searchQuery.trim());
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${activeTrack.title} ${activeTrack.artist}`
  )}`;

  const spotifySearchUrl = `https://open.spotify.com/search/${encodeURIComponent(
    `${activeTrack.title} ${activeTrack.artist}`
  )}`;

  return (
    <section
      id="music"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mb-12 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#edd196]/35 bg-[#240d1b]/75 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#f5e2ba]">
          <Music className="h-3.5 w-3.5" />
          Our Romantic Music Room
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
          Every Song Reminds Me of{' '}
          <span className="gold-gradient-text italic">You</span> 🎧
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#fde8ef]/75 sm:text-base">
          Tumhare bheje hue khaas gaane—jab dil chahe Play dabao aur humari playlist suno, Kittu.
        </p>
      </div>

      <div className="luxury-glass grid gap-8 overflow-hidden rounded-[2rem] border border-[#f7b2cb]/25 p-5 sm:p-8 lg:grid-cols-12">
        {/* Left Player Stage */}
        <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
          {/* Album Artwork + Rotating Vinyl */}
          <div className="relative flex flex-col items-center rounded-3xl border border-white/10 bg-[#120710]/90 p-4 text-center sm:p-6">
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  isPlaying
                    ? { repeat: Infinity, duration: 12, ease: 'linear' }
                    : { duration: 0.4 }
                }
                className={`relative flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br ${activeTrack.albumGradient} p-2 shadow-gold ring-2 ring-[#edd196]/35 sm:h-52 sm:w-52`}
              >
                {/* Vinyl grooves */}
                <div className="absolute inset-3 rounded-full border border-white/15" />
                <div className="absolute inset-7 rounded-full border border-white/10" />
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#edd196]/50 bg-[#0d050b] text-center shadow-inner">
                  <Disc3 className="h-6 w-6 text-[#f7b2cb]" />
                  <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-widest text-[#f5e2ba]">
                    Gp ❤️
                  </span>
                </div>
              </motion.div>
            </div>

            <div className="mt-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f7b2cb]/25 bg-[#f7b2cb]/10 px-3 py-0.5 text-[11px] font-medium text-[#fbd0e0]">
                <Radio className="h-3 w-3" />
                {isPlaying
                  ? sourceKind === 'local'
                    ? 'Asli Gaana Baj Raha Hai ♪'
                    : sourceKind === 'preview'
                      ? 'Asli Gaane Ka 30s Preview Baj Raha Hai'
                      : 'Soft Romantic Piano Baj Raha Hai'
                  : 'Paused · Sunne Ke Liye Play Dabao'}
              </span>

              <h3 className="mt-3 font-display text-2xl font-semibold text-[#fffaf5] sm:text-3xl">
                {activeTrack.title}
              </h3>
              <p className="text-sm text-[#f5e2ba]/85">{activeTrack.artist}</p>
              <p className="mx-auto mt-2.5 max-w-md font-serif-editorial text-base italic text-[#fde8ef]/80">
                “{activeTrack.note}”
              </p>
            </div>

            {/* Live Web Audio Visualizer Bars */}
            <div
              className="mt-5 flex h-12 w-full max-w-sm items-end justify-center gap-1 px-1 sm:gap-1.5 sm:px-2"
              aria-hidden="true"
            >
              {visualizerBars.map((height, i) => (
                <div
                  key={i}
                  className="w-2 rounded-full bg-gradient-to-t from-[#8e2247] via-[#f28eb3] to-[#edd196] transition-all duration-100"
                  style={{
                    height: `${Math.max(12, Math.round(height * 100))}%`,
                    opacity: isPlaying ? 0.95 : 0.35,
                  }}
                />
              ))}
            </div>

            {/* Real Seekable Progress Bar */}
            <div className="mt-5 w-full max-w-md">
              <input
                type="range"
                min={0}
                max={Math.max(1, Math.round(duration))}
                value={Math.min(Math.round(elapsed), Math.round(duration))}
                onChange={(e) => onSeek(Number(e.target.value))}
                aria-label="Seek song position"
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#f28eb3]"
              />
              <div className="mt-1.5 flex justify-between text-[11px] text-[#fde8ef]/65">
                <span>{formatTime(elapsed)}</span>
                <span>{progressPct.toFixed(0)}%</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Transport Controls */}
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous track"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#fde8ef] transition hover:border-[#f7b2cb]/55 hover:bg-[#3a0d1d]"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause music' : 'Play music'}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#9e2751] to-[#d4975a] text-white shadow-gold transition hover:scale-105"
              >
                {isPlaying ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next track"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#fde8ef] transition hover:border-[#f7b2cb]/55 hover:bg-[#3a0d1d]"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            {/* Official Song Preview + Streaming Actions (only when track is not a local file) */}
            {hasSearchQuery && !activeTrack.audioSrc && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => onLoadOfficialPreview(activeTrack)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#edd196]/45 bg-[#edd196]/15 px-4 py-1.5 text-xs font-medium text-[#fff5e1] transition hover:bg-[#edd196]/25"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#edd196]" />
                  <span>Asli Gaane Ka Preview Suno</span>
                </button>

                <a
                  href={spotifySearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#fde8ef]/80 transition hover:border-[#f7b2cb]/45 hover:text-white"
                >
                  <span>Spotify</span>
                  <ExternalLink className="h-3 w-3" />
                </a>

                <a
                  href={youtubeSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#fde8ef]/80 transition hover:border-[#f7b2cb]/45 hover:text-white"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}

            {previewStatus && (
              <p className="mt-2.5 text-xs text-[#fbd0e0]/85">{previewStatus}</p>
            )}
          </div>
        </div>

        {/* Right Playlist Queue */}
        <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
          <div className="mb-3 flex items-center justify-between px-1">
            <h3 className="font-display text-xl font-semibold text-[#fffaf5]">
              Humari Special Playlist ({tracks.length} Songs)
            </h3>
            <span className="text-xs text-[#f5e2ba]/80">
              {tracks.length > 0 ? 'Koi bhi gaana chuno' : 'Naye gaano ke liye ready ♪'}
            </span>
          </div>

          {tracks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#edd196]/40 bg-[#170913]/80 p-7 text-center">
              <Music className="mx-auto h-9 w-9 text-[#f7b2cb]" />
              <h4 className="mt-3 font-display text-xl font-semibold text-[#fffaf5]">
                Purane Gaane Hata Diye Hain ❤️
              </h4>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#fde8ef]/80">
                Ab yahan sirf tumhari pasand ke gaane lagayenge! Bas jo-jo gaane add karne hain
                unke naam (ya audio files) bhej do, woh sab yahan turant aa jaayenge.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
            {tracks.map((track, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(idx)}
                  className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-3.5 text-left transition-all ${
                    selected
                      ? 'border-[#edd196]/55 bg-gradient-to-r from-[#59162d]/85 to-[#2a0e1e]/85 shadow-glow'
                      : 'border-white/10 bg-[#170913]/70 hover:border-[#f7b2cb]/35 hover:bg-[#230d1c]/80'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${track.albumGradient} text-xs font-bold text-white ring-1 ring-white/20`}
                    >
                      {selected && isPlaying ? (
                        <Music className="h-4 w-4 animate-bounce text-[#edd196]" />
                      ) : (
                        <span>0{idx + 1}</span>
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display text-base font-semibold text-[#fffaf5]">
                          {track.title}
                        </p>
                        {track.isBeautyQuoteTrack && (
                          <span className="rounded-full bg-[#edd196]/20 px-2 py-0.5 text-[10px] font-semibold text-[#f5e2ba]">
                            Beauty Quote Special ✨
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#fde8ef]/70">{track.artist}</p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-medium ${
                      selected
                        ? 'bg-[#edd196] text-[#2a0d1b]'
                        : 'bg-white/5 text-[#fde8ef]/70'
                    }`}
                  >
                    {selected && isPlaying ? 'Baj Raha Hai' : 'Suno ♪'}
                  </span>
                </button>
              );
            })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
