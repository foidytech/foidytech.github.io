import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Drawer } from 'vaul';
import { ArrowUpRight, Github, MonitorSmartphone, Send } from 'lucide-react';
import type { Language } from '../locales/translations';
import { useLanguage } from '../context/LanguageContext';
import { getSiteOrigin } from './SEO';
import { SendToPcDrawer } from './SendToPcDrawer';

export interface MobileNavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active: boolean;
}

interface MobileNavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: Language;
  items: MobileNavItem[];
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  open,
  onOpenChange,
  lang,
  items,
}) => {
  const { t } = useLanguage();
  const location = useLocation();
  const [sendToPcOpen, setSendToPcOpen] = useState(false);
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const currentPageUrl = `${getSiteOrigin()}${location.pathname}${location.search}${location.hash}`;

  const handleOpenSendToPc = () => {
    onOpenChange(false);
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }
    openTimerRef.current = window.setTimeout(() => {
      setSendToPcOpen(true);
      openTimerRef.current = null;
    }, 120);
  };

  return (
    <>
      <Drawer.Root
        open={open}
        onOpenChange={onOpenChange}
        noBodyStyles
        preventScrollRestoration
      >
        <Drawer.Portal>
          <Drawer.Overlay
            data-lenis-prevent
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] md:hidden"
          />
          <Drawer.Content
            data-lenis-prevent
            className="fixed inset-x-0 bottom-0 z-50 md:hidden flex flex-col rounded-t-2xl border-t border-border bg-popover text-popover-foreground shadow-[0_-16px_48px_rgba(0,0,0,0.65)] outline-none max-h-[85dvh] pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]"
          >
            <div className="pt-3 pb-1 flex justify-center shrink-0">
              <Drawer.Handle className="!w-10 !h-1 !bg-muted-foreground/40 rounded-full" />
            </div>

            <Drawer.Title className="sr-only">
              {lang === 'ru' ? 'Навигация' : 'Navigation'}
            </Drawer.Title>
            <Drawer.Description className="sr-only">
              {lang === 'ru'
                ? 'Основное меню навигации по сайту'
                : 'Primary site navigation menu'}
            </Drawer.Description>

            <nav
              aria-label="Mobile Navigation"
              className="px-4 pt-3 space-y-1.5 overflow-y-auto overscroll-contain"
            >
              {items.map(({ to, label, icon: Icon, active }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => onOpenChange(false)}
                  className={`min-h-[48px] px-3.5 py-3 rounded-xl flex items-center gap-3 text-sm select-none active:scale-[0.98] transition-[transform,background-color,border-color,color] duration-150 ease-out ${
                    active
                      ? 'bg-accent/80 text-foreground font-medium border border-border'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent/40 active:bg-accent/60 border border-transparent'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  />
                  <span>{label}</span>
                </Link>
              ))}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleOpenSendToPc}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl border border-border/80 bg-card/60 hover:bg-accent/60 active:scale-[0.98] transition-[transform,background-color,border-color] duration-150 flex items-center gap-3 text-xs font-medium text-foreground select-none"
                >
                  <MonitorSmartphone className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span>{t('mobile_pc.btn_save_page')}</span>
                </button>
              </div>

              <div className="pt-3 mt-3 border-t border-border/70 flex items-center justify-between px-1">
                <div className="flex items-center gap-1">
                  <a
                    href="https://github.com/foidy"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onOpenChange(false)}
                    className="min-h-[44px] px-2.5 inline-flex items-center gap-2 rounded-lg text-xs text-muted-foreground hover:text-foreground active:bg-accent/50 transition-surface select-none"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                  <a
                    href="https://telegram.me/+RqzHVsFsISEyYWEy"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onOpenChange(false)}
                    className="min-h-[44px] px-2.5 inline-flex items-center gap-2 rounded-lg text-xs text-muted-foreground hover:text-foreground active:bg-accent/50 transition-surface select-none"
                  >
                    <Send className="w-4 h-4" />
                    <span>Telegram</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
                <span className="px-2.5 text-xs font-mono text-muted-foreground select-none">
                  {lang === 'ru' ? 'Русский' : 'English'}
                </span>
              </div>
            </nav>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      <SendToPcDrawer
        open={sendToPcOpen}
        onOpenChange={setSendToPcOpen}
        productName="Foidy Technologies"
        productIcon="assets/logo.png"
        shareUrl={currentPageUrl}
        isGeneralPage
      />
    </>
  );
};

export default MobileNavDrawer;
