import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { stripLanguagePrefix } from '../utils/i18nRouting';

const ANCHOR_SCROLL_OPTIONS = {
  duration: 0.9,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
};

const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
]);

const safeDecodeHash = (hash: string): string => {
  const raw = hash.replace(/^#/, '');
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

export const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const startRafRef = useRef<(() => void) | null>(null);
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      smoothWheel: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;

    let lastAppliedScroll = lenis.actualScroll;
    let rafId = 0;
    let idleFrames = 0;
    let lastRafTime = 0;
    let measuredFrameMs = 8.33;
    let virtualTime = 1;

    lenis.raf(virtualTime);

    const stopRaf = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastRafTime = 0;
    };

    const raf = (time: number) => {
      rafId = 0;
      if (document.hidden) {
        lastRafTime = 0;
        return;
      }

      let dt: number;
      if (lastRafTime === 0) {
        dt = measuredFrameMs;
      } else {
        const rawDt = time - lastRafTime;
        if (rawDt >= 2 && rawDt <= 25) {
          measuredFrameMs = measuredFrameMs * 0.8 + rawDt * 0.2;
        }
        dt = Math.min(Math.max(rawDt, 0), 50);
      }
      lastRafTime = time;
      virtualTime += dt;

      if (!document.body.hasAttribute('data-scroll-locked')) {
        syncExternalScrollIfNeeded();
        lenis.raf(virtualTime);
      }

      if (lenis.isScrolling) {
        idleFrames = 0;
        rafId = requestAnimationFrame(raf);
      } else if (idleFrames < 30) {
        idleFrames++;
        rafId = requestAnimationFrame(raf);
      } else {
        lastRafTime = 0;
      }
    };

    const startRaf = () => {
      if (document.hidden) return;
      idleFrames = 0;
      if (rafId === 0) {
        rafId = requestAnimationFrame(raf);
      }
    };

    startRafRef.current = startRaf;

    const unsubscribeLenisScroll = lenis.on('scroll', () => {
      lastAppliedScroll = lenis.actualScroll;
    });

    const cancelSmoothInertia = () => {
      if (lenis.isStopped) return;
      lenis.stop();
      lenis.start();
      lastAppliedScroll = lenis.actualScroll;
      stopRaf();
    };

    const syncExternalScrollIfNeeded = () => {
      const currentScroll = lenis.actualScroll;
      if (lenis.isScrolling === 'smooth') {
        if (Math.abs(currentScroll - lastAppliedScroll) > 2) {
          cancelSmoothInertia();
        }
      } else {
        lastAppliedScroll = currentScroll;
      }
    };

    const handleScroll = () => {
      syncExternalScrollIfNeeded();
      if (lenis.isScrolling) {
        startRaf();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        lenis.isScrolling === 'smooth' &&
        event.clientX >= document.documentElement.clientWidth
      ) {
        cancelSmoothInertia();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) {
        startRaf();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRaf();
      } else if (lenis.isScrolling) {
        startRaf();
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href]');
      if (!anchor || anchor.hasAttribute('download')) return;

      const linkTarget = anchor.getAttribute('target');
      if (linkTarget && linkTarget !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      if (rawHref === '#') {
        event.preventDefault();
        lenis.scrollTo(0, ANCHOR_SCROLL_OPTIONS);
        startRaf();
        return;
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(
          anchor instanceof HTMLAnchorElement ? anchor.href : rawHref,
          window.location.href
        );
      } catch {
        return;
      }

      if (
        parsedUrl.origin !== window.location.origin ||
        parsedUrl.pathname !== window.location.pathname ||
        !parsedUrl.hash
      ) {
        return;
      }

      const targetId = safeDecodeHash(parsedUrl.hash);
      if (!targetId) return;

      const elem = document.getElementById(targetId);
      if (!elem) return;

      event.preventDefault();
      if (window.location.hash !== parsedUrl.hash) {
        window.history.pushState(
          null,
          '',
          parsedUrl.pathname + parsedUrl.search + parsedUrl.hash
        );
      }
      lenis.scrollTo(elem, ANCHOR_SCROLL_OPTIONS);
      startRaf();
    };

    window.addEventListener('wheel', startRaf, { passive: true });
    window.addEventListener('touchmove', startRaf, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      stopRaf();
      startRafRef.current = null;
      unsubscribeLenisScroll();
      window.removeEventListener('wheel', startRaf);
      window.removeEventListener('touchmove', startRaf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
      prevPathnameRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    const kickRaf = () => startRafRef.current?.();
    const logicalPath = stripLanguagePrefix(pathname);
    const prevLogicalPath =
      prevPathnameRef.current !== null ? stripLanguagePrefix(prevPathnameRef.current) : null;
    const isInitialMount = prevPathnameRef.current === null;
    const isOnlyLanguageSwitch =
      prevPathnameRef.current !== null &&
      prevPathnameRef.current !== pathname &&
      prevLogicalPath === logicalPath;
    const isRouteChange =
      prevPathnameRef.current !== null && prevLogicalPath !== logicalPath;
    prevPathnameRef.current = pathname;

    if (isOnlyLanguageSwitch) {
      return;
    }

    if (hash) {
      if (isRouteChange) {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true, force: true });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      }

      const targetId = safeDecodeHash(hash);
      let attempts = 0;
      const maxAttempts = 30;
      let timer: ReturnType<typeof setTimeout> | null = null;

      const tryScroll = () => {
        const elem = document.getElementById(targetId);
        if (elem) {
          if (lenisRef.current) {
            lenisRef.current.resize();
            lenisRef.current.scrollTo(elem, ANCHOR_SCROLL_OPTIONS);
            kickRaf();
          } else {
            elem.scrollIntoView({ behavior: 'smooth' });
          }
        } else if (attempts < maxAttempts) {
          attempts++;
          timer = setTimeout(tryScroll, 50);
        }
      };

      timer = setTimeout(tryScroll, 50);
      return () => {
        if (timer) clearTimeout(timer);
      };
    }

    if (isInitialMount) {
      return;
    }

    if (isRouteChange) {
      if (lenis) {
        lenis.scrollTo(0, { immediate: true, force: true });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    } else if (lenis) {
      lenis.scrollTo(0, ANCHOR_SCROLL_OPTIONS);
      kickRaf();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [pathname, hash, key]);

  return null;
};
