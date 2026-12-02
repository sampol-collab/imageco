import { SITE_CONFIG } from '../../config/site';
import { SUPPORTED_LOCALES } from '../../i18n/locales';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildWebSiteSchema(inLanguage = 'en', description = SITE_CONFIG.defaultDescription) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.brand,
    url: SITE_CONFIG.domain,
    description,
    inLanguage,
    availableLanguage: SUPPORTED_LOCALES.map((loc) => loc.bcp47),
  };
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.brand,
    url: SITE_CONFIG.domain,
    email: SITE_CONFIG.supportEmail,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.domain}/web-app-manifest-512x512.png`,
      width: 512,
      height: 512,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SITE_CONFIG.supportEmail,
      availableLanguage: SUPPORTED_LOCALES.map((loc) => loc.englishName),
    },
  };
}

export function buildSoftwareAppSchema(params: {
  name: string;
  description: string;
  url: string;
  inLanguage?: string;
  featureList?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: params.name,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any (Web Browser)',
    url: params.url,
    description: params.description,
    inLanguage: params.inLanguage ?? 'en',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: params.featureList ?? [
      'Target file size compression in KB and MB',
      '100% client-side browser image processing',
      'Folder and batch compression with relative-path ZIP export',
      'JPG, JPEG, PNG, WebP, SVG, AVIF, BMP, and static GIF support',
      'Before and after comparison preview with compression ratio metrics',
    ],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.domain}${item.url}`,
    })),
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  inLanguage?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    inLanguage: params.inLanguage ?? 'en',
    mainEntityOfPage: params.url,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.brand,
      url: SITE_CONFIG.domain,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.brand,
      url: SITE_CONFIG.domain,
    },
  };
}

export function buildFAQPageSchema(
  faqs: { q: string; a: string }[],
  inLanguage = 'en',
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildHowToSchema(params: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  inLanguage?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: params.name,
    description: params.description,
    inLanguage: params.inLanguage ?? 'en',
    step: params.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.name,
      text: step.text,
    })),
  };
}
