import React, { useId } from 'react';

export const AppHeroBackground: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const primaryGlowId = `app-hero-primary-${uid}`;
  const secondaryGlowId = `app-hero-secondary-${uid}`;
  const bottomRimId = `app-hero-rim-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        <defs>
          <radialGradient id={primaryGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.20" />
            <stop offset="30%" stopColor="#6366f1" stopOpacity="0.11" />
            <stop offset="62%" stopColor="#4f46e5" stopOpacity="0.035" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={secondaryGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.11" />
            <stop offset="42%" stopColor="#6366f1" stopOpacity="0.045" />
            <stop offset="78%" stopColor="#4f46e5" stopOpacity="0.01" />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="260" cy="155" rx="460" ry="215" fill={`url(#${primaryGlowId})`} />
        <ellipse cx="1060" cy="70" rx="480" ry="200" fill={`url(#${secondaryGlowId})`} />
      </svg>

      <svg
        viewBox="0 0 1440 2"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-px"
      >
        <defs>
          <linearGradient id={bottomRimId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="16%" stopColor="#a5b4fc" stopOpacity="0.28" />
            <stop offset="32%" stopColor="#e0e7ff" stopOpacity="0.38" />
            <stop offset="64%" stopColor="#818cf8" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1440" height="2" fill={`url(#${bottomRimId})`} />
      </svg>
    </div>
  );
};
