import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import { Github, Send, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WindowsDownloadButton } from './WindowsDownloadButton';

export const Footer: React.FC = React.memo(() => {
  const { localizePath, t } = useLanguage();
  const uid = useId().replace(/:/g, '');
  const skyClipId = `footer-arch-sky-${uid}`;
  const bloomGradId = `footer-arch-bloom-${uid}`;
  const rimGradId = `footer-arch-rim-${uid}`;
  const haloGradId = `footer-arch-halo-${uid}`;
  const rimBlurId = `footer-arch-blur-${uid}`;

  const archPath = 'M -40 116 Q 720 20 1480 116';

  return (
    <footer className="relative w-full overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none relative w-full h-[64px] sm:h-[78px] lg:h-[92px]"
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="block w-full h-full transform-gpu"
        >
          <defs>
            <clipPath id={skyClipId}>
              <path d="M -40 0 L 1480 0 L 1480 116 Q 720 20 -40 116 Z" />
            </clipPath>

            <radialGradient id={bloomGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.09" />
              <stop offset="32%" stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="68%" stopColor="#ffffff" stopOpacity="0.01" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="16%" stopColor="#ffffff" stopOpacity="0.10" />
              <stop offset="36%" stopColor="#ffffff" stopOpacity="0.26" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.46" />
              <stop offset="64%" stopColor="#ffffff" stopOpacity="0.26" />
              <stop offset="84%" stopColor="#ffffff" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <linearGradient id={haloGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="24%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.18" />
              <stop offset="76%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>

            <filter id={rimBlurId} x="-4%" y="-50%" width="108%" height="200%">
              <feGaussianBlur stdDeviation="4.5" />
            </filter>
          </defs>

          <g clipPath={`url(#${skyClipId})`}>
            <ellipse cx="720" cy="68" rx="520" ry="56" fill={`url(#${bloomGradId})`} />
            <path
              d={archPath}
              fill="none"
              stroke={`url(#${haloGradId})`}
              strokeWidth="6"
              strokeLinecap="round"
              filter={`url(#${rimBlurId})`}
            />
          </g>

          <path
            d={`${archPath} L 1480 128 L -40 128 Z`}
            fill="#1a1a1a"
          />

          <path
            d={archPath}
            fill="none"
            stroke={`url(#${rimGradId})`}
            strokeWidth="1.15"
            strokeLinecap="round"
            shapeRendering="geometricPrecision"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="relative -mt-px w-full bg-[#1a1a1a]">
        <div className="relative z-10 max-w-[72rem] mx-auto px-6 pt-6 pb-12 sm:pt-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground tracking-tight text-base">
                  Foidy Technologies
                </span>
                <span className="text-xs px-2 py-0.5 rounded border border-border bg-muted text-muted-foreground font-mono">
                  {t('footer.brand_tagline')}
                </span>
              </div>
              <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
                {t('footer.brand_desc')}
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                <ShieldCheck className="w-4 h-4 text-foreground/80" />
                <span>{t('footer.privacy_badge')}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-medium text-foreground tracking-wide">
                {t('footer.nav_title')}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to={localizePath('/')} className="text-muted-foreground hover:text-foreground transition-surface">
                    {t('nav.home')}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath('/projects')} className="text-muted-foreground hover:text-foreground transition-surface">
                    {t('nav.projects')}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath('/foidyhub')} className="text-muted-foreground hover:text-foreground transition-surface">
                    {t('nav.hub')}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath('/openway')} className="text-muted-foreground hover:text-foreground transition-surface">
                    {t('nav.openway')}
                  </Link>
                </li>
                <li>
                  <Link to={localizePath('/#philosophy')} className="text-muted-foreground hover:text-foreground transition-surface">
                    {t('footer.nav_philosophy')}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-medium text-foreground tracking-wide">
                {t('footer.resources_title')}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <WindowsDownloadButton
                    downloadUrl="https://github.com/foidy/FoidyHub/releases/latest/download/FoidyHubSetup.exe"
                    productName="FoidyHub"
                    productIcon="assets/icons/foidyhub.png"
                    sharePath="/foidyhub"
                    fileName="FoidyHubSetup.exe"
                    desktopLabel={t('footer.download_hub')}
                    mobileLabel={t('mobile_pc.btn_send')}
                    iconClassName="w-3.5 h-3.5 shrink-0"
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-surface"
                  />
                </li>
                <li>
                  <a
                    href="https://github.com/foidy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-surface"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>{t('footer.github_org')}</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://telegram.me/+RqzHVsFsISEyYWEy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-surface"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t('footer.tg_channel')}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-3">
            <p>{t('footer.copyright')}</p>
            <p>{t('footer.sub_copyright')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
