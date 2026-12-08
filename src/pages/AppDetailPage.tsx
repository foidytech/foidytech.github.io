import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getApp } from '../data/apps';
import { ArrowLeft, Check } from 'lucide-react';
import { NotFoundPage } from './NotFoundPage';
import { getAssetUrl } from '../utils/assets';
import { useLanguage } from '../context/LanguageContext';
import { AppHeroBackground } from '../components/AppHeroBackground';
import { SEO, getSiteOrigin } from '../components/SEO';
import { WindowsDownloadButton } from '../components/WindowsDownloadButton';

export const AppDetailPage: React.FC = () => {
  const { appId } = useParams<{ appId: string }>();
  const { lang, localizePath, t } = useLanguage();
  const app = appId ? getApp(appId, lang) : undefined;

  if (!app) {
    return <NotFoundPage />;
  }

  const iconSrc = getAssetUrl(app.icon);
  const siteOrigin = getSiteOrigin();

  return (
    <div className="w-full">
      <SEO
        title={`${app.name} — ${app.tagline} | Foidy Technologies`}
        description={app.description}
        canonicalPath={`/foidyhub/${app.id}`}
        keywords={`${app.name}, ${app.tagline}, ${app.category}, Windows utility, FoidyHub`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: app.name,
          operatingSystem: app.specs.platform,
          applicationCategory: 'UtilitiesApplication',
          softwareVersion: app.version,
          description: app.description,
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
              { '@type': 'ListItem', position: 2, name: 'FoidyHub', item: `${siteOrigin}${localizePath('/foidyhub')}` },
              { '@type': 'ListItem', position: 3, name: app.name, item: `${siteOrigin}${localizePath(`/foidyhub/${app.id}`)}` }
            ]
          }
        }}
      />
      <section className="relative pt-12 pb-14 border-b border-border overflow-hidden">
        <AppHeroBackground />

        <div className="relative z-10 max-w-[72rem] mx-auto px-6">
          <Link
            to={localizePath('/foidyhub')}
            className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground mb-8 transition-surface"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('app.back_to_hub')}</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <div
                draggable={false}
                className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl border border-white/[0.12] bg-background/85 backdrop-blur-sm p-3 flex items-center justify-center shrink-0 select-none shadow-[0_12px_30px_-10px_rgba(0,0,0,0.75)]"
              >
                <img
                  src={iconSrc}
                  alt={`${app.name} icon`}
                  draggable={false}
                  className="w-full h-full object-contain select-none"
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
                <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                  <h1 className="text-2xl/[1.3] sm:text-3xl/[1.3] font-semibold tracking-tight text-foreground">
                    {app.name}
                  </h1>
                  <span className="text-xs px-2 py-0.5 rounded bg-muted/90 text-muted-foreground font-mono">
                    v{app.version}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded border border-border bg-secondary/90 text-secondary-foreground">
                    {app.category}
                  </span>
                </div>
                <p className="text-sm text-foreground/70 leading-relaxed max-w-2xl">
                  {app.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <WindowsDownloadButton
                downloadUrl="https://github.com/foidy/FoidyHub/releases/latest/download/FoidyHubSetup.exe"
                productName={app.name}
                productIcon={app.icon}
                sharePath={`/foidyhub/${app.id}`}
                fileName="FoidyHubSetup.exe"
                desktopLabel={t('app.run_via_hub')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-border">
        <div className="max-w-[72rem] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-foreground">
              {t('app.about_heading')}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
              {app.description}
            </p>
          </div>

          <div className="p-6 rounded-lg border border-border bg-card/30 space-y-4">
            <h3 className="text-sm font-medium text-foreground tracking-tight">
              {t('app.specs_box_heading')}
            </h3>
            <div className="space-y-3 text-xs text-muted-foreground divide-y divide-border/60">
              <div className="pt-2 flex justify-between">
                <span>{t('app.spec_platform')}</span>
                <span className="font-mono text-foreground font-medium">{app.specs.platform}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span>{t('app.spec_ram')}</span>
                <span className="font-mono text-foreground font-medium">{app.specs.ram}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span>{t('app.spec_offline')}</span>
                <span className="font-mono text-foreground font-medium">{app.specs.offline}</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span>{t('app.spec_launch')}</span>
                <span className="font-mono text-foreground font-medium">{t('app.spec_launch_val')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-border bg-card/10">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-2">
              {t('app.features_heading')}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t('app.features_subheading')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {app.features.map((feature, idx) => (
              <div
                key={idx}
                className="p-5 rounded-lg border border-border bg-card/40 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm font-medium text-foreground tracking-tight mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {feature.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {app.changelog && app.changelog.length > 0 && (
        <section id="changelog" className="py-16 border-b border-border scroll-mt-20">
          <div className="max-w-[72rem] mx-auto px-6">
            <div className="max-w-xl mb-8">
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground mb-2">
                {t('app.changelog_heading')}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t('app.changelog_subheading')}
              </p>
            </div>

            <div className="space-y-6 max-w-3xl">
              {app.changelog.map((log) => (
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
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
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

      <section className="pt-14 pb-6 sm:pb-8">
        <div className="max-w-[72rem] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-medium text-foreground text-base tracking-tight">
              {t('app.bottom_cta_title', { name: app.name })}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {t('app.bottom_cta_desc')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={localizePath('/foidyhub')}
              className="px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground rounded-md transition-surface"
            >
              {t('app.all_apps')}
            </Link>
            <WindowsDownloadButton
              downloadUrl="https://github.com/foidy/FoidyHub/releases/latest/download/FoidyHubSetup.exe"
              productName={app.name}
              productIcon={app.icon}
              sharePath={`/foidyhub/${app.id}`}
              fileName="FoidyHubSetup.exe"
              desktopLabel={t('hub.download_btn')}
              iconClassName="w-3.5 h-3.5 shrink-0"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
