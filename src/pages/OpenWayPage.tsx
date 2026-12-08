import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Boxes,
  Check,
  CheckCircle2,
  ExternalLink,
  Github,
  Globe,
  ListFilter,
  Send,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getApp } from '../data/apps';
import { getAssetUrl } from '../utils/assets';
import { SEO, getSiteOrigin } from '../components/SEO';
import { AppHeroBackground } from '../components/AppHeroBackground';
import { WindowsDownloadButton } from '../components/WindowsDownloadButton';

const OPENWAY_RELEASE_URL =
  'https://github.com/foidy/OpenWay/releases/latest/download/FoidyOpenWay_Setup.exe';
const OPENWAY_REPO_URL = 'https://github.com/foidy/OpenWay';

export const OpenWayPage: React.FC = () => {
  const { lang, localizePath, t } = useLanguage();
  const siteOrigin = getSiteOrigin();
  const changelog = useMemo(() => getApp('openway', lang)?.changelog ?? [], [lang]);

  const features = useMemo(
    () => [
      {
        icon: <Zap className="w-4 h-4 text-foreground/80" />,
        title: t('openway.feat1_title'),
        text: t('openway.feat1_desc'),
      },
      {
        icon: <ListFilter className="w-4 h-4 text-foreground/80" />,
        title: t('openway.feat2_title'),
        text: t('openway.feat2_desc'),
      },
      {
        icon: <ShieldCheck className="w-4 h-4 text-foreground/80" />,
        title: t('openway.feat3_title'),
        text: t('openway.feat3_desc'),
      },
      {
        icon: <Send className="w-4 h-4 text-foreground/80" />,
        title: t('openway.feat4_title'),
        text: t('openway.feat4_desc'),
      },
      {
        icon: <Activity className="w-4 h-4 text-foreground/80" />,
        title: t('openway.feat5_title'),
        text: t('openway.feat5_desc'),
      },
      {
        icon: <SlidersHorizontal className="w-4 h-4 text-foreground/80" />,
        title: t('openway.feat6_title'),
        text: t('openway.feat6_desc'),
      },
    ],
    [t]
  );

  const specs = useMemo(
    () => [
      { label: t('openway.spec_version_label'), value: 'v1.0.0' },
      { label: t('openway.spec_platform_label'), value: 'Windows 10 / 11 (x64)' },
      { label: t('openway.spec_driver_label'), value: 'WinDivert 2.2.2' },
      { label: t('openway.spec_admin_label'), value: t('openway.spec_admin_val') },
      { label: t('openway.spec_telemetry_label'), value: t('openway.spec_telemetry_val') },
      { label: t('openway.spec_license_label'), value: 'GNU AGPL v3.0' },
    ],
    [t]
  );

  return (
    <div className="w-full">
      <SEO
        title={t('openway.seo_title')}
        description={t('openway.seo_desc')}
        canonicalPath="/openway"
        keywords="Foidy OpenWay, Windows DPI, WinDivert, DoH, AdBlocker, Telegram proxy, FoidyHub"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Foidy OpenWay',
          operatingSystem: 'Windows 10, Windows 11 (x64)',
          applicationCategory: 'UtilitiesApplication',
          softwareVersion: '1.0.0',
          description: t('openway.seo_desc'),
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          downloadUrl: OPENWAY_RELEASE_URL,
          author: {
            '@type': 'Organization',
            name: 'Foidy Technologies',
            url: siteOrigin,
          },
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: t('nav.home'), item: `${siteOrigin}${localizePath('/')}` },
              { '@type': 'ListItem', position: 2, name: 'Foidy OpenWay', item: `${siteOrigin}${localizePath('/openway')}` },
            ],
          },
        }}
      />

      <section className="relative pt-14 pb-16 sm:pt-18 sm:pb-20 border-b border-border overflow-hidden">
        <AppHeroBackground />

        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-1/3 w-72 h-72 rounded-full bg-violet-500/[0.06] blur-3xl" />
          <div className="absolute -right-24 top-1/3 w-72 h-72 rounded-full bg-indigo-500/[0.05] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-[72rem] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <div
                draggable={false}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-white/[0.12] bg-background/85 backdrop-blur-sm p-2.5 flex items-center justify-center select-none shadow-[0_12px_30px_-10px_rgba(0,0,0,0.75)]"
              >
                <img
                  src={getAssetUrl('assets/icons/openway.webp')}
                  alt="Foidy OpenWay"
                  width={44}
                  height={44}
                  draggable={false}
                  className="w-full h-full object-contain select-none"
                />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold tracking-tight text-foreground">
                    Foidy OpenWay
                  </span>
                  <span className="text-[11px] px-1.5 py-0.5 rounded bg-muted/90 text-muted-foreground font-mono">
                    v1.0.0
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {t('openway.hero_subbadge')}
                </span>
              </div>
            </div>

            <h1 className="text-3xl/[1.28] sm:text-5xl/[1.24] font-semibold tracking-tight text-foreground">
              {t('openway.hero_title')}
            </h1>

            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed [text-wrap:balance]">
              {t('openway.hero_desc')}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <WindowsDownloadButton
                downloadUrl={OPENWAY_RELEASE_URL}
                productName="Foidy OpenWay"
                productIcon="assets/icons/openway.webp"
                sharePath="/openway"
                fileName="FoidyOpenWay_Setup.exe"
                desktopLabel={t('openway.download_btn')}
                openInNewTab
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              />
              <a
                href={OPENWAY_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-foreground bg-card/85 backdrop-blur-sm hover:bg-accent active:bg-accent/80 border border-border hover:border-foreground/25 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Github className="w-4 h-4 shrink-0" />
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
              <Link
                to={localizePath('/foidyhub')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground bg-card/40 hover:bg-accent/60 border border-border/80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Boxes className="w-4 h-4 shrink-0" />
                <span>{t('openway.via_hub_btn')}</span>
              </Link>
            </div>

            <div className="mt-7 flex items-center justify-center gap-x-5 gap-y-2.5 text-xs text-muted-foreground flex-wrap">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))] shrink-0" />
                <span>Windows 10 / 11 (x64)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))] shrink-0" />
                <span>{t('openway.trust_standalone')}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))] shrink-0" />
                <span>{t('openway.trust_no_telemetry')}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))] shrink-0" />
                <span>Open Source · AGPL-3.0</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-border">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-2">
              {t('openway.features_title')}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('openway.features_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="p-6 rounded-lg border border-border bg-card/40 hover:border-foreground/25 transition-surface flex flex-col gap-3.5"
              >
                <div className="w-9 h-9 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground tracking-tight mb-1.5">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {feat.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-border bg-card/15">
        <div className="max-w-[72rem] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-1.5">
                {t('openway.specs_title')}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t('openway.specs_desc')}
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card/40 overflow-hidden">
              <div className="divide-y divide-border text-xs sm:text-sm">
                {specs.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-2 p-3.5 gap-3 items-center">
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="font-mono text-foreground font-medium text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-1.5">
                {t('openway.install_title')}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t('openway.install_desc')}
              </p>
            </div>

            <div className="space-y-3">
              {[
                { num: '01', title: t('openway.step1_title'), desc: t('openway.step1_desc') },
                { num: '02', title: t('openway.step2_title'), desc: t('openway.step2_desc') },
                { num: '03', title: t('openway.step3_title'), desc: t('openway.step3_desc') },
              ].map((step) => (
                <div
                  key={step.num}
                  className="p-4 rounded-lg border border-border bg-card/40 flex items-start gap-4"
                >
                  <span className="font-mono text-xs font-semibold text-muted-foreground px-2 py-1 rounded bg-muted/70 shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-foreground mb-1">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-border">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-8">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-1.5">
              {t('openway.notes_title')}
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t('openway.notes_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card/30 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-foreground/80" />
                </div>
                <h3 className="text-sm font-medium text-foreground tracking-tight">
                  {t('openway.note_admin_title')}
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('openway.note_admin_desc')}
              </p>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card/30 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-foreground/80" />
                </div>
                <h3 className="text-sm font-medium text-foreground tracking-tight">
                  {t('openway.note_geoip_title')}
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('openway.note_geoip_desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {changelog.length > 0 && (
        <section id="changelog" className="py-16 sm:py-20 border-b border-border scroll-mt-20">
          <div className="max-w-[72rem] mx-auto px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 max-w-3xl mb-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-1.5">
                  {t('openway.changelog_title')}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {t('openway.changelog_desc')}
                </p>
              </div>
              <a
                href={`${OPENWAY_REPO_URL}/releases`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-surface"
              >
                <span>{t('openway.releases_github')}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-6 max-w-3xl">
              {changelog.map((log) => (
                <div
                  key={log.version}
                  id={log.version}
                  className="group p-6 rounded-lg border border-border bg-card/20 space-y-3 scroll-mt-24 transition-surface hover:border-foreground/30 relative"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-foreground">
                      {log.version}
                    </span>
                    {log.current && (
                      <span className="text-[11px] px-2 py-0.5 rounded border border-border bg-secondary text-secondary-foreground font-mono">
                        {t('hub.current_badge')}
                      </span>
                    )}
                  </div>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {log.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-foreground/70 shrink-0 mt-0.5" />
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pt-14 pb-8 sm:pb-10">
        <div className="max-w-[72rem] mx-auto px-6 space-y-8">
          <div className="rounded-xl border border-border bg-card/30 p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                {t('openway.cta_title')}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t('openway.cta_desc')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <WindowsDownloadButton
                downloadUrl={OPENWAY_RELEASE_URL}
                productName="Foidy OpenWay"
                productIcon="assets/icons/openway.webp"
                sharePath="/openway"
                fileName="FoidyOpenWay_Setup.exe"
                desktopLabel={t('openway.download_btn')}
                openInNewTab
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface"
              />
              <Link
                to={localizePath('/projects')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground border border-border rounded-md hover:bg-accent/50 transition-surface"
              >
                <span>{t('openway.all_projects')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground/75 leading-relaxed max-w-4xl">
            {t('openway.legal_disclaimer')}
          </p>
        </div>
      </section>
    </div>
  );
};

export default OpenWayPage;
