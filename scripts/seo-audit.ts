import fs from 'node:fs';
import path from 'node:path';
import {
  SUPPORTED_LOCALES,
  stripLocaleFromPath,
  type LocaleCode,
  type NonEnLocaleCode,
} from '../src/i18n/locales';
import {
  LOCALE_KEYWORDS,
  formatLocaleKeyword,
  textContainsKeyword,
} from '../src/i18n/localeKeywords';
import { NOINDEX_TARGET_SLUGS, WAVE_L1_SLUGS } from '../src/i18n/quality';
import { FORMAT_PAGE_PROFILES } from '../src/data/formatPages';

const LOCALE_CODES: LocaleCode[] = SUPPORTED_LOCALES.map((l) => l.code);

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const DOMAIN = 'https://imagecompressplus.com';
const WAVE_L1_LOCALES = new Set<NonEnLocaleCode>(['es', 'pt', 'id', 'hi']);
const HIGH_VOL_SIZE_SLUGS = new Set([
  '/compress-image-to-10kb',
  '/compress-image-to-20kb',
  '/compress-image-to-30kb',
  '/compress-image-to-50kb',
  '/compress-image-to-100kb',
  '/compress-image-to-200kb',
  '/compress-image-to-500kb',
  '/compress-image-to-1mb',
]);
const MID_VOL_SIZE_SLUGS = new Set([
  '/compress-image-to-25kb',
  '/compress-image-to-40kb',
  '/compress-image-to-75kb',
  '/compress-image-to-150kb',
  '/compress-image-to-300kb',
]);
const FORMAT_SLUGS = new Set(FORMAT_PAGE_PROFILES.map((p) => `/${p.slug}`));

interface PageAudit {
  url: string;
  basePath: string;
  locale: LocaleCode;
  filePath: string;
  indexable: boolean;
  inSitemap: boolean;
  htmlLang: string;
  htmlDir: string;
  title: string;
  titleLen: number;
  description: string;
  descLen: number;
  canonical: string;
  hreflangs: { hreflang: string; href: string }[];
  h1s: string[];
  words: number;
  mainText: string;
  fullSearchText: string;
  faqCount: number;
  mainLinksCount: number;
  internalLinks: string[];
  jsonLdErrors: string[];
}

function decodeHtmlEntities(input: string): string {
  const named: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&#x27;': "'",
    '&nbsp;': ' ',
    '&mdash;': '—',
    '&ndash;': '–',
    '&rarr;': '→',
    '&larr;': '←',
    '&le;': '≤',
    '&ge;': '≥',
    '&times;': '×',
    '&hellip;': '…',
    '&copy;': '©',
  };
  return input
    .replace(/&(amp|lt|gt|quot|#39|#x27|nbsp|mdash|ndash|rarr|larr|le|ge|times|hellip|copy);/g, (m) => named[m] ?? m)
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
}

function stripTagsToText(html: string): string {
  const cleaned = html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decodeHtmlEntities(cleaned).replace(/\s+/g, ' ').trim();
}

function parseAttrs(tag: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRegex = /([a-zA-Z0-9:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m: RegExpExecArray | null;
  while ((m = attrRegex.exec(tag)) !== null) {
    attrs[m[1].toLowerCase()] = decodeHtmlEntities(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return attrs;
}

function collectHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectHtmlFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

function filePathToUrl(filePath: string): string {
  const rel = path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'/index.html'.length);
  }
  if (rel.endsWith('.html')) {
    return '/' + rel.slice(0, -'.html'.length);
  }
  return '/' + rel;
}

function parseCsv(csvPath: string): Record<string, string>[] {
  const raw = fs.readFileSync(csvPath, 'utf8').replace(/\r\n/g, '\n').trim();
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inQuotes) {
      if (ch === '"' && raw[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field);
        field = '';
      } else if (ch === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const headers = rows[0] ?? [];
  return rows.slice(1).map((r) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = r[idx] ?? '';
    });
    return obj;
  });
}

function csvEscape(v: string | number | boolean): string {
  const s = String(v);
  return `"${s.replace(/"/g, '""')}"`;
}

function resolveDistTarget(href: string): boolean {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') {
    return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  }
  const rel = clean.replace(/^\/+/, '').replace(/\/+$/, '');
  const candidates = [
    path.join(DIST_DIR, rel),
    path.join(DIST_DIR, rel, 'index.html'),
    path.join(DIST_DIR, `${rel}.html`),
  ];
  return candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}

