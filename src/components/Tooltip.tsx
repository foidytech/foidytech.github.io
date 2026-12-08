import React, { useEffect, useRef } from 'react';

const IGNORE_HOTKEYS = new Set([
  'клик', 'выбор', 'ссылка', 'звезда', 'полный', 'мини', 'стоп',
  'развернуть', 'сохранить', 'запись', 'лкм', 'пкм', 'клавиша',
  'анти-бан', '-10мс', '+10мс', 'двойной клик', 'esc', 'enter'
]);

export const Tooltip: React.FC = () => {
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover)').matches) {
      return;
    }

    const richTooltip = tooltipRef.current;
    if (!richTooltip) return;

    const tooltipText = richTooltip.querySelector('.tooltip-text') as HTMLSpanElement | null;
    const tooltipKbd = richTooltip.querySelector('.tooltip-kbd') as HTMLElement | null;
    if (!tooltipText || !tooltipKbd) return;

    let tooltipTimer: ReturnType<typeof setTimeout> | null = null;
    let activeTooltipTarget: HTMLElement | null = null;

    const hideTooltip = () => {
      if (tooltipTimer) {
        clearTimeout(tooltipTimer);
        tooltipTimer = null;
      }
      richTooltip.classList.remove('visible');
      activeTooltipTarget = null;
    };

    const showTooltipFor = (target: HTMLElement | null) => {
      if (!target) {
        hideTooltip();
        return;
      }

      const el = target.closest<HTMLElement>('[data-tooltip], [title]');
      if (!el) {
        hideTooltip();
        return;
      }

      if (el.hasAttribute('title') && !el.getAttribute('data-tooltip')) {
        const rawTitle = (el.getAttribute('title') || '').trim();
        el.removeAttribute('title');
        const match = rawTitle.match(/^(.*?)\s*\(([^)]+)\)$/);
        if (match) {
          el.setAttribute('data-tooltip', match[1]);
          if (!el.getAttribute('data-tooltip-hotkey')) {
            el.setAttribute('data-tooltip-hotkey', match[2]);
          }
        } else {
          el.setAttribute('data-tooltip', rawTitle);
        }
      } else if (el.hasAttribute('title')) {
        el.removeAttribute('title');
      }

      const text = el.getAttribute('data-tooltip');
      if (!text) {
        hideTooltip();
        return;
      }

      const hotkey = el.getAttribute('data-tooltip-hotkey') || '';

      if (activeTooltipTarget === el && richTooltip.classList.contains('visible')) {
        return;
      }

      activeTooltipTarget = el;
      if (tooltipTimer) clearTimeout(tooltipTimer);

      const isAlreadyVisible = richTooltip.classList.contains('visible');
      const delay = isAlreadyVisible ? 80 : 400;

      tooltipTimer = setTimeout(() => {
        if (activeTooltipTarget !== el) return;
        tooltipText.textContent = text;

        const cleanHotkey = hotkey.trim();
        const isValidHotkey =
          Boolean(cleanHotkey) && !IGNORE_HOTKEYS.has(cleanHotkey.toLowerCase());

        if (isValidHotkey) {
          tooltipKbd.textContent = cleanHotkey;
          tooltipKbd.classList.remove('hidden');
          tooltipKbd.style.display = 'inline-block';
        } else {
          tooltipKbd.textContent = '';
          tooltipKbd.classList.add('hidden');
          tooltipKbd.style.display = 'none';
        }

        richTooltip.classList.remove('hidden');

        const rect = el.getBoundingClientRect();
        const tipRect = richTooltip.getBoundingClientRect();

        let top = Math.round(rect.top - tipRect.height - 8);
        let left = Math.round(rect.left + rect.width / 2 - tipRect.width / 2);

        if (top < 8) {
          top = Math.round(rect.bottom + 8);
        }

        if (top + tipRect.height > window.innerHeight - 8) {
          top = Math.round(Math.max(8, window.innerHeight - tipRect.height - 8));
        }
        left = Math.round(Math.max(8, Math.min(window.innerWidth - tipRect.width - 8, left)));

        richTooltip.style.top = `${top}px`;
        richTooltip.style.left = `${left}px`;

        requestAnimationFrame(() => {
          richTooltip.classList.add('visible');
        });
      }, delay);
    };

    const handleMouseOver = (e: MouseEvent) => {
      showTooltipFor(e.target as HTMLElement);
    };

    const handleMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null;
      if (activeTooltipTarget && (!related || !activeTooltipTarget.contains(related))) {
        hideTooltip();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hideTooltip();
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('mousedown', hideTooltip);
    document.addEventListener('click', hideTooltip);
    document.addEventListener('wheel', hideTooltip, { passive: true });
    window.addEventListener('scroll', hideTooltip, { passive: true });
    window.addEventListener('blur', hideTooltip);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      if (tooltipTimer) clearTimeout(tooltipTimer);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mousedown', hideTooltip);
      document.removeEventListener('click', hideTooltip);
      document.removeEventListener('wheel', hideTooltip);
      window.removeEventListener('scroll', hideTooltip);
      window.removeEventListener('blur', hideTooltip);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={tooltipRef}
      id="rich-tooltip"
      className="rich-tooltip hidden"
      aria-hidden="true"
      role="tooltip"
    >
      <span className="tooltip-text"></span>
      <kbd className="tooltip-kbd hidden"></kbd>
    </div>
  );
};
