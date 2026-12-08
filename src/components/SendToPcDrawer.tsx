import React, { useEffect, useMemo, useState } from 'react';
import { Drawer } from 'vaul';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MonitorSmartphone,
  Send,
  Share2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getAssetUrl } from '../utils/assets';

export interface SendToPcDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productName: string;
  productIcon?: string;
  shareUrl: string;
  downloadUrl?: string;
  fileName?: string;
  isGeneralPage?: boolean;
}

export const SendToPcDrawer: React.FC<SendToPcDrawerProps> = ({
  open,
  onOpenChange,
  productName,
  productIcon,
  shareUrl,
  downloadUrl,
  fileName = 'installer.exe',
  isGeneralPage = false,
}) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  useEffect(() => {
    if (!open) {
      setCopied(false);
    }
  }, [open]);

  const shareMessage = useMemo(
    () => t('mobile_pc.share_text', { name: productName }),
    [t, productName]
  );

  const telegramShareHref = useMemo(() => {
    const params = new URLSearchParams({
      url: shareUrl,
      text: shareMessage,
    });
    return `https://t.me/share/url?${params.toString()}`;
  }, [shareUrl, shareMessage]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(shareMessage);
    const body = encodeURIComponent(`${shareMessage}\n\n${shareUrl}`);
    return `mailto:?subject=${subject}&body=${body}`;
  }, [shareMessage, shareUrl]);

  const displayUrl = useMemo(
    () => shareUrl.replace(/^https?:\/\//, ''),
    [shareUrl]
  );

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      return;
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: productName,
        text: shareMessage,
        url: shareUrl,
      });
    } catch {
      return;
    }
  };

  return (
    <Drawer.Root
      open={open}
      onOpenChange={onOpenChange}
      noBodyStyles
      preventScrollRestoration
    >
      <Drawer.Portal>
        <Drawer.Overlay
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px]"
        />
        <Drawer.Content
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 z-50 flex flex-col rounded-t-2xl border-t border-border bg-popover text-popover-foreground shadow-[0_-16px_48px_rgba(0,0,0,0.65)] outline-none max-h-[88dvh] pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))]"
        >
          <div className="pt-3 pb-1 flex justify-center shrink-0">
            <Drawer.Handle className="!w-10 !h-1 !bg-muted-foreground/40 rounded-full" />
          </div>

          <div className="px-5 pt-3 pb-1 overflow-y-auto overscroll-contain space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl border border-border bg-background p-2 flex items-center justify-center shrink-0">
                {productIcon ? (
                  <img
                    src={getAssetUrl(productIcon)}
                    alt=""
                    width={28}
                    height={28}
                    draggable={false}
                    className="w-full h-full object-contain select-none"
                  />
                ) : (
                  <MonitorSmartphone className="w-5 h-5 text-foreground/85" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <Drawer.Title className="text-base font-semibold tracking-tight text-foreground">
                    {productName}
                  </Drawer.Title>
                  <span className="text-[10px] px-1.5 py-0.5 rounded border border-border bg-secondary text-secondary-foreground font-mono">
                    {t('mobile_pc.drawer_badge')}
                  </span>
                </div>
                <Drawer.Description className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {isGeneralPage
                    ? t('mobile_pc.drawer_page_desc')
                    : t('mobile_pc.drawer_desc')}
                </Drawer.Description>
              </div>
            </div>

            <div className="px-3 py-2 rounded-lg border border-border/80 bg-background/70 flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-muted-foreground truncate">
                {displayUrl}
              </span>
            </div>

            <div className="space-y-2">
              <a
                href={telegramShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.985] transition-[transform,opacity] duration-150 flex items-center justify-between gap-3 select-none"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Send className="w-4 h-4 shrink-0" />
                  <div className="text-left min-w-0">
                    <span className="block text-sm font-medium leading-tight">
                      {t('mobile_pc.action_telegram')}
                    </span>
                    <span className="block text-[11px] text-primary-foreground/75 leading-tight mt-0.5 truncate">
                      {t('mobile_pc.action_telegram_hint')}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 shrink-0 opacity-70" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-border bg-card/70 hover:bg-accent active:scale-[0.985] transition-[transform,background-color,border-color] duration-150 flex items-center justify-between gap-3 text-sm font-medium text-foreground select-none"
              >
                <span className="inline-flex items-center gap-3">
                  {copied ? (
                    <Check className="w-4 h-4 text-[hsl(var(--success))]" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                  <span>
                    {copied ? t('mobile_pc.action_copied') : t('mobile_pc.action_copy')}
                  </span>
                </span>
              </button>

              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-border bg-card/40 hover:bg-accent active:scale-[0.985] transition-[transform,background-color,border-color] duration-150 flex items-center gap-3 text-sm font-medium text-foreground select-none"
                >
                  <Share2 className="w-4 h-4 text-muted-foreground" />
                  <span>{t('mobile_pc.action_share')}</span>
                </button>
              )}

              <a
                href={mailtoHref}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-border bg-card/40 hover:bg-accent active:scale-[0.985] transition-[transform,background-color,border-color] duration-150 flex items-center gap-3 text-sm font-medium text-foreground select-none"
              >
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{t('mobile_pc.action_email')}</span>
              </a>
            </div>

            {downloadUrl && (
              <div className="pt-2 border-t border-border/70 text-center">
                <a
                  href={downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onOpenChange(false)}
                  className="inline-flex items-center justify-center gap-1.5 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-surface"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t('mobile_pc.download_anyway', { file: fileName })}</span>
                </a>
              </div>
            )}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default SendToPcDrawer;