function normalizeUrlToPath(urlOrHref: string): string {
  if (urlOrHref.startsWith(DOMAIN)) {
    const p = urlOrHref.slice(DOMAIN.length);
    return p === '' ? '/' : p.replace(/\/+$/, '') || '/';
  }
  return urlOrHref === '/' ? '/' : urlOrHref.replace(/\/+$/, '') || '/';
}

function main(): void {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist/ does not exist. Run npm run build first.');
    process.exit(1);
  }

  const failures: string[] = [];
  const warnings: string[] = [];

  // 1. Parse sitemap-index.xml and sitemap-0.xml
  const sitemapIndexPath = path.join(DIST_DIR, 'sitemap-index.xml');
  const sitemap0Path = path.join(DIST_DIR, 'sitemap-0.xml');
  const sitemapUrls = new Set<string>();

  if (!fs.existsSync(sitemapIndexPath)) {
    failures.push('[sitemap] Missing dist/sitemap-index.xml');
  }
  if (!fs.existsSync(sitemap0Path)) {
    failures.push('[sitemap] Missing dist/sitemap-0.xml');
  } else {
    const xml = fs.readFileSync(sitemap0Path, 'utf8');
    const locRegex = /<loc>([^<]+)<\/loc>/g;
    let m: RegExpExecArray | null;
    while ((m = locRegex.exec(xml)) !== null) {
      sitemapUrls.add(normalizeUrlToPath(decodeHtmlEntities(m[1].trim())));
    }
  }

  // 2. Parse all HTML files in dist/
  const htmlFiles = collectHtmlFiles(DIST_DIR);
  const pages: PageAudit[] = [];
  const pageByUrl = new Map<string, PageAudit>();

  for (const filePath of htmlFiles) {
    const html = fs.readFileSync(filePath, 'utf8');
    const url = filePathToUrl(filePath);
    const { locale, basePath } = stripLocaleFromPath(url === '/404' ? '/404' : url);

    const htmlMatch = html.match(/<html\b([^>]*)>/i);
    const htmlAttrs = htmlMatch ? parseAttrs(`<html ${htmlMatch[1]}>`) : {};

    const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, ' ').trim() : '';

    let description = '';
    let robots = '';
    const metaRegex = /<meta\b[^>]*>/gi;
    let mm: RegExpExecArray | null;
    while ((mm = metaRegex.exec(html)) !== null) {
      const attrs = parseAttrs(mm[0]);
      if (attrs.name?.toLowerCase() === 'description' && attrs.content) {
        description = attrs.content.replace(/\s+/g, ' ').trim();
      }
      if (attrs.name?.toLowerCase() === 'robots' && attrs.content) {
        robots = attrs.content.toLowerCase();
      }
    }

    let canonical = '';
    const hreflangs: { hreflang: string; href: string }[] = [];
    const linkRegex = /<link\b[^>]*>/gi;
    let lm: RegExpExecArray | null;
    while ((lm = linkRegex.exec(html)) !== null) {
      const attrs = parseAttrs(lm[0]);
      const rel = attrs.rel?.toLowerCase();
      if (rel === 'canonical' && attrs.href) {
        canonical = attrs.href.trim();
      } else if (rel === 'alternate' && attrs.hreflang && attrs.href) {
        hreflangs.push({ hreflang: attrs.hreflang, href: attrs.href.trim() });
      }
    }

    const h1s: string[] = [];
    const h1Regex = /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi;
    let hm: RegExpExecArray | null;
    while ((hm = h1Regex.exec(html)) !== null) {
      h1s.push(stripTagsToText(hm[1]));
    }

    const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
    const mainHtml = mainMatch ? mainMatch[1] : html;
    const mainText = stripTagsToText(mainHtml);
    const words = mainText ? mainText.split(/\s+/).filter(Boolean).length : 0;

    // Extract internal links in <main>
    const internalLinks: string[] = [];
    const anchorRegex = /<a\b[^>]*href\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi;
    let am: RegExpExecArray | null;
    while ((am = anchorRegex.exec(mainHtml)) !== null) {
      const rawHref = decodeHtmlEntities((am[1] ?? am[2] ?? '').trim());
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        continue;
      }
      if (rawHref.startsWith('http://') || rawHref.startsWith('https://')) {
        if (rawHref.startsWith(DOMAIN)) {
          internalLinks.push(rawHref.slice(DOMAIN.length) || '/');
        }
        continue;
      }
      internalLinks.push(rawHref);
    }

    // Parse JSON-LD scripts and FAQ counts
    const jsonLdErrors: string[] = [];
    let schemaFaqCount = 0;
    const jsonLdRegex = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    let jm: RegExpExecArray | null;
    while ((jm = jsonLdRegex.exec(html)) !== null) {
      try {
        const parsed = JSON.parse(jm[1]);
        const items = Array.isArray(parsed) ? parsed : [parsed];
        for (const item of items) {
          if (item && item['@type'] === 'FAQPage' && Array.isArray(item.mainEntity)) {
            schemaFaqCount = Math.max(schemaFaqCount, item.mainEntity.length);
          }
        }
      } catch (err) {
        jsonLdErrors.push((err as Error).message);
      }
    }
    const detailsCount = (mainHtml.match(/<details\b/gi) ?? []).length;
    const faqCount = Math.max(schemaFaqCount, detailsCount);

    const indexable = url !== '/404' && !robots.includes('noindex');
    const inSitemap = sitemapUrls.has(url);

    const audit: PageAudit = {
      url,
      basePath,
      locale,
      filePath,
      indexable,
      inSitemap,
      htmlLang: htmlAttrs.lang ?? '',
      htmlDir: htmlAttrs.dir ?? '',
      title,
      titleLen: [...title].length,
      description,
      descLen: [...description].length,
      canonical,
      hreflangs,
      h1s,
      words,
      mainText,
      fullSearchText: `${title} ${description} ${h1s.join(' ')} ${mainText}`,
      faqCount,
      mainLinksCount: internalLinks.length,
      internalLinks,
      jsonLdErrors,
    };

    pages.push(audit);
    pageByUrl.set(url, audit);
  }

  // Sort for deterministic output
  pages.sort((a, b) => a.url.localeCompare(b.url));

  // 3. Check sitemap consistency & locale counts
  const localeIndexableCounts = new Map<LocaleCode, number>();
  for (const loc of LOCALE_CODES) localeIndexableCounts.set(loc, 0);

  for (const p of pages) {
    if (p.indexable) {
      localeIndexableCounts.set(p.locale, (localeIndexableCounts.get(p.locale) ?? 0) + 1);
      if (!p.inSitemap) {
        failures.push(`[sitemap] Indexable page missing from sitemap-0.xml: ${p.url}`);
      }
    } else if (p.inSitemap) {
      failures.push(`[sitemap] Non-indexable (noindex/404) page included in sitemap-0.xml: ${p.url}`);
    }
  }

  for (const smUrl of sitemapUrls) {
    if (!pageByUrl.has(smUrl)) {
      failures.push(`[sitemap] URL in sitemap-0.xml has no built HTML page: ${smUrl}`);
    }
  }

  for (const loc of LOCALE_CODES) {
    if (loc === 'en') continue;
    const cnt = localeIndexableCounts.get(loc) ?? 0;
    if (WAVE_L1_LOCALES.has(loc) && cnt !== WAVE_L1_SLUGS.size) {
      failures.push(`[i18n-rollout] Wave L1 locale "${loc}" has ${cnt} indexable URLs (expected ${WAVE_L1_SLUGS.size})`);
    } else if (!WAVE_L1_LOCALES.has(loc) && cnt !== 0) {
      failures.push(`[i18n-rollout] Gated locale "${loc}" has ${cnt} indexable URLs (expected 0)`);
    }
  }

  // 4. Per-locale uniqueness maps
  const titlesByLocale = new Map<LocaleCode, Map<string, string[]>>();
  const h1sByLocale = new Map<LocaleCode, Map<string, string[]>>();
  const descsByLocale = new Map<LocaleCode, Map<string, string[]>>();
  for (const loc of LOCALE_CODES) {
    titlesByLocale.set(loc, new Map());
    h1sByLocale.set(loc, new Map());
    descsByLocale.set(loc, new Map());
  }

  // Load keyword CSVs
  const keywordMapRows = parseCsv(path.resolve(process.cwd(), 'docs/seo/keyword-map.csv'));
  const doNotTargetKeywords = keywordMapRows
    .filter((r) => r.wave === 'DO NOT TARGET')
    .map((r) => r.keyword.trim())
    .filter(Boolean);

  // 5. Audit all pages
  for (const p of pages) {
    // Broken links inside <main> across all pages
    for (const href of p.internalLinks) {
      if (!resolveDistTarget(href)) {
        failures.push(`[broken-link] ${p.url} -> ${href}`);
      }
    }
    if (p.mainLinksCount >= 100) {
      failures.push(`[too-many-links] ${p.url} has ${p.mainLinksCount} internal links in <main> (limit < 100)`);
    }

    // JSON-LD validity across all pages
    if (p.jsonLdErrors.length > 0) {
      failures.push(`[json-ld] ${p.url} invalid JSON-LD: ${p.jsonLdErrors.join('; ')}`);
    }

    // RTL check on Arabic pages
    if (p.locale === 'ar' && p.htmlDir !== 'rtl') {
      failures.push(`[i18n-rtl] ${p.url} missing dir="rtl" on <html> (got "${p.htmlDir}")`);
    }

    // Intermediate size pages MUST be noindex
    if (NOINDEX_TARGET_SLUGS.has(p.basePath) && p.indexable) {
      failures.push(`[noindex-gate] Intermediate size page ${p.url} should be noindex`);
    }

    if (!p.indexable) continue;

    // Indexable checks
    if (p.titleLen === 0 || p.titleLen > 60) {
      failures.push(`[title-len] ${p.url}: ${p.titleLen} chars ("${p.title}")`);
    }
    if (p.descLen < 140 || p.descLen > 160) {
      failures.push(`[desc-len] ${p.url}: ${p.descLen} chars`);
    }
    if (p.h1s.length !== 1) {
      failures.push(`[h1-count] ${p.url}: found ${p.h1s.length} H1 tags`);
    }

    const tMap = titlesByLocale.get(p.locale)!;
    tMap.set(p.title.toLowerCase(), [...(tMap.get(p.title.toLowerCase()) ?? []), p.url]);

    if (p.h1s[0]) {
      const hMap = h1sByLocale.get(p.locale)!;
      hMap.set(p.h1s[0].toLowerCase(), [...(hMap.get(p.h1s[0].toLowerCase()) ?? []), p.url]);
    }

    const dMap = descsByLocale.get(p.locale)!;
    dMap.set(p.description.toLowerCase(), [...(dMap.get(p.description.toLowerCase()) ?? []), p.url]);

    // Self-canonical check
    const expectedCanonical = p.url === '/' ? `${DOMAIN}/` : `${DOMAIN}${p.url}`;
    if (p.canonical !== expectedCanonical) {
      failures.push(`[canonical] ${p.url}: expected "${expectedCanonical}", got "${p.canonical}"`);
    }

    // Reciprocal hreflang check
    if (p.hreflangs.length === 0) {
      failures.push(`[hreflang] ${p.url}: missing hreflang alternate links`);
    } else {
      const selfBcp47 = p.locale === 'zh-cn' ? 'zh-Hans' : p.locale;
      if (!p.hreflangs.some((h) => h.hreflang === selfBcp47 && h.href === expectedCanonical)) {
        failures.push(`[hreflang] ${p.url}: missing self hreflang (${selfBcp47})`);
      }
      for (const alt of p.hreflangs) {
        if (alt.hreflang === 'x-default') {
          const enUrl = p.basePath === '/' ? `${DOMAIN}/` : `${DOMAIN}${p.basePath}`;
          if (alt.href !== enUrl) {
            failures.push(`[hreflang] ${p.url}: x-default "${alt.href}" !== "${enUrl}"`);
          }
          continue;
        }
        const targetPath = normalizeUrlToPath(alt.href);
        const targetPage = pageByUrl.get(targetPath);
        if (!targetPage || !targetPage.indexable) {
          failures.push(`[hreflang] ${p.url}: alternate "${alt.hreflang}" -> "${alt.href}" missing or not indexable`);
        } else if (!targetPage.hreflangs.some((th) => th.href === expectedCanonical)) {
          failures.push(`[hreflang] ${p.url}: non-reciprocal alternate ${targetPath} does not link back`);
        }
      }
    }

    // DO NOT TARGET keywords must never appear in indexable title or H1
    for (const badKw of doNotTargetKeywords) {
      if (textContainsKeyword(p.title, badKw) || textContainsKeyword(p.h1s[0] ?? '', badKw)) {
        failures.push(`[do-not-target] ${p.url}: forbidden keyword "${badKw}" in title/H1`);
      }
    }

    // Word counts & FAQ counts
    if (p.locale === 'en') {
      if (p.basePath === '/' && p.words < 600) {
        failures.push(`[word-count] ${p.url}: ${p.words} words (< 600)`);
      } else if (HIGH_VOL_SIZE_SLUGS.has(p.basePath) && p.words < 700) {
        failures.push(`[word-count] ${p.url}: ${p.words} words (< 700)`);
      } else if (MID_VOL_SIZE_SLUGS.has(p.basePath) && p.words < 400) {
        failures.push(`[word-count] ${p.url}: ${p.words} words (< 400)`);
      } else if (p.basePath.startsWith('/guides/') && p.words < 700) {
        failures.push(`[word-count] ${p.url}: ${p.words} words (< 700)`);
      } else if (FORMAT_SLUGS.has(p.basePath) && p.words < 500) {
        failures.push(`[word-count] ${p.url}: ${p.words} words (< 500)`);
      }
    } else if (WAVE_L1_LOCALES.has(p.locale)) {
      const enCounterpart = pageByUrl.get(p.basePath);
      if (!enCounterpart) {
        failures.push(`[i18n-pair] ${p.url}: missing English counterpart ${p.basePath}`);
      } else {
        const minWords = Math.floor(enCounterpart.words * 0.7);
        if (p.words < minWords) {
          failures.push(`[i18n-word-count] ${p.url}: ${p.words} words (< 70% of EN ${enCounterpart.words} = ${minWords})`);
        }
      }
    }

    if (p.basePath.startsWith('/compress-image-to-') && p.faqCount < 6) {
      failures.push(`[faq-count] ${p.url}: ${p.faqCount} FAQs (< 6)`);
    }
  }

  // Duplicate checks per locale
  for (const loc of LOCALE_CODES) {
    for (const [val, urls] of titlesByLocale.get(loc)!) {
      if (urls.length > 1) failures.push(`[dup-title] (${loc}) "${val}" on: ${urls.join(', ')}`);
    }
    for (const [val, urls] of h1sByLocale.get(loc)!) {
      if (urls.length > 1) failures.push(`[dup-h1] (${loc}) "${val}" on: ${urls.join(', ')}`);
    }
    for (const [val, urls] of descsByLocale.get(loc)!) {
      if (urls.length > 1) failures.push(`[dup-desc] (${loc}) on: ${urls.join(', ')}`);
    }
  }

  // 6. Wave 1 & Wave 2 EN keyword placement checks from docs/seo/keyword-map.csv
  for (const row of keywordMapRows) {
    if (row.wave !== 'W1' && row.wave !== 'W2') continue;
    const owner = row.owner_page.trim();
    const kw = row.keyword.trim();
    const role = row.role.trim();
    const page = pageByUrl.get(owner);
    if (!page) {
      failures.push(`[kw-map] Missing owner page ${owner} for ${row.wave} ${role} "${kw}"`);
      continue;
    }
    if (!textContainsKeyword(page.fullSearchText, kw)) {
      failures.push(`[kw-map] ${row.wave} ${role} missing on ${owner}: "${kw}"`);
    }
    if (role === 'primary' && row.wave === 'W1') {
      if (!textContainsKeyword(page.title, kw) && !textContainsKeyword(page.h1s[0] ?? '', kw)) {
        warnings.push(`[kw-map-primary] ${owner} primary "${kw}" not exact match in title/H1`);
      }
    }
  }

  // 7. Wave L1 locale keyword placement checks
  for (const loc of WAVE_L1_LOCALES) {
    for (const slug of WAVE_L1_SLUGS) {
      const fullUrl = `/${loc}${slug === '/' ? '' : slug}`;
      const p = pageByUrl.get(fullUrl);
      if (!p || !p.indexable) continue;

      if (slug.startsWith('/compress-image-to-')) {
        const sizeStr = slug.replace('/compress-image-to-', '');
        const kb = sizeStr === '1mb' ? 1024 : parseInt(sizeStr.replace('kb', ''), 10);
        for (const cid of ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'] as const) {
          const entry = LOCALE_KEYWORDS.find((e) => e.conceptId === cid && e.locale === loc);
          if (!entry) continue;
          if (cid === 'S1' && kb === 25) continue; // CSV S1 applyToSizes excludes 25; we still check S1 below
          const varA = formatLocaleKeyword(entry.variantA, kb, loc);
          const varB = formatLocaleKeyword(entry.variantB, kb, loc);
          if (cid === 'S1') {
            if (!textContainsKeyword(p.title, varA) || !textContainsKeyword(p.h1s[0] ?? '', varA)) {
              failures.push(`[locale-kw] ${fullUrl} missing S1.variantA "${varA}" in title or H1`);
            }
            if (!textContainsKeyword(p.fullSearchText, varB)) {
              failures.push(`[locale-kw] ${fullUrl} missing S1.variantB "${varB}"`);
            }
          } else if (!textContainsKeyword(p.fullSearchText, varA)) {
            failures.push(`[locale-kw] ${fullUrl} missing ${cid}.variantA "${varA}"`);
          }
        }
      } else if (slug === '/') {
        const g1 = LOCALE_KEYWORDS.find((e) => e.conceptId === 'G1' && e.locale === loc)!;
        const g2 = LOCALE_KEYWORDS.find((e) => e.conceptId === 'G2' && e.locale === loc)!;
        if (!textContainsKeyword(p.title, g2.variantA) || !textContainsKeyword(p.h1s[0] ?? '', g2.variantA)) {
          failures.push(`[locale-kw] ${fullUrl} missing G2.variantA "${g2.variantA}" in title or H1`);
        }
        if (!textContainsKeyword(p.fullSearchText, g1.variantA) || !textContainsKeyword(p.fullSearchText, g2.variantB)) {
          failures.push(`[locale-kw] ${fullUrl} missing G1.variantA or G2.variantB`);
        }
      } else if (slug === '/reduce-image-size-in-kb') {
        const g3 = LOCALE_KEYWORDS.find((e) => e.conceptId === 'G3' && e.locale === loc)!;
        const g4 = LOCALE_KEYWORDS.find((e) => e.conceptId === 'G4' && e.locale === loc)!;
        const g5 = LOCALE_KEYWORDS.find((e) => e.conceptId === 'G5' && e.locale === loc)!;
        if (!textContainsKeyword(p.title, g3.variantA) || !textContainsKeyword(p.h1s[0] ?? '', g3.variantA)) {
          failures.push(`[locale-kw] ${fullUrl} missing G3.variantA "${g3.variantA}" in title or H1`);
        }
        if (
          !textContainsKeyword(p.fullSearchText, g3.variantB) ||
          !textContainsKeyword(p.fullSearchText, g4.variantA) ||
          !textContainsKeyword(p.fullSearchText, g5.variantA)
        ) {
          failures.push(`[locale-kw] ${fullUrl} missing G3.variantB, G4.variantA, or G5.variantA`);
        }
      } else if (slug === '/bulk-image-compressor') {
        const g6 = LOCALE_KEYWORDS.find((e) => e.conceptId === 'G6' && e.locale === loc)!;
        const g7 = LOCALE_KEYWORDS.find((e) => e.conceptId === 'G7' && e.locale === loc)!;
        if (!textContainsKeyword(p.title, g6.variantA) || !textContainsKeyword(p.h1s[0] ?? '', g6.variantA)) {
          failures.push(`[locale-kw] ${fullUrl} missing G6.variantA "${g6.variantA}" in title or H1`);
        }
        if (!textContainsKeyword(p.fullSearchText, g6.variantB) || !textContainsKeyword(p.fullSearchText, g7.variantA)) {
          failures.push(`[locale-kw] ${fullUrl} missing G6.variantB or G7.variantA`);
        }
      }
    }
  }

  // 8. Write docs/seo/audit-after.csv
  const csvLines = [
    'url,locale,indexable,in_sitemap,title_len,desc_len,words,title,h1,canonical',
    ...pages.map((p) =>
      [
        csvEscape(p.url),
        csvEscape(p.locale),
        csvEscape(p.indexable),
        csvEscape(p.inSitemap),
        csvEscape(p.titleLen),
        csvEscape(p.descLen),
        csvEscape(p.words),
        csvEscape(p.title),
        csvEscape(p.h1s[0] ?? ''),
        csvEscape(p.canonical),
      ].join(','),
    ),
  ];
  fs.writeFileSync(path.resolve(process.cwd(), 'docs/seo/audit-after.csv'), `${csvLines.join('\n')}\n`);

  // Print summary
  console.log(`=== SEO AUDIT SUMMARY ===`);
  console.log(`Total HTML pages built: ${pages.length}`);
  console.log(`Total sitemap-0.xml URLs: ${sitemapUrls.size}`);
  console.log('Indexable URLs per locale:');
  for (const loc of LOCALE_CODES) {
    console.log(`  ${loc}: ${localeIndexableCounts.get(loc)}`);
  }
  console.log(`Warnings: ${warnings.length}`);
  for (const w of warnings.slice(0, 20)) console.log('  WARN:', w);
  console.log(`Failures: ${failures.length}`);
  for (const f of failures) console.log('  FAIL:', f);

  if (failures.length > 0) {
    process.exit(1);
  }
}

main();
