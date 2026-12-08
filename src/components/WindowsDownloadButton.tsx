import React, { Suspense, lazy, useState } from 'react';
import { Download, MonitorSmartphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useIsMobileDevice } from '../hooks/useIsMobileDevice';
import { getSiteOrigin } from './SEO';

const SendToPcDrawer = lazy(() => import('./SendToPcDrawer'));

export interface WindowsDownloadButtonProps {
  downloadUrl: string;
  productName: string;
  productIcon?: string;
  sharePath: string;
  fileName?: string;
  desktopLabel: string;
  mobileLabel?: string;
  className?: string;
  iconClassName?: string;
  openInNewTab?: boolean;
}

export const WindowsDownloadButton: React.FC<WindowsDownloadButtonProps> = ({
  downloadUrl,
  productName,
  productIcon,
  sharePath,
  fileName,
  desktopLabel,
  mobileLabel,
  className = '',
  iconClassName = 'w-4 h-4 shrink-0',
  openInNewTab = false,
}) => {
  const { localizePath, t } = useLanguage();
  const isMobile = useIsMobileDevice();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerLoaded, setDrawerLoaded] = useState(false);

  if (!isMobile) {
    return (
      <a
        href={downloadUrl}
        {...(openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={className}
      >
        <Download className={iconClassName} />
        <span>{desktopLabel}</span>
      </a>
    );
  }

  const shareUrl = `${getSiteOrigin()}${localizePath(sharePath)}`;

  const handleOpen = () => {
    if (!drawerLoaded) {
      setDrawerLoaded(true);
    }
    setDrawerOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className={className}
      >
        <MonitorSmartphone className={iconClassName} />
        <span>{mobileLabel ?? t('mobile_pc.btn_send')}</span>
      </button>

      {drawerLoaded && (
        <Suspense fallback={null}>
          <SendToPcDrawer
            open={drawerOpen}
            onOpenChange={setDrawerOpen}
            productName={productName}
            productIcon={productIcon}
            shareUrl={shareUrl}
            downloadUrl={downloadUrl}
            fileName={fileName}
          />
        </Suspense>
      )}
    </>
  );
};
