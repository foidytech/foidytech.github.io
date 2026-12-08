import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Language, TRANSLATIONS } from '../locales/translations';
import {
  buildLocalizedPath,
  extractLanguageFromPath,
  getLanguageFromQuery,
  normalizeLanguage,
  resolvePreferredLanguage,
  saveLanguagePreference,
  stripLangQueryParam,
} from '../utils/i18nRouting';

const PARAM_PATTERN = /\{(\w+)\}/g;

interface LanguageContextType {
  lang: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  localizePath: (path: string) => string;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const pathLang = extractLanguageFromPath(location.pathname);

  const [preferredLang, setPreferredLang] = useState<Language>(() =>
    resolvePreferredLanguage(location.search)
  );

  const lang: Language = pathLang ?? preferredLang;

  useEffect(() => {
    const queryLang = getLanguageFromQuery(location.search);
    if (!queryLang) return;

    saveLanguagePreference(queryLang);
    setPreferredLang(queryLang);

    const cleanedSearch = stripLangQueryParam(location.search);
    if (pathLang) {
      const targetPathname =
        queryLang !== pathLang
          ? buildLocalizedPath(location.pathname, queryLang)
          : location.pathname;

      navigate(`${targetPathname}${cleanedSearch}${location.hash}`, { replace: true });
    }
  }, [location.pathname, location.search, location.hash, pathLang, navigate]);

  const navigateToLanguage = useCallback(
    (nextLang: Language) => {
      setPreferredLang(nextLang);
      saveLanguagePreference(nextLang);

      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('foidy-language-changed', { detail: { lang: nextLang } })
        );
      }

      if (pathLang && pathLang !== nextLang) {
        const nextPathname = buildLocalizedPath(location.pathname, nextLang);
        const cleanedSearch = stripLangQueryParam(location.search);
        navigate(`${nextPathname}${cleanedSearch}${location.hash}`, { replace: true });
      }
    },
    [pathLang, location.pathname, location.search, location.hash, navigate]
  );

  const setLanguage = useCallback(
    (newLang: Language) => {
      const normalized = normalizeLanguage(newLang) ?? 'ru';
      navigateToLanguage(normalized);
    },
    [navigateToLanguage]
  );

  const toggleLanguage = useCallback(() => {
    const next: Language = lang === 'ru' ? 'en' : 'ru';
    navigateToLanguage(next);
  }, [lang, navigateToLanguage]);

  const localizePath = useCallback(
    (path: string) => buildLocalizedPath(path, lang),
    [lang]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('data-lang', lang);

    const handleExternalChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ lang?: string }>;
      const extLang = normalizeLanguage(customEvent.detail?.lang);
      if (extLang && extLang !== lang) {
        setPreferredLang(extLang);
        saveLanguagePreference(extLang);
        if (pathLang && pathLang !== extLang) {
          const nextPathname = buildLocalizedPath(location.pathname, extLang);
          const cleanedSearch = stripLangQueryParam(location.search);
          navigate(`${nextPathname}${cleanedSearch}${location.hash}`, { replace: true });
        }
      }
    };

    window.addEventListener('foidy-language-changed', handleExternalChange);
    return () => {
      window.removeEventListener('foidy-language-changed', handleExternalChange);
    };
  }, [lang, pathLang, location.pathname, location.search, location.hash, navigate]);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>): string => {
      const dict = TRANSLATIONS[lang];
      const fallback = TRANSLATIONS.ru;

      const val = dict[key] ?? fallback[key];
      if (val === undefined) {
        return key;
      }

      if (params) {
        return val.replace(PARAM_PATTERN, (_, match: string) =>
          params[match] !== undefined ? String(params[match]) : `{${match}}`
        );
      }

      return val;
    },
    [lang]
  );

  const contextValue = useMemo(
    () => ({ lang, setLanguage, toggleLanguage, localizePath, t }),
    [lang, setLanguage, toggleLanguage, localizePath, t]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
