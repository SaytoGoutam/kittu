import React, { useMemo } from 'react';

interface StarPoint {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
}

interface PetalPoint {
  id: number;
  left: string;
  delay: string;
  duration: string;
  size: number;
  drift: string;
}

export const AmbientBackdrop: React.FC = () => {
  const stars = useMemo<StarPoint[]>(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${((i * 29 + 11) % 97) + 1}%`,
        top: `${((i * 19 + 7) % 92) + 2}%`,
        size: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5,
        delay: `${(i % 7) * 0.65}s`,
        duration: `${3.2 + (i % 4) * 1.1}s`,
      })),
    []
  );

  const petals = useMemo<PetalPoint[]>(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${((i * 17 + 5) % 94) + 3}%`,
        delay: `${(i % 6) * 1.8}s`,
        duration: `${14 + (i % 5) * 3}s`,
        size: 10 + (i % 3) * 4,
        drift: `${i % 2 === 0 ? 28 : -28}px`,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Moonlight & romantic burgundy nebula */}
      <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#f7b2cb]/10 blur-[130px]" />
      <div className="absolute top-[35%] -left-24 h-[360px] w-[360px] rounded-full bg-[#781f3d]/20 blur-[140px]" />
      <div className="absolute bottom-[10%] -right-24 h-[380px] w-[380px] rounded-full bg-[#e2bb6e]/10 blur-[140px]" />

      {/* Subtle twinkling stars */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full bg-[#fff5e1] animate-pulseSoft"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
            boxShadow: star.size >= 3 ? '0 0 10px rgba(245, 226, 186, 0.85)' : undefined,
          }}
        />
      ))}

      {/* Slow-motion subtle rose petals */}
      <style>{`
        @keyframes petalFall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
            opacity: 0;
          }
          12% {
            opacity: 0.45;
          }
          85% {
            opacity: 0.35;
          }
          100% {
            transform: translate3d(var(--petal-drift, 24px), 108vh, 0) rotate(240deg);
            opacity: 0;
          }
        }
      `}</style>
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="absolute -top-6 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[15%] rounded-bl-[15%] bg-gradient-to-br from-[#f7b2cb]/45 to-[#781f3d]/35 blur-[0.3px]"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 0.72)}px`,
            animation: `petalFall ${petal.duration} linear ${petal.delay} infinite`,
            ['--petal-drift' as string]: petal.drift,
          }}
        />
      ))}
    </div>
  );
};
