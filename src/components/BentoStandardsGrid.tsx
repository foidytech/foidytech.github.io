import React, { useId, useState } from 'react';
import { getAssetUrl } from '../utils/assets';
import { useLanguage } from '../context/LanguageContext';
import {
  Check,
  Cpu,
  Globe,
  Layers,
  Moon,
  Palette,
  Play,
  ShieldCheck,
  Sliders,
  Sun,
  Zap,
} from 'lucide-react';

interface BentoCardProps {
  className?: string;
  children: React.ReactNode;
}

const BentoCard: React.FC<BentoCardProps> = ({ className = '', children }) => (
  <div
    className={`bento-card group relative overflow-hidden rounded-2xl border border-white/[0.08] hover:border-white/[0.15] p-6 sm:p-7 flex flex-col justify-between transition-surface ${className}`}
  >
    <div aria-hidden="true" className="bento-card-rim" />
    {children}
  </div>
);

const IconWell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-10 h-10 rounded-xl border border-white/[0.1] bg-[linear-gradient(180deg,hsl(0_0%_16.5%)_0%,hsl(0_0%_11%)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-center shrink-0 text-foreground/85 group-hover:text-foreground group-hover:border-white/[0.16] transition-surface">
    {children}
  </div>
);

const CheckBadge: React.FC = () => (
  <span
    aria-hidden="true"
    className="w-4 h-4 rounded-full border border-white/[0.16] bg-white/[0.06] flex items-center justify-center shrink-0 text-foreground/90"
  >
    <Check className="w-2.5 h-2.5 stroke-[2.5]" />
  </span>
);

const WindowsGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M1.5 2.75 7.25 1.9v5.45H1.5V2.75Zm6.65-.98L14.5.85v6.5H8.15V1.77ZM1.5 8.65h5.75v5.45L1.5 13.25V8.65Zm6.65 0H14.5v6.5l-6.35-.92V8.65Z" />
  </svg>
);

const EcosystemEmblemVisual: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const orbitGradId = `bento-orbit-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="hidden sm:flex relative w-[166px] h-[126px] shrink-0 items-center justify-center select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 200 150"
        fill="none"
        className="absolute inset-0 w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id={orbitGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.03" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <ellipse
          cx="100"
          cy="78"
          rx="74"
          ry="40"
          transform="rotate(-14 100 78)"
          stroke={`url(#${orbitGradId})`}
          strokeWidth="1"
        />
      </svg>

      <div className="absolute w-[88px] h-[88px] rounded-[21px] border border-white/[0.1] bg-[linear-gradient(145deg,hsl(0_0%_15%)_0%,hsl(0_0%_10.5%)_100%)] shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] translate-x-6 translate-y-3.5 rotate-[17deg] group-hover:translate-x-7 group-hover:translate-y-4 group-hover:rotate-[20deg]" />

      <div className="relative z-10 w-[94px] h-[94px] rounded-[23px] border border-white/[0.2] bg-[linear-gradient(145deg,hsl(0_0%_20.5%)_0%,hsl(0_0%_13%)_56%,hsl(0_0%_10.5%)_100%)] shadow-[0_6px_16px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.28)] flex items-center justify-center p-4 -translate-x-2 -translate-y-1 -rotate-[11deg] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-hover:-rotate-[8deg]">
        <div className="absolute inset-0 rounded-[22px] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.14),transparent_62%)]" />
        <img
          src={getAssetUrl('assets/logo.png')}
          alt=""
          width={48}
          height={36}
          decoding="async"
          draggable={false}
          className="relative z-10 w-12 h-12 object-contain"
        />
      </div>
    </div>
  );
};

