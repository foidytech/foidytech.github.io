import type { Language } from '../locales/translations';

export const SUPPORTED_LANGUAGES: readonly Language[] = ['ru', 'en'] as const;
export const LANGUAGE_STORAGE_KEY = 'foidy_language';

export function isSupportedLanguage(val: unknown): val is Language {
  return val === 'ru' || val === 'en';
}

export function normalizeLanguage(val: unknown): Language | null {
  if (!val) return null;
  const str = String(val).trim().toLowerCase();
  if (str === 'en' || str === 'english' || str.startsWith('en-')) return 'en';
  if (str === 'ru' || str === 'russian' || str.startsWith('ru-')) return 'ru';
  return null;
}

export function extractLanguageFromPath(pathname: string): Language | null {
  const match = pathname.match(/^\/(ru|en)(?:\/|$)/i);
  if (!match) return null;
  const code = match[1].toLowerCase();
  return isSupportedLanguage(code) ? code : null;
}

export function stripLanguagePrefix(pathname: string): string {
  const normalized = pathname || '/';
  const stripped = normalized.replace(/^\/(ru|en)(?=\/|$)/i, '');
  if (!stripped || stripped === '/') return '/';
  return stripped.length > 1 ? stripped.replace(/\/+$/, '') : stripped;
}

export function buildLocalizedPath(path: string, lang: Language): string {
  if (!path) return `/${lang}`;

  if (
    path.startsWith('#') ||
    /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(path)
  ) {
    return path;
  }

  const hashIdx = path.indexOf('#');
  const withoutHash = hashIdx >= 0 ? path.slice(0, hashIdx) : path;
  const hashPart = hashIdx >= 0 ? path.slice(hashIdx) : '';

  const queryIdx = withoutHash.indexOf('?');
  const rawPathname = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;
  const queryPart = queryIdx >= 0 ? withoutHash.slice(queryIdx) : '';

  const ensuredLeading = rawPathname.startsWith('/') ? rawPathname : `/${rawPathname}`;
  const stripped = stripLanguagePrefix(ensuredLeading);
  const localizedPathname = stripped === '/' ? `/${lang}` : `/${lang}${stripped}`;

  return `${localizedPathname}${queryPart}${hashPart}`;
}

export function getSavedLanguage(): Language | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return normalizeLanguage(saved);
  } catch {
    return null;
  }
}

export function saveLanguagePreference(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    return;
  }
}

export function getLanguageFromQuery(search: string): Language | null {
  if (!search) return null;
  try {
    const params = new URLSearchParams(search);
    return normalizeLanguage(params.get('lang'));
  } catch {
    return null;
  }
}

export function stripLangQueryParam(search: string): string {
  if (!search) return '';
  try {
    const params = new URLSearchParams(search);
    if (!params.has('lang')) return search;
    params.delete('lang');
    const serialized = params.toString();
    return serialized ? `?${serialized}` : '';
  } catch {
    return search;
  }
}

export function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') return 'ru';

  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : navigator.language
      ? [navigator.language]
      : [];

  if (candidates.length === 0) return 'ru';

  for (const raw of candidates) {
    const code = String(raw).trim().toLowerCase();
    if (code === 'ru' || code.startsWith('ru-')) return 'ru';
    if (code === 'en' || code.startsWith('en-')) return 'en';
  }

  return 'en';
}

export function resolvePreferredLanguage(search = ''): Language {
  const queryLang = getLanguageFromQuery(search);
  if (queryLang) return queryLang;

  const savedLang = getSavedLanguage();
  if (savedLang) return savedLang;

  return detectBrowserLanguage();
}
