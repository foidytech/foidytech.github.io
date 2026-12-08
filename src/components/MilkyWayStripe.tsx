import React from 'react';

export const MilkyWayStripe: React.FC = React.memo(() => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
      style={{
        maskImage: 'radial-gradient(ellipse 95% 85% at 50% 50%, black 50%, transparent 98%)',
        WebkitMaskImage: 'radial-gradient(ellipse 95% 85% at 50% 50%, black 50%, transparent 98%)',
      }}
    >
      <svg
        viewBox="0 0 1440 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover pointer-events-none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mwDarkDiffuse" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity="0" />
            <stop offset="25%" stopColor="#4f46e5" stopOpacity="0.10" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.20" />
            <stop offset="70%" stopColor="#7c3aed" stopOpacity="0.18" />
            <stop offset="88%" stopColor="#6366f1" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="mwDarkStream" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="25%" stopColor="#6366f1" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.26" />
            <stop offset="70%" stopColor="#a78bfa" stopOpacity="0.20" />
            <stop offset="90%" stopColor="#6366f1" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="mwDarkCore" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0" />
            <stop offset="35%" stopColor="#c4b5fd" stopOpacity="0.14" />
            <stop offset="52%" stopColor="#e0e7ff" stopOpacity="0.28" />
            <stop offset="68%" stopColor="#c4b5fd" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#c4b5fd" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g>
          <path
            d="M -80,360 C 320,380 680,240 1020,170 C 1220,130 1380,75 1520,30"
            stroke="url(#mwDarkDiffuse)"
            strokeWidth="190"
            strokeLinecap="round"
            className="blur-[55px] md:blur-[75px]"
          />
          <path
            d="M -80,360 C 320,380 680,240 1020,170 C 1220,130 1380,75 1520,30"
            stroke="url(#mwDarkStream)"
            strokeWidth="80"
            strokeLinecap="round"
            className="blur-[22px] md:blur-[32px]"
          />
          <path
            d="M -50,335 C 360,370 720,215 1060,150 C 1250,110 1390,65 1500,20"
            stroke="url(#mwDarkStream)"
            strokeWidth="45"
            strokeLinecap="round"
            className="blur-[18px] md:blur-[24px] opacity-75"
          />
          <path
            d="M -80,360 C 320,380 680,240 1020,170 C 1220,130 1380,75 1520,30"
            stroke="url(#mwDarkCore)"
            strokeWidth="18"
            strokeLinecap="round"
            className="blur-[8px] md:blur-[12px] opacity-80"
          />
        </g>
      </svg>
    </div>
  );
});

MilkyWayStripe.displayName = 'MilkyWayStripe';