const PerformanceGaugeVisual: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const arcGradId = `bento-gauge-arc-${uid}`;
  const needleGradId = `bento-gauge-needle-${uid}`;
  const majorTicks = [-115, -92, -69, -46, -23, 0, 23, 46, 69, 92, 115];

  return (
    <div
      aria-hidden="true"
      className="shrink-0 w-[124px] sm:w-[136px] h-[96px] flex items-center justify-center select-none pointer-events-none"
    >
      <svg viewBox="0 0 160 112" fill="none" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id={arcGradId} x1="32" y1="88" x2="132" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.58" />
            <stop offset="82%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="100%" stopColor="hsl(152 46% 56%)" stopOpacity="1" />
          </linearGradient>
          <linearGradient id={needleGradId} x1="80" y1="76" x2="80" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        <path
          d="M 27.4 92.5 A 58 58 0 1 1 132.6 92.5"
          stroke="#ffffff"
          strokeOpacity="0.06"
          strokeWidth="1"
          strokeLinecap="round"
        />

        <path
          d="M 34.7 89.1 A 50 50 0 1 1 125.3 89.1"
          stroke="#ffffff"
          strokeOpacity="0.1"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        <path
          d="M 34.7 89.1 A 50 50 0 1 1 128.9 57.6"
          stroke={`url(#${arcGradId})`}
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {majorTicks.map((deg, idx) => {
          const isActive = deg <= 78;
          const isMajor = idx % 2 === 0;
          return (
            <line
              key={deg}
              x1="80"
              y1="26"
              x2="80"
              y2={isMajor ? '32.5' : '30'}
              stroke={deg >= 69 && isActive ? 'hsl(152 46% 58%)' : '#ffffff'}
              strokeOpacity={isActive ? (isMajor ? '0.68' : '0.38') : '0.16'}
              strokeWidth={isMajor ? '1.35' : '1'}
              strokeLinecap="round"
              transform={`rotate(${deg} 80 68)`}
            />
          );
        })}

        <g transform="rotate(78 80 68)">
          <path
            d="M 78.2 74 L 79.3 28.5 C 79.4 27.2 80.6 27.2 80.7 28.5 L 81.8 74 Z"
            fill={`url(#${needleGradId})`}
          />
        </g>

        <circle cx="80" cy="68" r="7.5" fill="hsl(0 0% 10.5%)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.25" />
        <circle cx="80" cy="68" r="2.75" fill="#ffffff" fillOpacity="0.92" />

        <circle cx="128.9" cy="57.6" r="2.4" fill="hsl(152 50% 60%)" />
      </svg>
    </div>
  );
};

