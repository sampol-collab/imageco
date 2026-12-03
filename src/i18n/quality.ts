import type { LocaleCode } from './locales';

export const NOINDEX_TARGET_SIZE_KBS = [60, 80, 90, 120, 250, 400, 600, 800] as const;

export const NOINDEX_TARGET_SLUGS = new Set<string>(
  NOINDEX_TARGET_SIZE_KBS.map((kb) => `/compress-image-to-${kb}kb`),
);

export const WAVE_1_SIZE_SLUGS = [
  '/compress-image-to-10kb',
  '/compress-image-to-20kb',
  '/compress-image-to-25kb',
  '/compress-image-to-30kb',
  '/compress-image-to-40kb',
  '/compress-image-to-50kb',
  '/compress-image-to-100kb',
  '/compress-image-to-150kb',
  '/compress-image-to-200kb',
  '/compress-image-to-300kb',
  '/compress-image-to-500kb',
  '/compress-image-to-1mb',
] as const;

/**
 * Wave L1 rollout slugs (es, pt, id, hi): homepage + hub + bulk + 12 Wave 1 size pages.
 */
export const WAVE_L1_SLUGS = new Set<string>([
  '/',
  '/reduce-image-size-in-kb',
  '/bulk-image-compressor',
  ...WAVE_1_SIZE_SLUGS,
]);

/**
 * Wave L2 rollout slugs (fr, de, ja, zh-cn, ar): gated off until Wave L1 shows Search Console impressions.
 * Flip READY_LOCALE_SLUGS entries to WAVE_L2_SLUGS when ready to publish Wave L2.
 */
export const WAVE_L2_SLUGS = new Set<string>([
  '/',
  '/compress-image-to-100kb',
  '/compress-image-to-50kb',
  '/compress-image-to-20kb',
  '/compress-image-to-200kb',
  '/compress-image-to-10kb',
  '/compress-image-to-500kb',
]);

/**
 * Master indexability rollout list per non-English locale.
 * Any localized route NOT listed here (or failing Rules 1-4 below) gets `noindex, follow`,
 * is excluded from the sitemap, and is excluded from hreflang alternates.
 */
export const READY_LOCALE_SLUGS: Record<Exclude<LocaleCode, 'en'>, Set<string>> = {
  es: WAVE_L1_SLUGS,
  pt: WAVE_L1_SLUGS,
  id: WAVE_L1_SLUGS,
  hi: WAVE_L1_SLUGS,
  fr: new Set<string>(),
  de: new Set<string>(),
  ja: new Set<string>(),
  'zh-cn': new Set<string>(),
  ar: new Set<string>(),
};

export interface LocaleQualityCheckInput {
  isHandWritten: boolean;
  usedEnglishFallback?: boolean;
  isTemplateFallback?: boolean;
  visibleText?: string;
  englishWordCount?: number;
  title?: string;
  h1?: string;
  hasVariantAInTitleAndH1?: boolean;
  hasVariantBOnPage?: boolean;
}

const CJK_LOCALES = new Set<LocaleCode>(['ja', 'zh-cn']);

export function normalizeBaseSlug(slugOrPath: string): string {
  if (!slugOrPath || slugOrPath === '/') return '/';
  const withLeading = slugOrPath.startsWith('/') ? slugOrPath : `/${slugOrPath}`;
  return withLeading.replace(/\/+$/, '') || '/';
}

export function countVisibleUnits(text: string, locale: LocaleCode): number {
  const clean = text.trim();
  if (!clean) return 0;
  if (CJK_LOCALES.has(locale)) {
    return clean.replace(/\s+/g, '').length;
  }
  return clean.split(/\s+/).filter(Boolean).length;
}

const warnedPages = new Set<string>();

function warnOnce(key: string, message: string): void {
  if (warnedPages.has(key)) return;
  warnedPages.add(key);
  console.warn(message);
}

/**
 * Phase 7.1 quality gate: determines whether a localized page is indexable and included in sitemap & hreflang.
 * All 4 rules must hold for non-English routes:
 * 1. Hand-written localization (no tier template fallback, no English fallback) & rolled out in READY_LOCALE_SLUGS
 * 2. Visible text differs from English and meets >= 70% English word count (CJK: >= 0.4x chars)
 * 3. Title & H1 contain the locale's target variant_a keyword phrase (and variant_b appears on page)
 * 4. Route is not a noindex target size preset or /404
 */
export function isLocalePageIndexable(
  locale: LocaleCode,
  slug: string,
  runtimeCheck?: LocaleQualityCheckInput,
): boolean {
  const normalized = normalizeBaseSlug(slug);

  // Rule 4: never index /404 or intermediate size presets
  if (normalized === '/404' || NOINDEX_TARGET_SLUGS.has(normalized)) {
    return false;
  }

  // English routes (other than gated size presets & /404) are always indexable
  if (locale === 'en') {
    return true;
  }

  const readySet = READY_LOCALE_SLUGS[locale];
  if (!readySet || !readySet.has(normalized)) {
    return false;
  }

  if (!runtimeCheck) {
    return true;
  }

  const pageKey = `${locale}:${normalized}`;

  // Rule 1: Must be hand-written, not tier-template or English fallback
  if (!runtimeCheck.isHandWritten || runtimeCheck.usedEnglishFallback || runtimeCheck.isTemplateFallback) {
    warnOnce(
      pageKey,
      `[i18n-gate] Gating ${locale}${normalized}: missing hand-written localization (fallback used).`,
    );
    return false;
  }

  // Rule 2: Sufficient non-identical localized length
  if (
    typeof runtimeCheck.visibleText === 'string' &&
    typeof runtimeCheck.englishWordCount === 'number' &&
    runtimeCheck.englishWordCount > 0
  ) {
    const units = countVisibleUnits(runtimeCheck.visibleText, locale);
    const minRatio = CJK_LOCALES.has(locale) ? 0.4 : 0.7;
    if (units < Math.floor(runtimeCheck.englishWordCount * minRatio)) {
      warnOnce(
        pageKey,
        `[i18n-gate] Gating ${locale}${normalized}: localized length (${units}) below threshold (${Math.floor(runtimeCheck.englishWordCount * minRatio)}).`,
      );
      return false;
    }
  }

  // Rule 3: Target keyword presence check
  if (runtimeCheck.hasVariantAInTitleAndH1 === false || runtimeCheck.hasVariantBOnPage === false) {
    warnOnce(
      pageKey,
      `[i18n-gate] Gating ${locale}${normalized}: missing target locale keyword variant_a in title/H1 or variant_b on page.`,
    );
    return false;
  }

  return true;
}
