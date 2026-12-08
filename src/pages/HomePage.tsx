import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getProjectsList } from '../data/projects';
import { getAssetUrl } from '../utils/assets';
import { useLanguage } from '../context/LanguageContext';
import { HorizonHeroBackground } from '../components/HorizonHeroBackground';
import { BentoStandardsGrid } from '../components/BentoStandardsGrid';
import { SEO } from '../components/SEO';
import { WindowsDownloadButton } from '../components/WindowsDownloadButton';
import {
  Download,
  ArrowDown,
  ArrowRight,
  Terminal,
  Boxes,
  ExternalLink
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { lang, localizePath, t } = useLanguage();
  const projects = useMemo(() => getProjectsList(lang), [lang]);

  return (
    <div className="w-full">
      <SEO
        title={t('home.seo_title')}
        description={t('home.seo_desc')}
        canonicalPath="/"
        keywords="Foidy Technologies, FoidyHub, Foidy OpenWay, Windows utilities, web services, AutoClicker, Aligna, Search"
      />
      <section
        className="relative min-h-[calc(100dvh-4rem)] flex items-center justify-center pt-14 pb-32 sm:pt-16 sm:pb-40 overflow-hidden"
      >
        <HorizonHeroBackground />

        <div className="relative z-10 max-w-[72rem] w-full mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="hero-title-gradient text-3xl/[1.32] sm:text-5xl/[1.32] md:text-6xl/[1.32] font-semibold tracking-tight">
              {t('home.hero_title')}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              {t('home.hero_desc')}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
              <Link
                to={localizePath('/foidyhub')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Download className="w-4 h-4" />
                <span>{t('home.hero_btn_hub')}</span>
              </Link>
              <a
                href="#philosophy"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-foreground bg-card hover:bg-accent active:bg-accent/80 border border-border rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{t('home.hero_btn_approach')}</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="philosophy"
        className="py-20 md:py-24 border-b border-border scroll-mt-16"
      >
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="max-w-xl mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-border bg-card text-[11px] font-mono text-muted-foreground uppercase tracking-wider mb-3">
              <Boxes className="w-3.5 h-3.5 text-foreground/80" />
              <span>{t('home.standards_badge')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
              {t('home.standards_title')}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t('home.standards_desc')}
            </p>
          </div>

          <BentoStandardsGrid />
        </div>
      </section>

      <section className="py-20 border-b border-border">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-2">
                {t('home.featured_badge')}
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground mb-3">
                {t('home.featured_title')}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {t('home.featured_desc')}
              </p>
            </div>

            <Link
              to={localizePath('/projects')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-foreground bg-card hover:bg-accent active:bg-accent/80 border border-border rounded-md transition-surface shrink-0"
            >
              <span>{t('home.featured_btn', { count: projects.length })}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projects.slice(0, 4).map((project) => {
              const iconSrc = project.id === 'foidy-site'
                ? getAssetUrl('assets/logo.png')
                : getAssetUrl(project.icon);

              const isExternal = Boolean(project.isExternal || project.link.startsWith('http'));

              const cardContent = (
                <>
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        draggable={false}
                        className="w-12 h-12 rounded-md border border-border bg-background p-2 flex items-center justify-center shrink-0 shadow-xs group-hover:border-foreground/40 transition-surface select-none"
                      >
                        <img
                          src={iconSrc}
                          alt={`${project.name} icon`}
                          width={32}
                          height={32}
                          decoding="async"
                          draggable={false}
                          className="w-full h-full object-contain select-none"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.triedFallback) {
                              target.dataset.triedFallback = 'true';
                              target.src = getAssetUrl(`assets/icons/${project.id}.webp`);
                            }
                          }}
                        />
                      </div>
                      {project.badge && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded border border-border bg-secondary text-secondary-foreground font-mono">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-semibold text-foreground text-sm tracking-tight mb-1 group-hover:text-foreground">
                      {project.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground group-hover:text-foreground transition-surface">
                    <span className="font-mono text-[10px]">
                      {project.techStack[0]}
                    </span>
                    {isExternal ? (
                      <ExternalLink className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                    )}
                  </div>
                </>
              );

              const cardClassName = "group flex flex-col justify-between p-5 rounded-lg border border-border bg-card/40 hover:border-foreground/30 hover:bg-card/70 transition-surface";

              return isExternal ? (
                <a
                  key={project.id}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  className={cardClassName}
                >
                  {cardContent}
                </a>
              ) : (
                <Link
                  key={project.id}
                  to={localizePath(project.link)}
                  draggable={false}
                  className={cardClassName}
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>

          <div className="mt-10 p-4 sm:p-5 rounded-lg border border-border bg-card/40 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground font-semibold">{t('home.benefit1_num')}</span>
              <div>
                <span className="text-foreground font-medium block text-xs">{t('home.benefit1_title')}</span>
                <span className="text-muted-foreground text-[11px]">{t('home.benefit1_desc')}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground font-semibold">{t('home.benefit2_num')}</span>
              <div>
                <span className="text-foreground font-medium block text-xs">{t('home.benefit2_title')}</span>
                <span className="text-muted-foreground text-[11px]">{t('home.benefit2_desc')}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground font-semibold">{t('home.benefit3_num')}</span>
              <div>
                <span className="text-foreground font-medium block text-xs">{t('home.benefit3_title')}</span>
                <span className="text-muted-foreground text-[11px]">{t('home.benefit3_desc')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-20 pb-8 sm:pb-10">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="rounded-xl border border-border bg-card/30 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-foreground" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
                  {t('home.banner_title')}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t('home.banner_desc')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <Link
                to={localizePath('/foidyhub')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{t('home.banner_btn_hub')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <WindowsDownloadButton
                downloadUrl="https://github.com/foidy/FoidyHub/releases/latest/download/FoidyHubSetup.exe"
                productName="FoidyHub"
                productIcon="assets/icons/foidyhub.png"
                sharePath="/foidyhub"
                fileName="FoidyHubSetup.exe"
                desktopLabel={t('home.banner_btn_download')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-foreground bg-card hover:bg-accent active:bg-accent/80 border border-border rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