const SecurityShieldVisual: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const shieldFillId = `bento-shield-fill-${uid}`;
  const shieldRimId = `bento-shield-rim-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="shrink-0 w-[86px] sm:w-[96px] h-[104px] flex items-center justify-center select-none pointer-events-none"
    >
      <svg viewBox="0 0 112 124" fill="none" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id={shieldFillId} x1="56" y1="12" x2="56" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#303030" stopOpacity="0.96" />
            <stop offset="48%" stopColor="#1b1b1b" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#131313" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id={shieldRimId} x1="56" y1="10" x2="56" y2="114" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
            <stop offset="42%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        <path
          d="M 56 12 L 94 26.5 V 58.5 C 94 84 77.5 103.5 56 112.5 C 34.5 103.5 18 84 18 58.5 V 26.5 L 56 12 Z"
          fill={`url(#${shieldFillId})`}
          stroke={`url(#${shieldRimId})`}
          strokeWidth="1.5"
        />

        <path
          d="M 56 19.5 L 87 31.3 V 58 C 87 79.4 73.5 96 56 104 C 38.5 96 25 79.4 25 58 V 31.3 L 56 19.5 Z"
          stroke="#ffffff"
          strokeOpacity="0.09"
          strokeWidth="1"
        />

        <path
          d="M 56 13.5 L 92.5 27.5 V 46 C 74 42 48 48 19.5 60 V 27.5 L 56 13.5 Z"
          fill="#ffffff"
          fillOpacity="0.045"
        />

        <path
          d="M 41 61.5 L 51.5 72 L 72.5 49"
          stroke="#ffffff"
          strokeOpacity="0.94"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

interface QuickLaunchApp {
  id: 'autoclicker' | 'aligna' | 'search';
  shortName: string;
  fullName: string;
  icon: string;
  hintRu: string;
  hintEn: string;
}

const QUICK_LAUNCH_APPS: QuickLaunchApp[] = [
  {
    id: 'autoclicker',
    shortName: 'AutoClicker',
    fullName: 'Foidy AutoClicker',
    icon: 'assets/icons/autoclicker.webp',
    hintRu: 'Готово к работе',
    hintEn: 'Ready to use',
  },
  {
    id: 'aligna',
    shortName: 'Aligna',
    fullName: 'Foidy Aligna',
    icon: 'assets/icons/aligna.webp',
    hintRu: 'Без регистрации',
    hintEn: 'No sign-in needed',
  },
  {
    id: 'search',
    shortName: 'Search',
    fullName: 'Foidy Search',
    icon: 'assets/icons/search.webp',
    hintRu: 'Запуск в 1 клик',
    hintEn: '1-click launch',
  },
];

interface ThemeCardsVisualProps {
  activeTheme: 'dark' | 'light';
}

const ThemeCardsVisual: React.FC<ThemeCardsVisualProps> = ({ activeTheme }) => {
  const isDark = activeTheme === 'dark';

  return (
    <div
      aria-hidden="true"
      className="relative shrink-0 w-[112px] h-[94px] flex items-center justify-center select-none pointer-events-none"
    >
      <div
        className={`absolute w-[52px] h-[66px] rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark
            ? 'z-10 translate-x-[19px] -translate-y-1.5 rotate-[11deg] scale-[0.92] opacity-82 border-white/40 bg-[linear-gradient(160deg,#ececec_0%,#cfcfcf_100%)] shadow-[0_6px_14px_rgba(0,0,0,0.28)]'
            : 'z-20 translate-x-[15px] translate-y-0.5 rotate-[8deg] scale-100 opacity-100 border-white/85 bg-[linear-gradient(160deg,#f7f7f7_0%,#dcdcdc_100%)] shadow-[0_8px_18px_rgba(0,0,0,0.34)]'
        }`}
      >
        <Sun className="w-5 h-5 text-neutral-800 stroke-[2]" />
        <div className="w-6 h-1 rounded-full bg-neutral-900/20" />
      </div>

      <div
        className={`absolute w-[52px] h-[66px] rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDark
            ? 'z-20 -translate-x-[15px] translate-y-0.5 -rotate-[8deg] scale-100 opacity-100 border-white/[0.24] bg-[linear-gradient(155deg,hsl(0_0%_18%)_0%,hsl(0_0%_9.5%)_100%)] shadow-[0_8px_18px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.22)]'
            : 'z-10 -translate-x-[22px] -translate-y-1.5 -rotate-[12deg] scale-[0.92] opacity-82 border-white/[0.15] bg-[linear-gradient(155deg,hsl(0_0%_16%)_0%,hsl(0_0%_9%)_100%)] shadow-[0_6px_14px_rgba(0,0,0,0.3)]'
        }`}
      >
        <Moon className="w-5 h-5 text-foreground/95 fill-foreground/90 stroke-[1.75]" />
        <div className="w-6 h-1 rounded-full bg-white/15" />
      </div>
    </div>
  );
};

export const BentoStandardsGrid: React.FC = React.memo(() => {
  const { lang, t } = useLanguage();
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>('dark');
  const [activeAppIdx, setActiveAppIdx] = useState<number>(0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
      <BentoCard className="md:col-span-12 lg:col-span-7">
        <div className="relative z-10 space-y-5">
          <div className="flex items-center">
            <IconWell>
              <Layers className="w-[18px] h-[18px]" />
            </IconWell>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1 min-w-0 space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-1.5">
                  {t('home.bento1_title')}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-md">
                  {t('home.bento1_desc')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                <div className="inline-flex items-center gap-1.5 text-foreground/80">
                  <CheckBadge />
                  <span>{t('home.bento1_check_desktop')}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-foreground/80">
                  <CheckBadge />
                  <span>{t('home.bento1_check_web')}</span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-foreground/80">
                  <CheckBadge />
                  <span>{t('home.bento1_check_style')}</span>
                </div>
              </div>
            </div>

            <EcosystemEmblemVisual />
          </div>
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.04] hover:border-white/[0.13] transition-surface flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg border border-white/[0.09] bg-[linear-gradient(180deg,hsl(0_0%_15%)_0%,hsl(0_0%_10%)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] flex items-center justify-center shrink-0 mt-0.5 text-foreground/85">
              <WindowsGlyph className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-medium text-foreground truncate">
                  {t('home.bento1_card_desktop_title')}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/[0.08] bg-white/[0.04] text-muted-foreground font-mono shrink-0">
                  {t('home.bento1_card_desktop_tag')}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                {t('home.bento1_card_desktop_desc')}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-white/[0.07] bg-white/[0.025] hover:bg-white/[0.04] hover:border-white/[0.13] transition-surface flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg border border-white/[0.09] bg-[linear-gradient(180deg,hsl(0_0%_15%)_0%,hsl(0_0%_10%)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] flex items-center justify-center shrink-0 mt-0.5 text-foreground/85">
              <Globe className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-medium text-foreground truncate">
                  {t('home.bento1_card_web_title')}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/[0.08] bg-white/[0.04] text-muted-foreground font-mono shrink-0">
                  {t('home.bento1_card_web_tag')}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                {t('home.bento1_card_web_desc')}
              </p>
            </div>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-12 lg:col-span-5">
        <div className="relative z-10 space-y-5">
          <div className="flex items-center">
            <IconWell>
              <Zap className="w-[18px] h-[18px]" />
            </IconWell>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-semibold tracking-tight text-foreground mb-1.5">
                {t('home.bento2_title')}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t('home.bento2_desc')}
              </p>
            </div>

            <PerformanceGaugeVisual />
          </div>
        </div>

        <div className="relative z-10 mt-6 space-y-2.5">
          <div className="px-3.5 py-3 rounded-xl border border-white/[0.07] bg-white/[0.025] flex items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-2.5 text-muted-foreground min-w-0">
              <Play className="w-3.5 h-3.5 text-foreground/60 shrink-0" />
              <span className="truncate">{t('home.bento2_speed_label')}</span>
            </span>
            <span className="text-foreground font-medium inline-flex items-center gap-1.5 shrink-0">
              <span className="w-2 h-2 rounded-full bg-[hsl(var(--success))] shadow-[0_0_8px_hsl(var(--success)/0.75)]" />
              <span>{t('home.bento2_speed_val')}</span>
            </span>
          </div>

          <div className="px-3.5 py-3 rounded-xl border border-white/[0.07] bg-white/[0.025] flex items-center justify-between gap-3 text-xs">
            <span className="inline-flex items-center gap-2.5 text-muted-foreground min-w-0">
              <Cpu className="w-3.5 h-3.5 text-foreground/60 shrink-0" />
              <span className="truncate">{t('home.bento2_load_label')}</span>
            </span>
            <span className="text-foreground font-medium shrink-0">
              {t('home.bento2_load_val')}
            </span>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-12 lg:col-span-4">
        <div className="relative z-10 space-y-5">
          <div className="flex items-center">
            <IconWell>
              <ShieldCheck className="w-[18px] h-[18px]" />
            </IconWell>
          </div>

          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground mb-1.5">
              {t('home.bento3_title')}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t('home.bento3_desc')}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 flex items-center justify-between gap-3">
          <ul className="space-y-2.5 text-xs flex-1 min-w-0">
            <li className="flex items-center gap-2">
              <CheckBadge />
              <span className="text-foreground/90 leading-snug">{t('home.bento3_check1')}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckBadge />
              <span className="text-foreground/90 leading-snug">{t('home.bento3_check2')}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckBadge />
              <span className="text-foreground/90 leading-snug">{t('home.bento3_check3')}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckBadge />
              <span className="text-foreground/90 leading-snug">{t('home.bento3_check4')}</span>
            </li>
          </ul>

          <SecurityShieldVisual />
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-12 lg:col-span-4">
        <div className="relative z-10 space-y-5">
          <div className="flex items-center">
            <IconWell>
              <Sliders className="w-[18px] h-[18px]" />
            </IconWell>
          </div>

          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground mb-1.5">
              {t('home.bento4_title')}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t('home.bento4_desc')}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 space-y-3">
          <div className="relative h-[78px] pt-3">
            {QUICK_LAUNCH_APPS.map((app, idx) => {
              const offset = (idx - activeAppIdx + QUICK_LAUNCH_APPS.length) % QUICK_LAUNCH_APPS.length;
              const isFront = offset === 0;
              const isMiddle = offset === 1;

              const layerClass = isFront
                ? 'z-30 translate-y-0 scale-100 opacity-100 border-white/[0.18] bg-[linear-gradient(180deg,hsl(0_0%_15.5%)_0%,hsl(0_0%_11%)_100%)] shadow-[0_6px_16px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.14)]'
                : isMiddle
                  ? 'z-20 -translate-y-2.5 scale-[0.95] opacity-65 border-white/[0.1] bg-[hsl(0_0%_12%)]'
                  : 'z-10 -translate-y-5 scale-[0.90] opacity-35 border-white/[0.07] bg-[hsl(0_0%_10.5%)]';

              return (
                <div
                  key={app.id}
                  aria-hidden={!isFront}
                  className={`absolute inset-x-0 bottom-0 h-[58px] px-3 rounded-xl border flex items-center justify-between gap-2.5 transition-[transform,opacity,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${layerClass}`}
                >
                  <div
                    className={`flex items-center justify-between gap-2.5 w-full transition-opacity duration-200 ${
                      isFront ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg border border-white/[0.1] bg-background/90 p-1.5 flex items-center justify-center shrink-0">
                        <img
                          src={getAssetUrl(app.icon)}
                          alt=""
                          width={20}
                          height={20}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-xs font-medium text-foreground truncate leading-tight">
                          {app.fullName}
                        </span>
                        <span className="mt-0.5 inline-flex items-center gap-1.5 text-[10px] text-muted-foreground leading-tight">
                          <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--success))] shrink-0" />
                          <span className="truncate">{lang === 'ru' ? app.hintRu : app.hintEn}</span>
                        </span>
                      </div>
                    </div>

                    <span className="w-7 h-7 rounded-lg border border-white/[0.1] bg-white/[0.05] flex items-center justify-center text-foreground/85 shrink-0">
                      <Play className="w-3 h-3 fill-current translate-x-[0.5px]" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            role="radiogroup"
            aria-label={lang === 'ru' ? 'Быстрый запуск утилиты' : 'Quick utility launch preview'}
            className="grid grid-cols-3 gap-2"
          >
            {QUICK_LAUNCH_APPS.map((app, idx) => {
              const selected = idx === activeAppIdx;
              return (
                <button
                  key={app.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setActiveAppIdx(idx)}
                  className={`min-h-[38px] px-2 py-1.5 rounded-xl border text-[11px] font-medium inline-flex items-center justify-center gap-1.5 transition-surface focus-visible:ring-2 focus-visible:ring-ring select-none ${
                    selected
                      ? 'border-white/[0.22] bg-white/[0.08] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'border-white/[0.07] bg-white/[0.02] text-muted-foreground hover:text-foreground hover:border-white/[0.14]'
                  }`}
                >
                  <span className="truncate">{app.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-12 lg:col-span-4">
        <div className="relative z-10 space-y-5">
          <div className="flex items-center">
            <IconWell>
              <Palette className="w-[18px] h-[18px]" />
            </IconWell>
          </div>

          <div className="flex items-start justify-between gap-2.5">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-1.5">
                {t('home.bento5_title')}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('home.bento5_desc')}
              </p>
            </div>

            <ThemeCardsVisual activeTheme={previewTheme} />
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label={lang === 'ru' ? 'Предпросмотр темы FoidyHub' : 'FoidyHub theme preview'}
          className="relative z-10 mt-6 grid grid-cols-2 gap-2.5"
        >
          <button
            type="button"
            role="radio"
            aria-checked={previewTheme === 'dark'}
            onClick={() => setPreviewTheme('dark')}
            className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-2 transition-surface focus-visible:ring-2 focus-visible:ring-ring select-none ${
              previewTheme === 'dark'
                ? 'border-white/[0.22] bg-white/[0.08] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                : 'border-white/[0.07] bg-white/[0.02] text-muted-foreground hover:text-foreground hover:border-white/[0.14]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition-surface ${
                previewTheme === 'dark'
                  ? 'border-white/60 bg-white/15'
                  : 'border-white/20 bg-transparent'
              }`}
            >
              {previewTheme === 'dark' && (
                <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]" />
              )}
            </span>
            <span className="truncate text-[11px]">{t('home.bento5_dark')}</span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={previewTheme === 'light'}
            onClick={() => setPreviewTheme('light')}
            className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-2 transition-surface focus-visible:ring-2 focus-visible:ring-ring select-none ${
              previewTheme === 'light'
                ? 'border-white/[0.22] bg-white/[0.08] text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                : 'border-white/[0.07] bg-white/[0.02] text-muted-foreground hover:text-foreground hover:border-white/[0.14]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 transition-surface ${
                previewTheme === 'light'
                  ? 'border-white/60 bg-white/15'
                  : 'border-white/20 bg-transparent'
              }`}
            >
              {previewTheme === 'light' && (
                <span className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]" />
              )}
            </span>
            <span className="truncate text-[11px]">{t('home.bento5_light')}</span>
          </button>
        </div>
      </BentoCard>
    </div>
  );
});

BentoStandardsGrid.displayName = 'BentoStandardsGrid';
