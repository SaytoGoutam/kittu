import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, PartyPopper } from 'lucide-react';
import { HiddenNoteSpark } from './HiddenNoteSpark';

interface CountdownSectionProps {
  audioEnabledByUser: boolean;
  onPlayCelebrationChime: () => void;
  discoveredIds: string[];
  onDiscoverNote: (id: string, message: string, label: string) => void;
}

// Target: January 1, 2027, 00:00:00 IST (+05:30)
const TARGET_2027_IST_MS = Date.parse('2027-01-01T00:00:00+05:30');

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isMidnightReached: boolean;
}

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_2027_IST_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isMidnightReached: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isMidnightReached: false };
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  kind: 'spark' | 'confetti';
  rotation: number;
  vr: number;
}

const FireworksCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const particles: Particle[] = [];
    const palette = ['#f5e2ba', '#edd196', '#f7b2cb', '#f28eb3', '#fffaf5', '#d94877'];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const launchBurst = () => {
      const cx = (0.15 + Math.random() * 0.7) * canvas.width;
      const cy = (0.15 + Math.random() * 0.45) * canvas.height;
      const count = 44;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.18;
        const speed = 1.6 + Math.random() * 3.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: palette[Math.floor(Math.random() * palette.length)],
          size: 2 + Math.random() * 2.5,
          kind: i % 4 === 0 ? 'confetti' : 'spark',
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.18,
        });
      }
    };

    launchBurst();
    const burstInterval = window.setInterval(launchBurst, 1150);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.kind === 'confetti' ? 0.045 : 0.032;
        p.vx *= 0.985;
        p.alpha -= p.kind === 'confetti' ? 0.008 : 0.014;
        p.rotation += p.vr;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        if (p.kind === 'confetti') {
          ctx.fillRect(-p.size * 1.4, -p.size * 0.6, p.size * 2.8, p.size * 1.2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.clearInterval(burstInterval);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  );
};

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  audioEnabledByUser,
  onPlayCelebrationChime,
  discoveredIds,
  onDiscoverNote,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());
  const [previewCelebration, setPreviewCelebration] = useState(false);
  const chimePlayedRef = useRef(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const celebrating = timeLeft.isMidnightReached || previewCelebration;

  useEffect(() => {
    if (celebrating && audioEnabledByUser && !chimePlayedRef.current) {
      chimePlayedRef.current = true;
      onPlayCelebrationChime();
    }
  }, [celebrating, audioEnabledByUser, onPlayCelebrationChime]);

  const timeUnits = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="luxury-glass relative overflow-hidden rounded-[2.25rem] border border-[#edd196]/35 px-5 py-12 text-center shadow-gold sm:px-10 sm:py-16">
        <FireworksCanvas active={celebrating} />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#edd196]/40 bg-[#2a0f1f]/80 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-[#f5e2ba]">
            {celebrating ? (
              <PartyPopper className="h-3.5 w-3.5 text-[#edd196]" />
            ) : (
              <Clock className="h-3.5 w-3.5 text-[#edd196]" />
            )}
            {celebrating ? 'Midnight IST · January 1, 2027' : 'The Final Hours of 2026 · IST (Asia/Kolkata)'}
          </span>

          {!celebrating ? (
            <>
              <h2 className="mt-4 font-display text-3xl font-semibold text-[#fffaf5] sm:text-5xl">
                One Last Moment of <span className="gold-gradient-text italic">2026...</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[#fde8ef]/80 sm:text-base">
                1 January 2027, 00:00:00 IST ka intezaar har dhadkan ke saath—jab humare aane wale
                365 din saath shuru honge.
              </p>

              <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
                {timeUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-3xl border border-[#edd196]/30 bg-[#150811]/85 px-4 py-6 shadow-glow backdrop-blur-md"
                  >
                    <div className="font-display text-4xl font-bold tracking-tight gold-gradient-text sm:text-6xl">
                      {unit.value}
                    </div>
                    <div className="mt-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#fde8ef]/70">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    chimePlayedRef.current = false;
                    setPreviewCelebration(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#edd196]/55 bg-gradient-to-r from-[#6c1b37] to-[#b57f3d] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-gold transition hover:brightness-110"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Midnight 2027 Celebration Preview Dekho ✨</span>
                </button>

                <HiddenNoteSpark
                  noteId="hn-4"
                  discoveredIds={discoveredIds}
                  onDiscover={onDiscoverNote}
                />
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-3xl"
            >
              <h2
                className="mt-5 font-display text-4xl font-bold tracking-wide gold-gradient-text sm:text-6xl md:text-7xl"
                style={{ textShadow: '0 0 40px rgba(237, 209, 150, 0.4)' }}
              >
                HAPPY NEW YEAR 2027
              </h2>

              <p className="mt-3 font-script text-3xl text-[#f7b2cb] sm:text-4xl">
                HELLO 2027! ❤️
              </p>

              <div className="mx-auto mt-7 space-y-4 rounded-3xl border border-[#edd196]/30 bg-[#140811]/75 p-6 font-serif-editorial text-xl italic leading-relaxed text-[#fff5e1] backdrop-blur-md sm:p-8 sm:text-2xl">
                <p>
                  Ek aur naya saal, ek aur nayi kahani, aur 365 aur mauke tumse pyaar karne ke,
                  tumhara saath dene ke, tumhein hasane ke aur saath mein khoobsurat yaadein
                  banane ke.
                </p>
                <p>Mujhe koi perfect saal nahi chahiye.</p>
                <p className="font-semibold text-[#fbd0e0]">
                  Mujhe bas woh saal chahiye jismein meri Payal mere saath ho. ❤️
                </p>
              </div>

              {!timeLeft.isMidnightReached && (
                <button
                  type="button"
                  onClick={() => setPreviewCelebration(false)}
                  className="mt-7 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-medium text-[#fde8ef] transition hover:bg-white/20"
                >
                  Wapas Live IST Countdown Par Jaao
                </button>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
