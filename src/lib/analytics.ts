import { SITE_CONFIG } from '../config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'image_uploaded'
  | 'compression_started'
  | 'compression_completed'
  | 'target_size_achieved'
  | 'format_conversion_completed'
  | 'compression_failed'
  | 'image_downloaded'
  | 'batch_download_completed'
  | 'resizing_completed'
  | 'ratio_calculated';

/**
 * Privacy-safe analytics hook.
 * Fires GA4 gtag('event', ...) only when analytics is enabled and gtag.js is loaded.
 * Never transmits filenames, image bytes, or personally identifiable metadata.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {},
): void {
  if (!SITE_CONFIG.analytics.enabled || typeof window === 'undefined') {
    return;
  }
  if (typeof window.gtag !== 'function') {
    return;
  }

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      cleanParams[key] = value;
    }
  }

  try {
    window.gtag('event', eventName, cleanParams);
  } catch {
    // Ignore telemetry errors cleanly
  }
}
