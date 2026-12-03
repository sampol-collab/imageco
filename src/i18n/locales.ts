export type LocaleCode =
  | 'en'
  | 'es'
  | 'pt'
  | 'fr'
  | 'de'
  | 'ja'
  | 'zh-cn'
  | 'hi'
  | 'ar'
  | 'id';

export interface LocaleConfig {
  code: LocaleCode;
  priority: number;
  bcp47: string;
  hreflang: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
  urlPrefix: string;
  nativeName: string;
  englishName: string;
  shortLabel: string;
  targetMarkets: string;
  googleFontParam?: string;
}

export const SUPPORTED_LOCALES: LocaleConfig[] = [
  {
    code: 'en',
    priority: 1,
    bcp47: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    dir: 'ltr',
    urlPrefix: '',
    nativeName: 'English',
    englishName: 'English',
    shortLabel: 'EN',
    targetMarkets: 'USA, UK, Canada, Australia, Worldwide',
  },
  {
    code: 'es',
    priority: 2,
    bcp47: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    dir: 'ltr',
    urlPrefix: '/es',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortLabel: 'ES',
    targetMarkets: 'Spain, Mexico, Latin America',
  },
  {
    code: 'pt',
    priority: 3,
    bcp47: 'pt',
    hreflang: 'pt',
    ogLocale: 'pt_BR',
    dir: 'ltr',
    urlPrefix: '/pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    shortLabel: 'PT',
    targetMarkets: 'Brazil, Portugal',
  },
  {
    code: 'fr',
    priority: 4,
    bcp47: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    dir: 'ltr',
    urlPrefix: '/fr',
    nativeName: 'Français',
    englishName: 'French',
    shortLabel: 'FR',
    targetMarkets: 'France, Canada, Belgium, Switzerland',
  },
  {
    code: 'de',
    priority: 5,
    bcp47: 'de',
    hreflang: 'de',
    ogLocale: 'de_DE',
    dir: 'ltr',
    urlPrefix: '/de',
    nativeName: 'Deutsch',
    englishName: 'German',
    shortLabel: 'DE',
    targetMarkets: 'Germany, Austria, Switzerland',
  },
  {
    code: 'ja',
    priority: 6,
    bcp47: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    dir: 'ltr',
    urlPrefix: '/ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    shortLabel: '日本語',
    targetMarkets: 'Japan',
    googleFontParam: 'family=Noto+Sans+JP:wght@400;500;700',
  },
  {
    code: 'zh-cn',
    priority: 7,
    bcp47: 'zh-Hans',
    hreflang: 'zh-Hans',
    ogLocale: 'zh_CN',
    dir: 'ltr',
    urlPrefix: '/zh-cn',
    nativeName: '简体中文',
    englishName: 'Chinese (Simplified)',
    shortLabel: '中文',
    targetMarkets: 'China, Global Chinese-speaking users',
    googleFontParam: 'family=Noto+Sans+SC:wght@400;500;700',
  },
  {
    code: 'hi',
    priority: 8,
    bcp47: 'hi',
    hreflang: 'hi',
    ogLocale: 'hi_IN',
    dir: 'ltr',
    urlPrefix: '/hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    shortLabel: 'हिन्दी',
    targetMarkets: 'India',
    googleFontParam: 'family=Noto+Sans+Devanagari:wght@400;500;700',
  },
  {
    code: 'ar',
    priority: 9,
    bcp47: 'ar',
    hreflang: 'ar',
    // Open Graph requires ISO 3166-1 alpha-2 country code; ar_SA avoids invalid region code AR.
    ogLocale: 'ar_SA',
    dir: 'rtl',
    urlPrefix: '/ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortLabel: 'AR',
    targetMarkets: 'Middle East, North Africa',
    googleFontParam: 'family=Noto+Sans+Arabic:wght@400;500;700',
  },
  {
    code: 'id',
    priority: 10,
    bcp47: 'id',
    hreflang: 'id',
    ogLocale: 'id_ID',
    dir: 'ltr',
    urlPrefix: '/id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    shortLabel: 'ID',
    targetMarkets: 'Indonesia',
  },
];

export const NON_ENGLISH_LOCALES: Exclude<LocaleCode, 'en'>[] = [
  'es',
  'pt',
  'fr',
  'de',
  'ja',
  'zh-cn',
  'hi',
  'ar',
  'id',
];

export const LOCALE_MAP = new Map<LocaleCode, LocaleConfig>(
  SUPPORTED_LOCALES.map((loc) => [loc.code, loc]),
);

export function getLocaleConfig(locale?: LocaleCode | string): LocaleConfig {
  if (locale && LOCALE_MAP.has(locale as LocaleCode)) {
    return LOCALE_MAP.get(locale as LocaleCode)!;
  }
  return SUPPORTED_LOCALES[0];
}

export function isLocaleCode(value: string): value is LocaleCode {
  return LOCALE_MAP.has(value as LocaleCode);
}

/**
 * Resolves a root-relative English path (e.g. '/', '/compress-image-to-50kb') into the target locale's path.
 */
export function localizePath(path: string, locale: LocaleCode = 'en'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '/' ? '/' : clean.replace(/\/+$/, '');
  const config = getLocaleConfig(locale);
  if (!config.urlPrefix) {
    return normalized;
  }
  return normalized === '/' ? config.urlPrefix : `${config.urlPrefix}${normalized}`;
}

/**
 * Strips any supported non-English locale prefix from a URL pathname, returning the base English path.
 */
export function stripLocaleFromPath(pathname: string): {
  locale: LocaleCode;
  basePath: string;
} {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  for (const loc of SUPPORTED_LOCALES) {
    if (!loc.urlPrefix) continue;
    if (clean === loc.urlPrefix) {
      return { locale: loc.code, basePath: '/' };
    }
    if (clean.startsWith(`${loc.urlPrefix}/`)) {
      return {
        locale: loc.code,
        basePath: clean.slice(loc.urlPrefix.length) || '/',
      };
    }
  }
  return { locale: 'en', basePath: clean || '/' };
}

/**
 * Returns full hreflang alternate link descriptors for any localized base route.
 */
export function getHreflangAlternates(
  basePath: string,
  domain: string,
  localeFilter?: (locale: LocaleCode) => boolean,
) {
  const normalizedBase = basePath === '/' ? '/' : basePath.replace(/\/+$/, '');
  const eligibleLocales = localeFilter
    ? SUPPORTED_LOCALES.filter((loc) => localeFilter(loc.code))
    : SUPPORTED_LOCALES;
  const alternates = eligibleLocales.map((loc) => ({
    locale: loc.code,
    hreflang: loc.hreflang,
    ogLocale: loc.ogLocale,
    nativeName: loc.nativeName,
    href: `${domain}${localizePath(normalizedBase, loc.code)}`,
    path: localizePath(normalizedBase, loc.code),
  }));

  return {
    alternates,
    xDefault: `${domain}${localizePath(normalizedBase, 'en')}`,
  };
}
