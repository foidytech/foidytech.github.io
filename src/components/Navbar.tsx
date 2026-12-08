import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Boxes, Github, Home, Layers, Menu, Send, Unlock } from 'lucide-react';
import { getAssetUrl } from '../utils/assets';
import { stripLanguagePrefix } from '../utils/i18nRouting';

const MobileNavDrawer = lazy(() => import('./MobileNavDrawer'));

export const Navbar: React.FC = React.memo(() => {
  const { lang, setLanguage, localizePath, t } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerLoaded, setDrawerLoaded] = useState(false);

  const currentPath = stripLanguagePrefix(location.pathname);
  const isCurrent = (path: string) => currentPath === path;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    mediaQuery.addEventListener('change', handleBreakpoint);
    return () => mediaQuery.removeEventListener('change', handleBreakpoint);
  }, []);

  const mobileNavItems = useMemo(
    () => [
      {
        to: localizePath('/'),
        label: t('nav.home'),
        icon: Home,
        active: currentPath === '/',
      },
      {
        to: localizePath('/projects'),
        label: t('nav.projects'),
        icon: Layers,
        active: currentPath === '/projects' || currentPath === '/solutions',
      },
      {
        to: localizePath('/foidyhub'),
        label: t('nav.hub'),
        icon: Boxes,
        active: currentPath === '/foidyhub' || currentPath.startsWith('/foidyhub/'),
      },
      {
        to: localizePath('/openway'),
        label: t('nav.openway'),
        icon: Unlock,
        active: currentPath === '/openway',
      },
    ],
    [currentPath, localizePath, t]
  );

  const handleOpenMobileMenu = () => {
    if (!drawerLoaded) {
      setDrawerLoaded(true);
    }
    setMobileMenuOpen(true);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur-md transform-gpu transition-surface">
      <div className="max-w-[72rem] mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to={localizePath('/')}
          draggable={false}
          className="flex items-center gap-3 focus-visible:ring-2 focus-visible:ring-ring rounded-sm select-none"
          aria-label={t('home.seo_title')}
        >
          <img
            src={getAssetUrl('assets/logo.png')}
            alt="Foidy Technologies"
            width={43}
            height={32}
            decoding="async"
            draggable={false}
            className="h-8 w-auto object-contain transition-surface select-none"
          />
          <span className="font-semibold tracking-tight text-foreground text-sm sm:text-base">
            Foidy Technologies
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary Navigation">
          <Link
            to={localizePath('/')}
            className={`text-sm transition-surface ${
              isCurrent('/')
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('nav.home')}
          </Link>
          <Link
            to={localizePath('/projects')}
            className={`text-sm transition-surface ${
              isCurrent('/projects') || isCurrent('/solutions')
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('nav.projects')}
          </Link>
          <Link
            to={localizePath('/foidyhub')}
            className={`text-sm transition-surface ${
              isCurrent('/foidyhub') || currentPath.startsWith('/foidyhub/')
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('nav.hub')}
          </Link>
          <Link
            to={localizePath('/openway')}
            className={`text-sm transition-surface ${
              isCurrent('/openway')
                ? 'text-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t('nav.openway')}
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <div
            className="flex items-center rounded-md border border-border/80 bg-muted/40 p-0.5 text-xs font-mono font-medium"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => setLanguage('ru')}
              className={`px-2 py-1 rounded-[4px] transition-surface ${
                lang === 'ru'
                  ? 'bg-background text-foreground shadow-sm font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-tooltip={t('nav.lang_tooltip_ru')}
              aria-pressed={lang === 'ru'}
              aria-label="Русский язык"
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-[4px] transition-surface ${
                lang === 'en'
                  ? 'bg-background text-foreground shadow-sm font-semibold'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-tooltip={t('nav.lang_tooltip_en')}
              aria-pressed={lang === 'en'}
              aria-label="English language"
            >
              EN
            </button>
          </div>

          <a
            href="https://telegram.me/+RqzHVsFsISEyYWEy"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent active:bg-accent/80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t('footer.tg_channel')}
            data-tooltip={t('footer.tg_channel')}
          >
            <Send className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/foidy"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent active:bg-accent/80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="GitHub Organization"
            data-tooltip="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        <div className="flex md:hidden items-center gap-1.5">
          <div
            className="flex items-center rounded-md border border-border/70 bg-muted/30 p-0.5 text-xs font-mono"
            role="group"
            aria-label="Language selection"
          >
            <button
              type="button"
              onClick={() => setLanguage('ru')}
              className={`px-1.5 py-0.5 rounded transition-surface ${
                lang === 'ru'
                  ? 'bg-background text-foreground font-semibold shadow-xs'
                  : 'text-muted-foreground'
              }`}
              aria-pressed={lang === 'ru'}
            >
              RU
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-1.5 py-0.5 rounded transition-surface ${
                lang === 'en'
                  ? 'bg-background text-foreground font-semibold shadow-xs'
                  : 'text-muted-foreground'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpenMobileMenu}
            aria-expanded={mobileMenuOpen}
            className="w-11 h-11 -mr-2 inline-flex items-center justify-center text-muted-foreground hover:text-foreground active:bg-accent/70 active:scale-95 rounded-lg transition-[transform,background-color,color] duration-150 ease-out select-none"
            aria-label={lang === 'ru' ? 'Открыть меню' : 'Open menu'}
          >
            <Menu className="w-5 h-5" />
          </button>

          {drawerLoaded && (
            <Suspense fallback={null}>
              <MobileNavDrawer
                open={mobileMenuOpen}
                onOpenChange={setMobileMenuOpen}
                lang={lang}
                items={mobileNavItems}
              />
            </Suspense>
          )}
        </div>
      </div>
    </header>
  );
});

Navbar.displayName = 'Navbar';
