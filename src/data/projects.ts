import { Language } from '../locales/translations';

export type ProjectCategory = 'all' | 'desktop' | 'web';

export interface ProjectItem {
  id: string;
  name: string;
  category: 'desktop' | 'web';
  categoryLabel: string;
  tagline: string;
  description: string;
  icon: string;
  badge?: string;
  techStack: string[];
  link: string;
  isExternal?: boolean;
  status: string;
}

const LOCALIZED_PROJECTS: Record<Language, ProjectItem[]> = {
  ru: [
    {
      id: 'foidyhub',
      name: 'FoidyHub',
      category: 'desktop',
      categoryLabel: 'Десктоп',
      tagline: 'Центральный хаб и каталог утилит',
      description: 'Единый центр для запуска, настройки и обновления всех десктопных утилит Foidy в одном окне',
      icon: 'assets/icons/foidyhub.png',
      badge: 'Популярное',
      techStack: ['Windows', 'Локально', 'Без телеметрии'],
      link: '/foidyhub',
      status: 'Релиз v1.0.0'
    },
    {
      id: 'openway',
      name: 'Foidy OpenWay',
      category: 'desktop',
      categoryLabel: 'Десктоп',
      tagline: 'Стабильный доступ при фильтрации (DPI)',
      description: 'Стабильный доступ к веб-сервисам и играм при фильтрации (DPI): автоподбор, антиреклама, DNS и прокси Telegram',
      icon: 'assets/icons/openway.webp',
      badge: 'Новое',
      techStack: ['Windows', 'Без телеметрии', 'Open Source'],
      link: '/openway',
      status: 'Релиз v1.0.0'
    },
    {
      id: 'autoclicker',
      name: 'Foidy AutoClicker',
      category: 'desktop',
      categoryLabel: 'Десктоп',
      tagline: 'Автокликер для мыши и клавиатуры',
      description: 'Удобный автокликер для мыши и клавиатуры с настройкой интервалов и повторов',
      icon: 'assets/icons/autoclicker.webp',
      techStack: ['Windows', 'FoidyHub', 'Автоматизация'],
      link: '/foidyhub/autoclicker',
      status: 'Релиз v1.0.0'
    },
    {
      id: 'aligna',
      name: 'Foidy Aligna',
      category: 'desktop',
      categoryLabel: 'Десктоп',
      tagline: 'Экранная линейка и пипетка цвета',
      description: 'Точная экранная линейка для измерения расстояний, выравнивания и подбора цвета',
      icon: 'assets/icons/aligna.webp',
      techStack: ['Windows', 'FoidyHub', 'Дизайн'],
      link: '/foidyhub/aligna',
      status: 'Релиз v1.0.0'
    },
    {
      id: 'search',
      name: 'Foidy Search',
      category: 'desktop',
      categoryLabel: 'Десктоп',
      tagline: 'Быстрый поиск файлов и папок',
      description: 'Молниеносный локальный поиск файлов и папок на ПК',
      icon: 'assets/icons/search.webp',
      techStack: ['Windows', 'FoidyHub', 'Поиск'],
      link: '/foidyhub/search',
      status: 'Релиз v1.0.0'
    },
    {
      id: 'foidylab',
      name: 'FoidyLab',
      category: 'web',
      categoryLabel: 'Веб-решения',
      tagline: 'Инженерная лаборатория в браузере',
      description: 'Веб-сервис в браузере для инженерных расчётов и анализа',
      icon: 'assets/icons/foidylab.webp',
      badge: 'Онлайн',
      techStack: ['Браузер', 'Расчёты', 'Онлайн'],
      link: 'https://foidylab.vercel.app',
      isExternal: true,
      status: 'Доступно онлайн'
    },
    {
      id: 'foidy-site',
      name: 'Портал Foidy Technologies',
      category: 'web',
      categoryLabel: 'Веб-решения',
      tagline: 'Официальный веб-сайт и витрина решений',
      description: 'Официальный веб-портал Foidy Technologies с каталогом решений и без внешних трекеров',
      icon: 'assets/logo.png',
      techStack: ['Веб-сайт', 'Дизайн', 'Без трекеров'],
      link: '/',
      status: 'В продакшене'
    }
  ],
  en: [
    {
      id: 'foidyhub',
      name: 'FoidyHub',
      category: 'desktop',
      categoryLabel: 'Desktop',
      tagline: 'Central hub & utility launcher',
      description: 'Unified desktop center for launching, configuring, and updating all Foidy utilities in one window',
      icon: 'assets/icons/foidyhub.png',
      badge: 'Popular',
      techStack: ['Windows', 'Offline', 'No Telemetry'],
      link: '/foidyhub',
      status: 'Release v1.0.0'
    },
    {
      id: 'openway',
      name: 'Foidy OpenWay',
      category: 'desktop',
      categoryLabel: 'Desktop',
      tagline: 'Stable access under DPI filtering',
      description: 'Stable access to web services and games under DPI filtering: ISP auto-tuning, adblocker, DNS, and Telegram proxy',
      icon: 'assets/icons/openway.webp',
      badge: 'New',
      techStack: ['Windows', 'Zero Telemetry', 'Open Source'],
      link: '/openway',
      status: 'Release v1.0.0'
    },
    {
      id: 'autoclicker',
      name: 'Foidy AutoClicker',
      category: 'desktop',
      categoryLabel: 'Desktop',
      tagline: 'Mouse & keyboard autoclicker',
      description: 'Convenient mouse and keyboard autoclicker with flexible intervals and repeat controls',
      icon: 'assets/icons/autoclicker.webp',
      techStack: ['Windows', 'FoidyHub', 'Automation'],
      link: '/foidyhub/autoclicker',
      status: 'Release v1.0.0'
    },
    {
      id: 'aligna',
      name: 'Foidy Aligna',
      category: 'desktop',
      categoryLabel: 'Desktop',
      tagline: 'Screen ruler and color picker',
      description: 'Precision on-screen ruler for measuring distances, aligning elements, and picking colors',
      icon: 'assets/icons/aligna.webp',
      techStack: ['Windows', 'FoidyHub', 'Design'],
      link: '/foidyhub/aligna',
      status: 'Release v1.0.0'
    },
    {
      id: 'search',
      name: 'Foidy Search',
      category: 'desktop',
      categoryLabel: 'Desktop',
      tagline: 'Fast file and folder search',
      description: 'Lightning-fast local file and folder search for PC',
      icon: 'assets/icons/search.webp',
      techStack: ['Windows', 'FoidyHub', 'Search'],
      link: '/foidyhub/search',
      status: 'Release v1.0.0'
    },
    {
      id: 'foidylab',
      name: 'FoidyLab',
      category: 'web',
      categoryLabel: 'Web Solutions',
      tagline: 'Browser-based engineering laboratory',
      description: 'Browser-based web service for engineering calculations and analysis',
      icon: 'assets/icons/foidylab.webp',
      badge: 'Online',
      techStack: ['Browser', 'Calculations', 'Online'],
      link: 'https://foidylab.vercel.app',
      isExternal: true,
      status: 'Available Online'
    },
    {
      id: 'foidy-site',
      name: 'Foidy Technologies Portal',
      category: 'web',
      categoryLabel: 'Web Solutions',
      tagline: 'Official website & solutions showcase',
      description: 'Official Foidy Technologies web portal with a solutions catalog and zero external trackers',
      icon: 'assets/logo.png',
      techStack: ['Website', 'Design', 'Zero Trackers'],
      link: '/',
      status: 'In Production'
    }
  ]
};

export const getProjectsList = (lang: Language = 'ru'): ProjectItem[] => {
  return LOCALIZED_PROJECTS[lang] || LOCALIZED_PROJECTS.ru;
};
