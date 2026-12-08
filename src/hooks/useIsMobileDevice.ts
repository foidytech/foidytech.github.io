import { useEffect, useState } from 'react';

interface NavigatorUAData {
  mobile?: boolean;
}

function detectMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const ua = navigator.userAgent || '';
  if (/Windows NT/i.test(ua) && !/Phone|Mobile/i.test(ua)) {
    return false;
  }

  const uaData = (navigator as Navigator & { userAgentData?: NavigatorUAData }).userAgentData;
  if (typeof uaData?.mobile === 'boolean') {
    if (uaData.mobile) return true;
  }

  if (/Android|iPhone|iPad|iPod|IEMobile|Opera Mini|BlackBerry|Mobile/i.test(ua)) {
    return true;
  }

  if (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) {
    return true;
  }

  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const isCompactViewport = window.matchMedia('(max-width: 1024px)').matches;
  return isCoarsePointer && isCompactViewport;
}

export function useIsMobileDevice(): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => detectMobileDevice());

  useEffect(() => {
    const sync = () => setIsMobile(detectMobileDevice());
    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const viewportQuery = window.matchMedia('(max-width: 1024px)');

    sync();
    pointerQuery.addEventListener('change', sync);
    viewportQuery.addEventListener('change', sync);

    return () => {
      pointerQuery.removeEventListener('change', sync);
      viewportQuery.removeEventListener('change', sync);
    };
  }, []);

  return isMobile;
}
