import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjectsList, ProjectCategory } from '../data/projects';
import { ExternalLink, ArrowRight, Layers, LayoutGrid, Terminal, Globe } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';
import { useLanguage } from '../context/LanguageContext';
import { MilkyWayStripe } from '../components/MilkyWayStripe';
import { SEO, getSiteOrigin } from '../components/SEO';

export const ProjectsPage: React.FC = () => {
  const { lang, localizePath, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const projects = useMemo(() => getProjectsList(lang), [lang]);
  const siteOrigin = getSiteOrigin();

  const categoryCounts = useMemo(() => {
    let desktop = 0;
    let web = 0;
    for (const p of projects) {
      if (p.category === 'desktop') desktop++;
      else if (p.category === 'web') web++;
    }
    return { all: projects.length, desktop, web };
  }, [projects]);

  const categories = useMemo(
    () => [
      { id: 'all' as ProjectCategory, label: t('projects.cat_all'), icon: <LayoutGrid className="w-3.5 h-3.5" /> },
      { id: 'desktop' as ProjectCategory, label: t('projects.cat_desktop'), icon: <Terminal className="w-3.5 h-3.5" /> },
      { id: 'web' as ProjectCategory, label: t('projects.cat_web'), icon: <Globe className="w-3.5 h-3.5" /> }
    ],
    [t]
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'all'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [projects, activeCategory]
  );

  return (
    <div className="w-full">
      <SEO
        title={t('projects.seo_title')}
        description={t('projects.seo_desc')}
        canonicalPath="/projects"
        keywords="Foidy projects, FoidyHub, Windows utilities, Tauri, Rust, open source"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: t('projects.hero_title'),
          url: `${siteOrigin}${localizePath('/projects')}`,
          inLanguage: lang === 'en' ? 'en-US' : 'ru-RU',
          description: t('projects.hero_desc'),
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: t('nav.home'), item: `${siteOrigin}${localizePath('/')}` },
              { '@type': 'ListItem', position: 2, name: t('nav.projects'), item: `${siteOrigin}${localizePath('/projects')}` }
            ]
          }
        }}
      />
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-20 border-b border-border bg-card/20 overflow-hidden">
        <MilkyWayStripe />

        <div className="relative z-10 max-w-[72rem] mx-auto px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl/[1.32] sm:text-5xl/[1.32] font-semibold tracking-tight text-foreground mb-4">
              {t('projects.hero_title')}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {t('projects.hero_desc')}
            </p>
          </div>

          <div className="mt-10 flex items-center gap-2 flex-wrap" role="tablist" aria-label="Category Filter">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-surface focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-card text-muted-foreground hover:text-foreground border border-border hover:border-foreground/30'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {categoryCounts[cat.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pt-16 pb-8 md:pt-20 md:pb-10">
        <div className="max-w-[72rem] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const isExternal = Boolean(project.isExternal);
              const iconSrc = project.id === 'foidy-site'
                ? getAssetUrl('assets/logo.png')
                : getAssetUrl(project.icon);

              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between p-6 rounded-lg border border-border bg-card/40 hover:border-foreground/30 transition-surface relative group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        draggable={false}
                        className="w-14 h-14 rounded-lg border border-border bg-background p-2.5 flex items-center justify-center shrink-0 shadow-sm group-hover:border-foreground/40 transition-surface select-none"
                      >
                        <img
                          src={iconSrc}
                          alt={`${project.name} icon`}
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

                      <div className="flex flex-col items-end gap-1.5">
                        {project.id === 'foidyhub' && (
                          <span className="text-[11px] px-2 py-0.5 rounded border border-border bg-secondary text-secondary-foreground font-medium">
                            {t('common.popular')}
                          </span>
                        )}
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1 mb-3">
                      <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider block">
                        {project.categoryLabel}
                      </span>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-semibold tracking-tight text-foreground">
                          {project.name}
                        </h2>
                        {project.badge && project.id !== 'foidyhub' && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded border border-border bg-secondary text-secondary-foreground font-mono font-medium">
                            {project.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-medium text-foreground/90">
                        {project.tagline}
                      </p>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] px-2 py-0.5 rounded bg-muted/80 text-muted-foreground font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    {isExternal ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:underline"
                      >
                        <span>
                          {project.id === 'foidylab'
                            ? t('projects.open_service')
                            : project.link.includes('github.com')
                              ? t('projects.open_repo')
                              : t('projects.visit_site')}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={localizePath(project.link)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:underline"
                      >
                        <span>
                          {project.id === 'foidy-site' ? t('projects.open_home') : t('projects.open_page')}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-16 p-8 rounded-xl border border-border bg-card/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-foreground/80" />
                <h3 className="text-base font-semibold text-foreground tracking-tight">
                  {t('projects.callout_title')}
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t('projects.callout_desc')}
              </p>
            </div>

            <Link
              to={localizePath('/foidyhub')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface shrink-0"
            >
              <span>{t('projects.callout_btn')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
