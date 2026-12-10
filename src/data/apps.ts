import { Language } from '../locales/translations';

export interface FeatureItem {
  title: string;
  text: string;
}

export interface AppDetail {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  icon: string;
  badge?: string;
  specs: {
    platform: string;
    ram: string;
    offline: string;
  };
  features: FeatureItem[];
  githubUrl?: string;
}

interface LocalizedAppData {
  ru: Record<string, AppDetail>;
  en: Record<string, AppDetail>;
}

const LOCALIZED_APPS: LocalizedAppData = {
  ru: {
    autoclicker: {
      id: 'autoclicker',
      name: 'Foidy AutoClicker',
      tagline: 'Автокликер для Windows',
      description: 'Удобный автокликер для мыши и клавиатуры с настройкой интервалов и повторов',
      category: 'Инструменты',
      icon: 'assets/icons/autoclicker.webp',
      badge: 'популярное',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Низкая нагрузка',
        offline: 'Локально'
      },
      features: [
        {
          title: 'Настройка интервалов',
          text: 'Фиксированный или случайный интервал от миллисекунд до часов'
        },
        {
          title: 'Случайные задержки',
          text: 'Небольшой разброс пауз между нажатиями для игр и тестов'
        },
        {
          title: 'Глобальные горячие клавиши',
          text: 'Запуск и остановка выбранной клавишей, даже когда окно в трее'
        },
        {
          title: 'Мышь и клавиатура',
          text: 'Левая или правая кнопка мыши либо любая клавиша клавиатуры'
        },
        {
          title: 'Лимит повторов',
          text: 'Бесконечный режим или остановка после заданного числа нажатий'
        },
        {
          title: 'Мини-режим',
          text: 'Компактное окно поверх других программ для быстрого управления'
        }
      ],
      githubUrl: 'https://github.com/foidy/foidy-hub-apps'
    },

    aligna: {
      id: 'aligna',
      name: 'Foidy Aligna',
      tagline: 'Экранная линейка и пипетка цвета',
      description: 'Точная экранная линейка для измерения расстояний, выравнивания и подбора цвета',
      category: 'Инструменты',
      icon: 'assets/icons/aligna.webp',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Низкая нагрузка',
        offline: 'Локально'
      },
      features: [
        {
          title: 'Точные замеры',
          text: 'Измерение расстояний и размеров прямо на экране с точностью до пикселя'
        },
        {
          title: 'Поиск границ',
          text: 'Автоматическое определение краёв и отступов между элементами'
        },
        {
          title: 'Пипетка цвета',
          text: 'Захват цвета любой точки экрана в HEX, RGB, HSL, HSV и CMYK'
        },
        {
          title: 'Экранная лупа',
          text: 'Увеличение области под курсором для наведения на мелкие элементы'
        },
        {
          title: 'Горячие клавиши',
          text: 'Быстрый вызов линейки и пипетки без переключения окон'
        },
        {
          title: 'Поверх всех окон',
          text: 'Замеры отображаются прямо поверх открытых программ'
        }
      ],
      githubUrl: 'https://github.com/foidy/foidy-hub-apps'
    },

    openway: {
      id: 'openway',
      name: 'Foidy OpenWay',
      tagline: 'Стабильный доступ при фильтрации пакетов (DPI)',
      description: 'Стабильный доступ к веб-сервисам и играм при фильтрации (DPI): автоподбор, антиреклама, DNS и прокси Telegram',
      category: 'Инструменты',
      icon: 'assets/icons/openway.webp',
      badge: 'новое',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Низкая нагрузка',
        offline: 'Без смены IP'
      },
      features: [
        {
          title: 'Автоподбор под провайдера',
          text: 'В один клик тестирует профили и выбирает оптимальный вариант под вашу сеть без ручной настройки'
        },
        {
          title: 'Списки сервисов и исключений',
          text: 'Готовые категории сайтов и игр, свои ссылки и файлы; банки, Госуслуги и локальные сети работают напрямую'
        },
        {
          title: 'Антиреклама, DoH и прокси Telegram',
          text: 'Локальная фильтрация рекламы, защищённый DNS, встроенный прокси для Telegram Desktop и диагностика сети'
        }
      ],
      githubUrl: 'https://github.com/foidy/OpenWay'
    },

    search: {
      id: 'search',
      name: 'Foidy Search',
      tagline: 'Быстрый поиск файлов и папок',
      description: 'Молниеносный локальный поиск файлов и папок на ПК',
      category: 'Система',
      icon: 'assets/icons/search.webp',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Низкая нагрузка',
        offline: 'Локально'
      },
      features: [
        {
          title: 'Мгновенный поиск',
          text: 'Результаты появляются по мере ввода запроса'
        },
        {
          title: 'Фильтры',
          text: 'Отбор по папкам, документам, изображениям, видео, архивам и размеру'
        },
        {
          title: 'Предпросмотр',
          text: 'Просмотр текста, изображений и свойств файла прямо в окне поиска'
        },
        {
          title: 'Вызов из любого окна',
          text: 'Открытие и скрытие поиска по глобальной горячей клавише'
        },
        {
          title: 'Действия с файлами',
          text: 'Открытие, копирование пути, переименование и переход к папке'
        },
        {
          title: 'Работа в трее',
          text: 'Сворачивание в трей, выбор дисков и папок-исключений'
        }
      ],
      githubUrl: 'https://github.com/foidy/foidy-hub-apps'
    }
  },

  en: {
    autoclicker: {
      id: 'autoclicker',
      name: 'Foidy AutoClicker',
      tagline: 'AutoClicker for Windows',
      description: 'Convenient mouse and keyboard autoclicker with flexible intervals and repeat controls',
      category: 'Tools',
      icon: 'assets/icons/autoclicker.webp',
      badge: 'popular',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Low load',
        offline: 'Offline'
      },
      features: [
        {
          title: 'Interval Timing',
          text: 'Fixed or randomized intervals from milliseconds to hours'
        },
        {
          title: 'Random Delays',
          text: 'Slight interval jitter for games and testing'
        },
        {
          title: 'Global Hotkeys',
          text: 'Start and stop with a chosen key, even when minimized to tray'
        },
        {
          title: 'Mouse & Keyboard',
          text: 'Left or right mouse button, or any keyboard key'
        },
        {
          title: 'Repeat Limit',
          text: 'Run continuously or stop after a set number of clicks'
        },
        {
          title: 'Mini Mode',
          text: 'Compact floating window on top of other apps'
        }
      ],
      githubUrl: 'https://github.com/foidy/foidy-hub-apps'
    },

    aligna: {
      id: 'aligna',
      name: 'Foidy Aligna',
      tagline: 'Screen ruler and color picker',
      description: 'Precision on-screen ruler for measuring distances, aligning elements, and picking colors',
      category: 'Tools',
      icon: 'assets/icons/aligna.webp',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Low load',
        offline: 'Offline'
      },
      features: [
        {
          title: 'Pixel Measurements',
          text: 'Measure distances and element sizes directly on screen'
        },
        {
          title: 'Boundary Detection',
          text: 'Automatically detect edges and spacing between elements'
        },
        {
          title: 'Color Eyedropper',
          text: 'Pick any screen color in HEX, RGB, HSL, HSV, and CMYK'
        },
        {
          title: 'Screen Magnifier',
          text: 'Zoom in around the cursor for fine alignment'
        },
        {
          title: 'Hotkeys',
          text: 'Open ruler and color tools without switching windows'
        },
        {
          title: 'Always on Top',
          text: 'Overlay measurements directly over active windows'
        }
      ],
      githubUrl: 'https://github.com/foidy/foidy-hub-apps'
    },

    openway: {
      id: 'openway',
      name: 'Foidy OpenWay',
      tagline: 'Stable access under packet-level filtering (DPI)',
      description: 'Stable access to web services and games under DPI filtering: ISP auto-tuning, adblocker, DNS, and Telegram proxy',
      category: 'Tools',
      icon: 'assets/icons/openway.webp',
      badge: 'new',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Low load',
        offline: 'Keeps real IP'
      },
      features: [
        {
          title: 'ISP Auto-Tuning',
          text: 'Benchmarks profiles and selects the best setup for your connection in one click without manual configuration'
        },
        {
          title: 'Site & Exclusion Lists',
          text: 'Built-in web service and game categories, custom domains, and files; banking and local networks stay direct'
        },
        {
          title: 'AdBlocker, DoH & Telegram Proxy',
          text: 'Local ad filtering, optional DNS-over-HTTPS, built-in Telegram Desktop proxy, and network diagnostics'
        }
      ],
      githubUrl: 'https://github.com/foidy/OpenWay'
    },

    search: {
      id: 'search',
      name: 'Foidy Search',
      tagline: 'Fast file and folder search',
      description: 'Lightning-fast local file and folder search for PC',
      category: 'System',
      icon: 'assets/icons/search.webp',
      specs: {
        platform: 'Windows 10 / 11 (x64)',
        ram: 'Low load',
        offline: 'Offline'
      },
      features: [
        {
          title: 'Instant Search',
          text: 'Results appear as you type'
        },
        {
          title: 'Filters',
          text: 'Filter by folders, documents, images, video, archives, and size'
        },
        {
          title: 'Quick Preview',
          text: 'Preview text, images, and file details in the search window'
        },
        {
          title: 'Global Shortcut',
          text: 'Show or hide the search window from anywhere'
        },
        {
          title: 'File Actions',
          text: 'Open files, copy paths, rename items, or reveal folders'
        },
        {
          title: 'Tray Mode',
          text: 'Minimize to tray and configure drives and exclusions'
        }
      ],
      githubUrl: 'https://github.com/foidy/foidy-hub-apps'
    }
  }
};

export const getApp = (id: string, lang: Language = 'ru'): AppDetail | undefined => {
  const dict = LOCALIZED_APPS[lang] || LOCALIZED_APPS['ru'];
  return dict[id] || LOCALIZED_APPS['ru'][id];
};

export const getAppsList = (lang: Language = 'ru'): AppDetail[] => {
  const dict = LOCALIZED_APPS[lang] || LOCALIZED_APPS['ru'];
  return Object.values(dict);
};
