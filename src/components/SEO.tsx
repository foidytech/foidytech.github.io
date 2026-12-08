import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { buildLocalizedPath, SUPPORTED_LANGUAGES } from '../utils/i18nRouting';

export interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article' | 'product';
  keywords?: string;
  image?: string;
  noIndex?: boolean;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export const DEFAULT_ORIGIN = 'https://foidytech.github.io';
const DEFAULT_IMAGE = `${DEFAULT_ORIGIN}/assets/logo.png`;
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const getSiteOrigin = (): string =>
  typeof window !== 'undefined' && window.location.origin
    ? window.location.origin
    : DEFAULT_ORIGIN;

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  canonicalPath = '',
  ogType = 'website',
  keywords,
  image = DEFAULT_IMAGE,
  noIndex = false,
  schema,
}) => {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = title;

    const updateMeta = (
      selector: string,
      keyName: string,
      keyValue: string,
      contentValue: string
    ) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(keyName, keyValue);
        document.head.appendChild(element);
      }
      element.content = contentValue;
    };

    const setAlternateLink = (hreflang: string, href: string) => {
      let link = document.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${hreflang}"]`
      );
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = hreflang;
        document.head.appendChild(link);
      }
      link.href = href;
    };

    const removeAlternateLinks = () => {
      document
        .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')
        .forEach((node) => node.remove());
    };

    updateMeta('meta[name="description"]', 'name', 'description', description);
    updateMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, nofollow' : DEFAULT_ROBOTS
    );
    if (keywords) {
      updateMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : DEFAULT_ORIGIN;

    const localizedCanonicalPath = canonicalPath
      ? buildLocalizedPath(canonicalPath, lang)
      : '';
    const fullCanonicalUrl = localizedCanonicalPath
      ? `${origin}${localizedCanonicalPath}`
      : typeof window !== 'undefined'
        ? window.location.href.split('?')[0].split('#')[0]
        : `${DEFAULT_ORIGIN}/${lang}`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = fullCanonicalUrl;

    if (!noIndex && canonicalPath) {
      for (const localeCode of SUPPORTED_LANGUAGES) {
        setAlternateLink(localeCode, `${origin}${buildLocalizedPath(canonicalPath, localeCode)}`);
      }
      setAlternateLink('x-default', `${origin}${buildLocalizedPath(canonicalPath, 'en')}`);
    } else {
      removeAlternateLinks();
    }

    const ogLocale = lang === 'en' ? 'en_US' : 'ru_RU';
    const ogAlternateLocale = lang === 'en' ? 'ru_RU' : 'en_US';
    const resolvedImage = image.startsWith('http')
      ? image
      : `${origin}/${image.replace(/^\.?\//, '')}`;

    updateMeta('meta[property="og:title"]', 'property', 'og:title', title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
    updateMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    updateMeta('meta[property="og:url"]', 'property', 'og:url', fullCanonicalUrl);
    updateMeta('meta[property="og:locale"]', 'property', 'og:locale', ogLocale);
    updateMeta(
      'meta[property="og:locale:alternate"]',
      'property',
      'og:locale:alternate',
      ogAlternateLocale
    );
    updateMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage);

    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    updateMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage);

    const SCRIPT_ID = 'route-jsonld-schema';
    let scriptTag = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (schema) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = SCRIPT_ID;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.text = JSON.stringify(schema, null, 2);
    } else if (scriptTag) {
      scriptTag.remove();
    }

    return () => {
      const existingScript = document.getElementById(SCRIPT_ID);
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [lang, title, description, canonicalPath, ogType, keywords, image, noIndex, schema]);

  return null;
};
