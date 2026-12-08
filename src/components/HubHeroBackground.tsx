import React, { useId } from 'react';

export const HubHeroBackground: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const skyClipId = `hub-cradle-sky-${uid}`;
  const bloomGradId = `hub-cradle-bloom-${uid}`;
  const rimGradId = `hub-cradle-rim-${uid}`;
  const haloGradId = `hub-cradle-halo-${uid}`;
  const rimBlurId = `hub-cradle-blur-${uid}`;

  const curvePath = 'M -40 16 Q 720 220 1480 16';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-x-0 bottom-0 h-[85%] bg-[radial-gradient(ellipse_58%_62%_at_50%_88%,rgba(99,102,241,0.18)_0%,rgba(124,58,237,0.08)_42%,transparent_76%)]"
      />

      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-[88px] sm:h-[112px] lg:h-[132px]"
      >
        <defs>
          <clipPath id={skyClipId}>
            <path d={`M -40 -20 L 1480 -20 L 1480 16 Q 720 220 -40 16 Z`} />
          </clipPath>

          <radialGradient id={bloomGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.24" />
            <stop offset="28%" stopColor="#6366f1" stopOpacity="0.14" />
            <stop offset="58%" stopColor="#4f46e5" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0" />
            <stop offset="16%" stopColor="#818cf8" stopOpacity="0.18" />
            <stop offset="36%" stopColor="#c4b5fd" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#eef2ff" stopOpacity="0.82" />
            <stop offset="64%" stopColor="#c4b5fd" stopOpacity="0.52" />
            <stop offset="84%" stopColor="#818cf8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={haloGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="22%" stopColor="#818cf8" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#c4b5fd" stopOpacity="0.44" />
            <stop offset="78%" stopColor="#818cf8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>

          <filter id={rimBlurId} x="-4%" y="-50%" width="108%" height="200%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>
        </defs>

        <g clipPath={`url(#${skyClipId})`}>
          <ellipse cx="720" cy="118" rx="560" ry="128" fill={`url(#${bloomGradId})`} />
          <path
            d={curvePath}
            fill="none"
            stroke={`url(#${haloGradId})`}
            strokeWidth="8"
            strokeLinecap="round"
            filter={`url(#${rimBlurId})`}
          />
        </g>

        <path
          d={`${curvePath} L 1480 170 L -40 170 Z`}
          fill="hsl(var(--background))"
        />

        <path
          d={curvePath}
          fill="none"
          stroke={`url(#${rimGradId})`}
          strokeWidth="1.25"
          strokeLinecap="round"
          shapeRendering="geometricPrecision"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
};
