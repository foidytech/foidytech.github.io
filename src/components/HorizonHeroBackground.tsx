import React, { useEffect, useId, useRef, useState } from 'react';

interface MeteorConfig {
  top: string;
  left: string;
  width: number;
  duration: string;
  delay: string;
  angle: number;
}

const METEORS: MeteorConfig[] = [
  { top: '6%', left: '8%', width: 115, duration: '4.8s', delay: '-1.2s', angle: 34 },
  { top: '12%', left: '24%', width: 85, duration: '5.6s', delay: '-3.4s', angle: 34 },
  { top: '4%', left: '58%', width: 130, duration: '6.2s', delay: '-0.8s', angle: 34 },
  { top: '18%', left: '72%', width: 95, duration: '5.1s', delay: '-4.1s', angle: 34 },
  { top: '24%', left: '12%', width: 80, duration: '6.8s', delay: '-2.7s', angle: 34 },
  { top: '8%', left: '40%', width: 105, duration: '7.4s', delay: '-5.0s', angle: 34 },
  { top: '20%', left: '82%', width: 110, duration: '5.9s', delay: '-1.9s', angle: 34 },
  { top: '28%', left: '66%', width: 75, duration: '6.5s', delay: '-3.8s', angle: 34 },
];

const STARS = [
  { top: '10%', left: '15%', size: 2, delay: '0s' },
  { top: '16%', left: '34%', size: 1.5, delay: '1.3s' },
  { top: '9%', left: '62%', size: 2, delay: '0.6s' },
  { top: '21%', left: '78%', size: 1.5, delay: '2.1s' },
  { top: '28%', left: '22%', size: 1.5, delay: '1.7s' },
  { top: '34%', left: '86%', size: 2, delay: '0.9s' },
  { top: '14%', left: '88%', size: 1.5, delay: '2.6s' },
  { top: '42%', left: '11%', size: 1.5, delay: '1.1s' },
  { top: '39%', left: '73%', size: 1.5, delay: '2.9s' },
  { top: '24%', left: '48%', size: 1.5, delay: '0.4s' },
  { top: '48%', left: '27%', size: 1.5, delay: '1.9s' },
  { top: '46%', left: '62%', size: 2, delay: '2.4s' },
];

export const HorizonHeroBackground: React.FC = React.memo(() => {
  const uid = useId().replace(/:/g, '');
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const rimGradId = `horizon-rim-${uid}`;
  const haloGradId = `horizon-halo-${uid}`;
  const bloomGradId = `horizon-bloom-${uid}`;
  const rimBlurId = `horizon-rim-blur-${uid}`;
  const skyClipId = `horizon-sky-clip-${uid}`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let inView = true;
    const syncPaused = () => {
      setPaused(!inView || document.hidden);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        syncPaused();
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    document.addEventListener('visibilitychange', syncPaused);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPaused);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden${paused ? ' horizon-paused' : ''}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className="horizon-star"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {METEORS.map((meteor, idx) => (
          <div
            key={idx}
            className="absolute"
            style={{
              top: meteor.top,
              left: meteor.left,
              transform: `rotate(${meteor.angle}deg)`,
            }}
          >
            <span
              className="horizon-meteor"
              style={{
                width: `${meteor.width}px`,
                animationDuration: meteor.duration,
                animationDelay: meteor.delay,
              }}
            />
          </div>
        ))}
      </div>

      <svg
        viewBox="0 0 1440 380"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-[250px] sm:h-[310px] lg:h-[360px] transform-gpu"
      >
        <defs>
          <clipPath id={skyClipId}>
            <path d="M -60 -20 L 1500 -20 L 1500 326 Q 720 124 -60 326 Z" />
          </clipPath>

          <radialGradient id={bloomGradId} cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-bloom-a0)" />
            <stop offset="18%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-bloom-a1)" />
            <stop offset="38%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-bloom-a2)" />
            <stop offset="60%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-bloom-a3)" />
            <stop offset="80%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-bloom-a4)" />
            <stop offset="100%" stopColor="var(--horizon-glow-color)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--horizon-rim-color)" stopOpacity="0" />
            <stop offset="16%" stopColor="var(--horizon-rim-color)" stopOpacity="var(--horizon-rim-edge)" />
            <stop offset="35%" stopColor="var(--horizon-rim-color)" stopOpacity="var(--horizon-rim-mid)" />
            <stop offset="50%" stopColor="var(--horizon-rim-color)" stopOpacity="var(--horizon-rim-peak)" />
            <stop offset="65%" stopColor="var(--horizon-rim-color)" stopOpacity="var(--horizon-rim-mid)" />
            <stop offset="84%" stopColor="var(--horizon-rim-color)" stopOpacity="var(--horizon-rim-edge)" />
            <stop offset="100%" stopColor="var(--horizon-rim-color)" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={haloGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--horizon-glow-color)" stopOpacity="0" />
            <stop offset="22%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-halo-edge)" />
            <stop offset="50%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-halo-peak)" />
            <stop offset="78%" stopColor="var(--horizon-glow-color)" stopOpacity="var(--horizon-halo-edge)" />
            <stop offset="100%" stopColor="var(--horizon-glow-color)" stopOpacity="0" />
          </linearGradient>

          <filter id={rimBlurId} x="-4%" y="-40%" width="108%" height="180%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <g clipPath={`url(#${skyClipId})`}>
          <ellipse cx="720" cy="225" rx="640" ry="205" fill={`url(#${bloomGradId})`} />
          <path
            d="M -60 326 Q 720 124 1500 326"
            fill="none"
            stroke={`url(#${haloGradId})`}
            strokeWidth="7"
            strokeLinecap="round"
            filter={`url(#${rimBlurId})`}
          />
        </g>

        <path
          d="M -60 326 Q 720 124 1500 326"
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.35"
          strokeLinecap="round"
          shapeRendering="geometricPrecision"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
});

HorizonHeroBackground.displayName = 'HorizonHeroBackground';
