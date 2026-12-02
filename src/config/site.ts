const gaMeasurementId = (import.meta.env.PUBLIC_GA_MEASUREMENT_ID ?? '').trim() || 'GTM-NDHF8HLF';
const adsensePublisherId = (import.meta.env.PUBLIC_ADSENSE_PUBLISHER_ID ?? '').trim();
const googleSiteVerification = (import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION ?? '').trim();

export const SITE_CONFIG = {
  brand: 'ImageCompressPlus',
  domain: 'https://imagecompressplus.com',
  tagline: 'Compress Images. Keep Quality. Save Space.',
  defaultTitle: 'Free Online Image Compressor – Reduce Image to KB | ImageCompressPlus',
  defaultDescription:
    'Compress JPG, JPEG, PNG, and WebP images to your desired KB size directly in your browser. Get instant before-and-after previews, clear image quality feedback, batch compression, and convenient ZIP downloads.',
  ogImagePath: '/og-image.png',
  supportEmail: 'support@imagecompressplus.com',
  googleSiteVerification,
  adsense: {
    // Automatically enabled when PUBLIC_ADSENSE_PUBLISHER_ID is set, or set enabled: true + publisherId directly.
    enabled: adsensePublisherId.length > 0,
    publisherId: adsensePublisherId,
    showPlaceholdersInDev: false,
    // Map slot keys to real numeric AdSense ad-unit IDs once approved (e.g. { 'home-below-workbench': '1234567890' }).
    // When empty, Google AdSense Auto Ads still run via the <head> script without emitting invalid ad-unit tags.
    slotIds: {} as Record<string, string>,
  },
  analytics: {
    // Uses PUBLIC_GA_MEASUREMENT_ID if provided, otherwise defaults to the configured Google Tag container (GTM-NDHF8HLF).
    enabled: gaMeasurementId.length > 0,
    measurementId: gaMeasurementId,
    requireConsent: true,
  },
} as const;

export const TARGET_SIZE_PRESETS_KB = [
  10, 20, 25, 30, 40, 50, 60, 75, 80, 90, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1024,
] as const;

export const INDEXABLE_TARGET_PRESETS_KB = [
  10, 20, 30, 50, 75, 100, 150, 200, 300, 500, 1024,
] as const;

const INDEXABLE_TARGET_SET = new Set<number>(INDEXABLE_TARGET_PRESETS_KB);

export function isIndexableTargetSizeKb(kb: number): boolean {
  return INDEXABLE_TARGET_SET.has(kb);
}

export function formatPresetLabel(kb: number, locale = 'en'): string {
  if (locale === 'fr') {
    return kb >= 1024 ? `${kb / 1024} Mo` : `${kb} Ko`;
  }
  return kb >= 1024 ? `${kb / 1024} MB` : `${kb} KB`;
}

export function formatPresetSlug(kb: number): string {
  return kb >= 1024 ? `/compress-image-to-${kb / 1024}mb` : `/compress-image-to-${kb}kb`;
}
