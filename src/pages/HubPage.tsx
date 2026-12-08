import React from 'react';
import { Link } from 'react-router-dom';
import { getAppsList, getFoidyHubChangelog } from '../data/apps';
import { ExternalLink, Zap, Palette, FolderSync, ShieldCheck, CheckCircle2, Terminal, ArrowRight, Check } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';
import { useLanguage } from '../context/LanguageContext';
import { HubHeroBackground } from '../components/HubHeroBackground';
import { SEO, getSiteOrigin } from '../components/SEO';
import { WindowsDownloadButton } from '../components/WindowsDownloadButton';

export const HubPage: React.FC = () => {
  const { lang, localizePath, t } = useLanguage();
  const appsList = getAppsList(lang);
  const changelog = getFoidyHubChangelog(lang);
  const siteOrigin = getSiteOrigin();

  const capabilities = [
    {
      icon: <Zap className="w-5 h-5 text-foreground/80" />,
      title: t('hub.cap_catalog_title'),
      description: t('hub.cap_catalog_desc')
    },
    {
      icon: <Palette className="w-5 h-5 text-foreground/80" />,
      title: t('hub.cap_themes_title'),
      description: t('hub.cap_themes_desc')
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-foreground/80" />,
      title: t('hub.cap_privacy_title'),
      description: t('hub.cap_privacy_desc')
    },
    {
      icon: <FolderSync className="w-5 h-5 text-foreground/80" />,
      title: t('hub.cap_updates_title'),
      description: t('hub.cap_updates_desc')
    }
  ];

  const specs = [
    { label: t('hub.spec_version_label'), value: t('hub.spec_version_val') },
    { label: t('hub.spec_platform_label'), value: t('hub.spec_platform_val') },
    { label: t('hub.spec_stack_label'), value: t('hub.spec_stack_val') },
    { label: t('hub.spec_format_label'), value: t('hub.spec_format_val') }
  ];

  return (
    <div className="w-full">
      <SEO
        title={t('hub.seo_title')}
        description={t('hub.seo_desc')}
        canonicalPath="/foidyhub"
        keywords="FoidyHub, Windows utility manager, Tauri v2, Rust desktop, system launcher, offline tools"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'FoidyHub',
          operatingSystem: 'Windows 10, Windows 11 (x64)',
          applicationCategory: 'UtilitiesApplication',
          softwareVersion: '1.0.0',
          description: t('hub.seo_desc'),
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD'
          },
          downloadUrl: 'https://github.com/foidy/FoidyHub/releases/latest/download/FoidyHubSetup.exe',
          author: {
            '@type': 'Organization',
            name: 'Foidy Technologies',
            url: siteOrigin
          },
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: t('nav.home'), item: `${siteOrigin}${localizePath('/')}` },
              { '@type': 'ListItem', position: 2, name: 'FoidyHub', item: `${siteOrigin}${localizePath('/foidyhub')}` }
            ]
          }
        }}
      />
      <section className="relative pt-14 pb-20 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28 overflow-hidden">
        <HubHeroBackground />

        <div className="relative z-10 max-w-[72rem] mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl/[1.35] sm:text-5xl/[1.35] md:text-[3.35rem]/[1.35] font-semibold tracking-tight text-foreground max-w-3xl mx-auto">
              {t('hub.hero_title')}
            </h1>

            <p className="mt-4 text-sm sm:text-base md:text-lg text-muted-foreground max-w-lg mx-auto leading-relaxed [text-wrap:balance]">
              {t('hub.hero_desc')}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5">
              <WindowsDownloadButton
                downloadUrl="https://github.com/foidy/FoidyHub/releases/latest/download/FoidyHubSetup.exe"
                productName="FoidyHub"
                productIcon="assets/icons/foidyhub.png"
                sharePath="/foidyhub"
                fileName="FoidyHubSetup.exe"
                desktopLabel={t('hub.download_btn')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              />
              <a
                href="#changelog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-foreground bg-card/85 backdrop-blur-sm hover:bg-accent active:bg-accent/80 border border-border hover:border-foreground/25 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{t('hub.view_changelog')}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            <div className="mt-7 flex items-center justify-center gap-x-5 gap-y-2.5 text-xs text-muted-foreground flex-wrap">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))] shrink-0" />
                <span>{t('hub.badge_win')}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))] shrink-0" />
                <span>{t('hub.badge_no_reg')}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[hsl(var(--success))] shrink-0" />
                <span>{t('hub.badge_fast_install')}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="hub-apps" className="pt-8 pb-20 sm:pt-10 border-b border-border">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
              {t('hub.apps_title')}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('hub.apps_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {appsList.map((app) => (
              <article
                key={app.id}
                className="flex flex-col justify-between p-6 rounded-lg border border-border bg-card/60 hover:border-foreground/30 transition-surface relative"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        draggable={false}
                        className="w-12 h-12 rounded-md border border-border bg-background p-2 flex items-center justify-center shrink-0 select-none"
                      >
                        <img
                          src={getAssetUrl(app.icon)}
                          alt={`${app.name} icon`}
                          draggable={false}
                          className="w-full h-full object-contain select-none"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.triedFallback) {
                              target.dataset.triedFallback = 'true';
                              target.src = getAssetUrl(`assets/icons/${app.id}.webp`);
                            }
                          }}
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-foreground text-base tracking-tight">
                            {app.name}
                          </h3>
                          <span className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                            v{app.version}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {app.category}
                        </p>
                      </div>
                    </div>

                    {app.badge && (
                      <span className="text-[11px] px-2 py-0.5 rounded border border-border bg-secondary text-secondary-foreground font-mono">
                        {app.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-medium text-foreground mb-1.5">
                    {app.tagline}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {app.description}
                  </p>

                  <ul className="space-y-1.5 mb-5 border-t border-border/50 pt-3 text-xs text-muted-foreground">
                    {app.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-foreground/70 shrink-0 mt-0.5" />
                        <span>{f.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground font-mono">
                    <span>{app.specs.ram}</span>
                    <span>·</span>
                    <span>{app.specs.offline}</span>
                  </div>

                  <Link
                    to={localizePath(app.id === 'openway' ? '/openway' : `/foidyhub/${app.id}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{t('common.details')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-b border-border bg-card/20">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
              {t('hub.env_title')}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('hub.env_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="p-6 rounded-lg border border-border bg-card/50 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                  {cap.icon}
                </div>
                <div>
                  <h3 className="font-medium text-foreground text-base tracking-tight mb-1.5">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-b border-border">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
              {t('hub.specs_title')}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('hub.specs_desc')}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card/30 overflow-hidden">
            <div className="divide-y divide-border text-sm">
              {specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-1 sm:grid-cols-3 p-4 gap-2">
                  <span className="text-muted-foreground text-xs sm:text-sm">{spec.label}</span>
                  <span className="sm:col-span-2 text-foreground font-mono text-xs sm:text-sm font-medium">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="changelog" className="py-20 border-b border-border scroll-mt-20">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 max-w-3xl mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-2">
                {t('hub.changelog_title')}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t('hub.changelog_desc')}
              </p>
            </div>
            <a
              href="https://github.com/foidy/FoidyHub/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-surface"
            >
              <span>{t('hub.releases_github')}</span>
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

      <section className="pt-20 pb-8 sm:pb-10">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-3">
              {t('hub.quickstart_title')}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t('hub.quickstart_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg border border-border bg-card/40 space-y-3">
              <div className="w-8 h-8 rounded-md bg-secondary text-secondary-foreground font-mono text-sm flex items-center justify-center font-medium">
                1
              </div>
              <h3 className="font-medium text-foreground text-base tracking-tight">
                {t('hub.step1_title')}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('hub.step1_desc')}
              </p>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card/40 space-y-3">
              <div className="w-8 h-8 rounded-md bg-secondary text-secondary-foreground font-mono text-sm flex items-center justify-center font-medium">
                2
              </div>
              <h3 className="font-medium text-foreground text-base tracking-tight">
                {t('hub.step2_title')}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('hub.step2_desc')}
              </p>
            </div>

            <div className="p-6 rounded-lg border border-border bg-card/40 space-y-3">
              <div className="w-8 h-8 rounded-md bg-secondary text-secondary-foreground font-mono text-sm flex items-center justify-center font-medium">
                3
              </div>
              <h3 className="font-medium text-foreground text-base tracking-tight">
                {t('hub.step3_title')}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('hub.step3_desc')}
              </p>
            </div>
          </div>

          <div className="mt-12 p-8 rounded-xl border border-border bg-card/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg border border-border bg-card flex items-center justify-center shrink-0">
                <Terminal className="w-6 h-6 text-foreground" />
              </div>
              <div>
                <h3 className="font-medium text-foreground text-base tracking-tight">
                  {t('hub.ready_start_title')}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {t('hub.ready_start_desc')}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <WindowsDownloadButton
                downloadUrl="https://github.com/foidy/FoidyHub/releases/latest/download/FoidyHubSetup.exe"
                productName="FoidyHub"
                productIcon="assets/icons/foidyhub.png"
                sharePath="/foidyhub"
                fileName="FoidyHubSetup.exe"
                desktopLabel={t('hub.download_btn')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
