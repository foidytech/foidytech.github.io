import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { SEO } from '../components/SEO';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  const { localizePath, t } = useLanguage();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(localizePath('/'));
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-16rem)] flex items-center justify-center py-20 px-6">
      <SEO
        title={t('notfound.seo_title')}
        description={t('notfound.seo_desc')}
        canonicalPath="/404"
        noIndex
      />
      <div className="max-w-md w-full text-center space-y-6">
        <div className="text-7xl sm:text-8xl font-bold tracking-normal text-foreground/20 select-none leading-none">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            {t('notfound.title')}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {t('notfound.desc')}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to={localizePath('/')}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:opacity-90 active:opacity-80 rounded-md transition-surface focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Home className="w-4 h-4" />
            <span>{t('notfound.go_home')}</span>
          </Link>

          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/60 rounded-md border border-border/60 transition-surface focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('notfound.go_back')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
