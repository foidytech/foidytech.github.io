import React, { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useParams,
} from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Tooltip } from './components/Tooltip';
import { HomePage } from './pages/HomePage';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  buildLocalizedPath,
  getLanguageFromQuery,
  resolvePreferredLanguage,
  saveLanguagePreference,
  stripLangQueryParam,
} from './utils/i18nRouting';
import type { Language } from './locales/translations';

const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const HubPage = lazy(() =>
  import('./pages/HubPage').then((m) => ({ default: m.HubPage }))
);
const AppDetailPage = lazy(() =>
  import('./pages/AppDetailPage').then((m) => ({ default: m.AppDetailPage }))
);
const OpenWayPage = lazy(() =>
  import('./pages/OpenWayPage').then((m) => ({ default: m.OpenWayPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const getRouterBasename = (): string => {
  const base = import.meta.env.BASE_URL || '/';
  return base === '/' ? '/' : base.replace(/\/+$/, '');
};

const LocalizedRedirect: React.FC<{ targetPath: string }> = ({ targetPath }) => {
  const location = useLocation();
  const queryLang = getLanguageFromQuery(location.search);
  const lang = resolvePreferredLanguage(location.search);

  useEffect(() => {
    if (queryLang) {
      saveLanguagePreference(queryLang);
    }
  }, [queryLang]);

  const cleanedSearch = stripLangQueryParam(location.search);
  const destination = `${buildLocalizedPath(targetPath, lang)}${cleanedSearch}${location.hash}`;
  return <Navigate to={destination} replace />;
};

const LegacyAppRedirect: React.FC<{ fixedLang?: Language }> = ({ fixedLang }) => {
  const { appId } = useParams<{ appId?: string }>();
  const location = useLocation();
  const queryLang = getLanguageFromQuery(location.search);
  const lang = fixedLang ?? resolvePreferredLanguage(location.search);

  useEffect(() => {
    if (!fixedLang && queryLang) {
      saveLanguagePreference(queryLang);
    }
  }, [fixedLang, queryLang]);

  const targetPath =
    appId === 'openway'
      ? '/openway'
      : appId
        ? `/foidyhub/${appId}`
        : '/foidyhub';
  const cleanedSearch = stripLangQueryParam(location.search);
  return (
    <Navigate
      to={`${buildLocalizedPath(targetPath, lang)}${cleanedSearch}${location.hash}`}
      replace
    />
  );
};

const renderLocalizedRoutes = (lang: Language) => (
  <Route key={lang} path={`/${lang}`}>
    <Route index element={<HomePage />} />
    <Route path="projects" element={<ProjectsPage />} />
    <Route path="solutions" element={<Navigate to={`/${lang}/projects`} replace />} />
    <Route path="foidyhub" element={<HubPage />} />
    <Route path="foidyhub/openway" element={<Navigate to={`/${lang}/openway`} replace />} />
    <Route path="foidyhub/:appId" element={<AppDetailPage />} />
    <Route path="openway" element={<OpenWayPage />} />
    <Route path="hub" element={<Navigate to={`/${lang}/foidyhub`} replace />} />
    <Route path="apps" element={<Navigate to={`/${lang}/foidyhub`} replace />} />
    <Route path="apps/:appId" element={<LegacyAppRedirect fixedLang={lang} />} />
    <Route path="404" element={<NotFoundPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
);

export const App: React.FC = () => {
  const basename = getRouterBasename();

  useEffect(() => {
    const preventImageDrag = (e: DragEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLImageElement ||
        (target instanceof Element &&
          (target.closest('img') !== null || target.querySelector('img') !== null))
      ) {
        e.preventDefault();
        return;
      }

      const selection = window.getSelection();
      if (selection && !selection.isCollapsed) {
        for (let i = 0; i < selection.rangeCount; i++) {
          const ancestor = selection.getRangeAt(i).commonAncestorContainer;
          if (
            ancestor instanceof HTMLImageElement ||
            (ancestor instanceof Element && ancestor.querySelector('img') !== null)
          ) {
            e.preventDefault();
            return;
          }
        }
      }
    };

    window.addEventListener('dragstart', preventImageDrag, { capture: true });
    return () => {
      window.removeEventListener('dragstart', preventImageDrag, { capture: true });
    };
  }, []);

  return (
    <BrowserRouter basename={basename}>
      <LanguageProvider>
        <ScrollToTop />
        <Tooltip />
        <div className="min-h-screen flex flex-col bg-background text-foreground transition-surface overflow-x-clip">
          <Navbar />
          <main className="flex-1">
            <ErrorBoundary>
              <Suspense fallback={<div className="flex-1 min-h-[50vh]" />}>
                <Routes>
                  {renderLocalizedRoutes('ru')}
                  {renderLocalizedRoutes('en')}

                  <Route path="/" element={<LocalizedRedirect targetPath="/" />} />
                  <Route path="/projects" element={<LocalizedRedirect targetPath="/projects" />} />
                  <Route path="/solutions" element={<LocalizedRedirect targetPath="/projects" />} />
                  <Route path="/foidyhub" element={<LocalizedRedirect targetPath="/foidyhub" />} />
                  <Route
                    path="/foidyhub/openway"
                    element={<LocalizedRedirect targetPath="/openway" />}
                  />
                  <Route path="/foidyhub/:appId" element={<LegacyAppRedirect />} />
                  <Route path="/openway" element={<LocalizedRedirect targetPath="/openway" />} />
                  <Route path="/hub" element={<LocalizedRedirect targetPath="/foidyhub" />} />
                  <Route path="/apps" element={<LocalizedRedirect targetPath="/foidyhub" />} />
                  <Route path="/apps/:appId" element={<LegacyAppRedirect />} />

                  <Route path="/404" element={<NotFoundPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
};

export default App;
