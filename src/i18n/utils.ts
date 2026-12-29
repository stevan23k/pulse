export const LOCALES = ['es', 'en', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALE_NAMES: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  de: 'Deutsch',
};

export const LOCALE_SHORT: Record<Locale, string> = {
  es: 'ES',
  en: 'EN',
  de: 'DE',
};

export type PageKey =
  | 'home'
  | 'features'
  | 'exercises'
  | 'themes'
  | 'how'
  | 'changelog'
  | 'downloads';

export const PAGE_KEYS: PageKey[] = [
  'home',
  'features',
  'exercises',
  'themes',
  'how',
  'changelog',
  'downloads',
];

export const ROUTE_PATHS: Record<Locale, Record<PageKey, string>> = {
  es: {
    home: '/',
    features: '/funciones',
    exercises: '/ejercicios',
    themes: '/temas',
    how: '/como-funciona',
    changelog: '/novedades',
    downloads: '/descargas',
  },
  en: {
    home: '/en/',
    features: '/en/features',
    exercises: '/en/exercises',
    themes: '/en/themes',
    how: '/en/how-it-works',
    changelog: '/en/changelog',
    downloads: '/en/downloads',
  },
  de: {
    home: '/de/',
    features: '/de/funktionen',
    exercises: '/de/uebungen',
    themes: '/de/designs',
    how: '/de/so-funktionierts',
    changelog: '/de/neuigkeiten',
    downloads: '/de/downloads',
  },
};

export function routeFor(locale: Locale, page: PageKey): string {
  return ROUTE_PATHS[locale][page];
}

export function detectLocaleFromPath(pathname: string): Locale {
  if (pathname === '/en' || pathname.startsWith('/en/')) return 'en';
  if (pathname === '/de' || pathname.startsWith('/de/')) return 'de';
  return 'es';
}

export function detectPageKey(pathname: string): PageKey {
  const norm = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname;
  for (const locale of LOCALES) {
    for (const key of PAGE_KEYS) {
      const target = ROUTE_PATHS[locale][key];
      const normTarget = target.endsWith('/') && target !== '/' ? target.slice(0, -1) : target;
      if (norm === normTarget) return key;
    }
  }
  return 'home';
}

export function alternateUrls(page: PageKey): { locale: Locale; href: string }[] {
  return LOCALES.map((locale) => ({
    locale,
    href: ROUTE_PATHS[locale][page],
  }));
}

